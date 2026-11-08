"""SimpleMinerTycoon economy model + progression simulator.

python3 balance.py          -> pacing summary (F2P / light / heavy)
"""
import math, random, statistics
from dataclasses import dataclass, field

# ----------------------------------------------------------------------------
# 1. CONTENT
# ----------------------------------------------------------------------------
ZONES = [
    ("초원 채석장", ("돌", "석탄", "구리")),
    ("사막 협곡", ("사암", "철", "토파즈")),
    ("얼음 동굴", ("빙석", "은", "사파이어")),
    ("정글 유적", ("이끼석", "금", "에메랄드")),
    ("화산 심층", ("현무암", "흑요석", "루비")),
    ("수정 심연", ("석영", "자수정", "다이아몬드")),
    ("천공 섬", ("구름석", "미스릴", "오리할콘")),
    ("운석 분화구", ("운석", "별조각", "코스믹 코어")),
]
NZ = len(ZONES)

P_ = dict(
    G_VALUE=8.0, G_HP=4.0, G_WEIGHT=1.25,
    BASE_VALUE=1.0, BASE_HP=8.0, BASE_WEIGHT=1.0,
    PICK_DPS0=8.0, PICK_G=2.0,
    BAG_C0=10.0, BAG_G=1.28,
    R=17.5,                 # per-zone cost ratio (portal, house); pick/bag derived
    pick0=25, bag0=15, portal0=400, house0=400,
    egg0=30, egg_r=9.5,
    mach0=15, mach_r=1.55,
    XP0=20.0, XP_G=1.12,
    MACH_RATE0=0.25, MACH_RATE_G=1.30,
)

GRADES = [  # name, value x, hp x, weight x, distance from entrance (studs)
    ("일반", 1.0, 1.0, 1.0, 0),
    ("고급", 3.0, 3.5, 1.2, 0),
    ("희귀", 8.0, 10.0, 1.5, 0),
]
BANDS = [  # name, avg distance from entrance (studs), grade shares
    ("입구", 50, (1.00, 0.00, 0.00)),
    ("중층", 130, (0.60, 0.40, 0.00)),
    ("심층", 240, (0.40, 0.35, 0.25)),
]

def sig2(x):
    if x < 10:
        return max(1, int(round(x)))
    mag = 10 ** (int(math.log10(x)) - 1)
    return int(round(x / mag) * mag)

def ore(zone, grade):
    _, vm, hm, wm, dist = GRADES[grade]
    k = zone - 1
    return (sig2(P_["BASE_VALUE"] * vm * P_["G_VALUE"] ** k),
            sig2(P_["BASE_HP"] * hm * P_["G_HP"] ** k),
            round(P_["BASE_WEIGHT"] * wm * P_["G_WEIGHT"] ** k, 1),
            dist)

N_PICK, N_BAG = 16, 14
PICK_NAMES = ["낡은 곡괭이", "돌 곡괭이", "구리 곡괭이", "철 곡괭이", "강철 곡괭이", "은 곡괭이",
              "금 곡괭이", "에메랄드 곡괭이", "흑요석 곡괭이", "루비 곡괭이", "다이아 곡괭이",
              "크리스탈 곡괭이", "미스릴 곡괭이", "오리할콘 곡괭이", "별빛 곡괭이", "코스믹 곡괭이"]
BAG_NAMES = ["작은 주머니", "천 가방", "가죽 가방", "광부 배낭", "강화 배낭", "대형 배낭", "탐험가 배낭",
             "철제 컨테이너", "정글 배낭", "화산 배낭", "수정 컨테이너", "천공 배낭", "차원 배낭", "코스믹 배낭"]

def pick_interval(t): return round(max(0.25, 0.50 - 0.0167 * (t - 1)), 2)
def pick_dps(t): return P_["PICK_DPS0"] * P_["PICK_G"] ** (t - 1)
def pick_damage(t): return sig2(pick_dps(t) * pick_interval(t))
def bag_cap(b): return sig2(P_["BAG_C0"] * P_["BAG_G"] ** (b - 1))

def round_nice(x):
    if x < 100:
        return int(round(x / 5.0) * 5) or 5
    mag = 10 ** (int(math.log10(x)) - 1)
    return int(round(x / mag) * mag)

def _pick_r(): return math.sqrt(P_["R"]) * 3.7 / math.sqrt(13)
def _bag_r(): return P_["R"] ** (1 / 1.75) * 4.4 / 13 ** (1 / 1.75)
def pick_cost(t): return 0 if t == 1 else round_nice(P_["pick0"] * _pick_r() ** (t - 2))
def bag_cost(b): return 0 if b == 1 else round_nice(P_["bag0"] * _bag_r() ** (b - 2))
def portal_cost(k): return 0 if k == 1 else round_nice(P_["portal0"] * P_["R"] ** (k - 2))
def house_cost(h): return 0 if h == 1 else round_nice(P_["house0"] * (P_["R"] * 12 / 13) ** (h - 2))
def mach_cost(m): return round_nice(P_["mach0"] * P_["mach_r"] ** (m - 1))   # m -> m+1
def egg_cost(k): return round_nice(P_["egg0"] * P_["egg_r"] ** (k - 1))

GATE = {1: 0, 2: 10, 3: 25, 4: 50, 5: 80, 6: 105, 7: 135, 8: 160}

HOUSE = {  # equip slots, camp slots, cart hours, machine max lv, sell bonus
    1: (3, 0, 0, 5, 0.00),
    2: (3, 1, 1, 10, 0.05),
    3: (4, 1, 2, 15, 0.10),
    4: (4, 2, 3, 20, 0.15),
    5: (5, 2, 4, 25, 0.20),
    6: (5, 3, 6, 30, 0.25),
    7: (6, 3, 8, 35, 0.30),
    8: (6, 4, 12, 40, 0.40),
}

STAND_MULT = 3.0
def xp_to_level(total_xp):
    if total_xp <= 0: return 1
    return int(1 + math.log(total_xp * (P_["XP_G"] - 1) / P_["XP0"] + 1) / math.log(P_["XP_G"]))
def xp_for_level(L): return P_["XP0"] * (P_["XP_G"] ** (L - 1) - 1) / (P_["XP_G"] - 1)
def mach_rate(m): return P_["MACH_RATE0"] * P_["MACH_RATE_G"] ** (m - 1)
def walk_speed(spd): return 16 + 28 * spd / (spd + 100)
def weight_penalty(strl): return 0.5 * 50 / (50 + strl)
def str_damage_mult(strl): return 1 + 0.01 * strl

RARITY = ["일반", "고급", "희귀", "영웅", "전설", "신화", "비밀"]
PET_BAG = [0.05, 0.10, 0.20, 0.35, 0.60, 1.00, 1.50]
PET_ZONE_SCALE = 0.25
PET_AUTO = [0, 0, 0, 0.05, 0.10, 0.20, 0.35]
COIN_EGG_ODDS = [0.55, 0.30, 0.11, 0.035, 0.005, 0.0, 0.0]
PREMIUM_EGG_ODDS = [0.0, 0.0, 0.50, 0.35, 0.12, 0.027, 0.003]
PICK_CRATE = [("희귀", 0.55, 1.2, 0.00), ("영웅", 0.32, 1.4, 0.05),
              ("전설", 0.11, 1.7, 0.10), ("신화", 0.02, 2.2, 0.15)]

PREMIUM_EGG_S5 = [0.0, 0.0, 0.46, 0.35, 0.13, 0.054, 0.006]     # step 5: mythic+ x2
PICK_CRATE_S5 = [0.53, 0.32, 0.11, 0.04]
STEPS = [(1, None), (3, None), (5, 3), (10, 4), (10, "s5")]        # pulls, guarantee min rarity / s5 table

def stepup_pulls(rng, base, s5):
    out = []
    for n, g in STEPS:
        table = s5 if g == "s5" else base
        for i in range(n):
            w = list(table)
            if isinstance(g, int) and i == n - 1:
                w = [x if k >= g else 0 for k, x in enumerate(w)]
            out.append(rng.choices(range(len(w)), weights=w)[0])
    return out

def pet_bag_bonus(r, z): return PET_BAG[r] * (1 + PET_ZONE_SCALE * (z - 1))

T_MOVE, T_SELL = 0.5, 2.0

# ----------------------------------------------------------------------------
# 2. PLAYER
# ----------------------------------------------------------------------------
@dataclass
class P:
    coins: float = 0.0
    pick: int = 1
    bag: int = 1
    zone: int = 1
    house: int = 1
    mstr: int = 1
    mspd: int = 1
    xstr: float = 0.0
    xspd: float = 0.0
    strl: int = 1
    spdl: int = 1
    pets: list = field(default_factory=list)   # (rarity, origin zone, premium)
    coin_mult: float = 1.0
    bag_pass: float = 0.0
    slot_pass: int = 0
    camp_pass: int = 0
    train_mult: float = 1.0
    gpick: tuple = (1.0, 0.0)
    t: float = 0.0
    eggs: int = 0

    def copy(self):
        q = P(**{k: getattr(self, k) for k in self.__dataclass_fields__})
        q.pets = list(self.pets)
        return q

    def add_xp(self, dstr, dspd):
        self.xstr += dstr; self.xspd += dspd
        self.strl = xp_to_level(self.xstr); self.spdl = xp_to_level(self.xspd)

    def train_rates(self, standing=0.0):
        m = self.train_mult * (1 + (STAND_MULT - 1) * standing)
        return mach_rate(self.mstr) * m, mach_rate(self.mspd) * m

def zeff(p, pet): return p.zone if pet[2] else pet[1]

def split_pets(p):
    camp_slots = HOUSE[p.house][1] + p.camp_pass
    eq_slots = HOUSE[p.house][0] + p.slot_pass
    auto = sorted([x for x in p.pets if PET_AUTO[x[0]] > 0],
                  key=lambda x: PET_AUTO[x[0]], reverse=True)
    camp = auto[:camp_slots]
    rest = list(p.pets)
    for c in camp: rest.remove(c)
    rest.sort(key=lambda x: pet_bag_bonus(x[0], zeff(p, x)), reverse=True)
    return camp, rest[:eq_slots]

def prune(p):
    camp, eq = split_pets(p)
    keep = camp + eq
    rest = [x for x in p.pets if x not in keep]
    rest.sort(key=lambda x: pet_bag_bonus(x[0], zeff(p, x)), reverse=True)
    p.pets = keep + rest[:4]

def capacity(p, eq=None):
    if eq is None: _, eq = split_pets(p)
    bonus = sum(pet_bag_bonus(x[0], zeff(p, x)) for x in eq)
    return bag_cap(p.bag) * (1 + bonus + p.bag_pass)

def sell_mult(p): return p.coin_mult * (1 + HOUSE[p.house][4])

def trip(p, z, band, cap):
    _, dist, shares = BANDS[band]
    dmult, dd = p.gpick
    dmg = pick_damage(p.pick) * str_damage_mult(p.strl) * dmult
    v = hp_t = w = 0.0
    hits_c = None
    for g, s in enumerate(shares):
        if s == 0: continue
        ov, ohp, ow, _ = ore(z, g)
        hits = math.ceil(ohp / dmg - 1e-9)
        if hits_c is None: hits_c = hits
        v += s * ov; w += s * ow; hp_t += s * hits * pick_interval(p.pick)
    n = max(1, int(cap / w))
    hits = hits_c
    t_ore = hp_t
    v0 = walk_speed(p.spdl)
    pen = weight_penalty(p.strl)
    t_move = T_MOVE / (1 - pen * 0.5)
    t_walk = dist / v0 + dist / (v0 * (1 - pen))
    t = n * (t_ore + t_move) + t_walk + T_SELL
    coins = n * v * (1 + dd) * sell_mult(p)
    return coins / t, t, coins, hits, n, t_walk

def best_trip(p):
    camp, eq = split_pets(p)
    cap = capacity(p, eq)
    best = None
    for z in range(max(1, p.zone - 1), p.zone + 1):
        for g in range(3):
            r = trip(p, z, g, cap)
            if best is None or r[0] > best[0]:
                best = r + (z, g)
    return best, camp

def passive_rate(p, camp=None):
    if camp is None: camp, _ = split_pets(p)
    tot = 0.0
    v, hp, w, d = ore(p.zone, 0)
    for x in camp:
        dps = PET_AUTO[x[0]] * pick_dps(2 * p.zone - 1)   # share of the zone's entry pickaxe DPS
        tot += dps / hp * v * sell_mult(p)
    return tot

def total_rate(p):
    b, camp = best_trip(p)
    return b[0] + passive_rate(p, camp)

# ----------------------------------------------------------------------------
# 3. SIM
# ----------------------------------------------------------------------------
def candidates(p):
    c = []
    if p.pick < min(N_PICK, 2 * p.zone): c.append(("pick", pick_cost(p.pick + 1)))
    if p.bag < min(N_BAG, int(round(1.75 * p.zone)) + 1): c.append(("bag", bag_cost(p.bag + 1)))
    if p.house < min(8, p.zone): c.append(("house", house_cost(p.house + 1)))
    cap = HOUSE[p.house][3]
    if p.mstr < cap: c.append(("mstr", mach_cost(p.mstr)))
    if p.mspd < cap: c.append(("mspd", mach_cost(p.mspd)))
    c.append(("egg", egg_cost(p.zone)))
    return c

def apply(p, kind, rng, rarity=None):
    if kind == "pick": p.pick += 1
    elif kind == "bag": p.bag += 1
    elif kind == "house": p.house += 1
    elif kind == "mstr": p.mstr += 1
    elif kind == "mspd": p.mspd += 1
    elif kind == "egg":
        r = rarity if rarity is not None else rng.choices(range(7), weights=COIN_EGG_ODDS)[0]
        p.pets.append((r, p.zone, False)); p.eggs += 1; prune(p)

def egg_gain(p, base):
    g = 0.0
    for r, w in enumerate(COIN_EGG_ODDS):
        if w == 0: continue
        q = p.copy(); q.pets.append((r, p.zone, False))
        g += w * (total_rate(q) - base)
    return g

def machine_gain(p, kind, rng, H):
    q = p.copy(); apply(q, kind, rng)
    a = p.copy(); b = q.copy()
    ra = a.train_rates(); rb = b.train_rates()
    a.add_xp(ra[0] * H, ra[1] * H); b.add_xp(rb[0] * H, rb[1] * H)
    g = total_rate(b) - total_rate(a)
    if p.zone < NZ:
        need = GATE[p.zone + 1]
        if a.strl + a.spdl < need <= b.strl + b.spdl:
            g += 0.10 * total_rate(p)
    return g

def simulate(profile="f2p", seed=1, t_max=150 * 3600, stand_frac=0.0, trace=None):
    rng = random.Random(seed)
    p = P(); p.pets.append((0, 1, False))
    ms = {1: 0.0}
    robux = 0
    flags = set()
    while p.t < t_max:
        if profile in ("light", "heavy") and "light" not in flags and p.t >= 5 * 60:
            p.coin_mult = 2.0; p.train_mult = 2.0; robux += 199 + 5; flags.add("light")
        if profile == "heavy" and "heavy" not in flags and p.t >= 10 * 60:
            p.coin_mult = 2.0 * 1.2; p.bag_pass = 0.5; p.slot_pass = 2; p.camp_pass = 2; p.train_mult = 8.0
            robux += 149 + 149 + 199 + 199 + 15 + 29 + 49
            # step-up pet egg, one full cycle (29 pulls): steps 1,3,5,10,10
            for r in stepup_pulls(rng, PREMIUM_EGG_ODDS, PREMIUM_EGG_S5):
                p.pets.append((r, p.zone, True))
            prune(p); robux += 377
            # step-up pickaxe crate, one full cycle; keep the best
            pick_rs = stepup_pulls(rng, [0, 0] + [x[1] for x in PICK_CRATE], [0, 0] + PICK_CRATE_S5)
            best = PICK_CRATE[max(pick_rs) - 2]
            p.gpick = (best[2], best[3]); robux += 485
            flags.add("heavy")
        if p.zone == NZ and p.pick == N_PICK and p.bag == N_BAG and p.house == 8:
            ms["max"] = p.t; break
        if trace is not None and p.zone not in trace:
            b, camp = best_trip(p)
            trace[p.zone] = dict(t=p.t, pick=p.pick, bag=p.bag, house=p.house, mstr=p.mstr, mspd=p.mspd,
                                 strl=p.strl, spdl=p.spdl, rate=b[0], trip=b[1], n=b[4], hits=b[3],
                                 z=b[6], g=b[7], walk=b[5], cap=capacity(p), passive=passive_rate(p),
                                 eggs=p.eggs, pets=[(RARITY[x[0]], x[1], x[2]) for x in p.pets])
        # --- portal
        if p.zone < NZ and p.coins >= portal_cost(p.zone + 1):
            pc = portal_cost(p.zone + 1)
            if p.strl + p.spdl >= GATE[p.zone + 1]:
                if trace is not None:
                    b, _ = best_trip(p); trace[f"end{p.zone}"] = dict(band=b[7], rate=b[0], hits=b[3], n=b[4], trip=b[1])
                p.coins -= pc; p.zone += 1; ms[p.zone] = p.t
                if p.zone == 3:
                    p.pets.append((3, 3, False))   # quest reward: first Epic pet
                prune(p); continue
            cap = HOUSE[p.house][3]
            bought = False
            for kind in ("mstr", "mspd"):
                lvl = getattr(p, kind)
                if lvl < cap and p.coins - pc >= mach_cost(lvl):
                    p.coins -= mach_cost(lvl); apply(p, kind, rng); bought = True
            if bought: continue
            if p.house < min(8, p.zone) and p.coins - pc >= house_cost(p.house + 1):
                p.coins -= house_cost(p.house + 1); apply(p, "house", rng); continue
            dt = 60.0
            rs, rv = p.train_rates(standing=1.0)
            p.add_xp(rs * dt, rv * dt)
            p.coins += passive_rate(p) * dt
            p.t += dt
            ms[f"wait{p.zone+1}"] = ms.get(f"wait{p.zone+1}", 0.0) + dt
            continue
        # --- greedy purchase (payback before portal)
        base = total_rate(p)
        pc = portal_cost(p.zone + 1) if p.zone < NZ else float("inf")
        horizon = (pc - p.coins) / base if pc != float("inf") else 2 * 3600
        best = None
        unaffordable = []
        for kind, cost in candidates(p):
            if cost > p.coins:
                unaffordable.append(cost); continue
            if kind == "egg":
                gain = egg_gain(p, base)
            elif kind in ("mstr", "mspd"):
                gain = machine_gain(p, kind, rng, max(min(horizon, 1800), 300))
            else:
                q = p.copy(); apply(q, kind, rng); gain = total_rate(q) - base
            roi = gain / max(cost, 1)
            if best is None or roi > best[0]: best = (roi, kind, cost, gain)
        if best and best[3] > 0 and best[2] / best[3] < max(horizon, 60):
            p.coins -= best[2]; apply(p, best[1], rng); continue
        # --- play: jump several trips toward next target
        b, camp = best_trip(p)
        rate, t_trip, c_trip = b[0], b[1], b[2]
        pas = passive_rate(p, camp)
        targets = unaffordable + ([pc] if pc != float("inf") else [])
        tgt = min(targets) if targets else p.coins + c_trip
        need = max(tgt - p.coins, c_trip)
        n = max(1, math.ceil(need / (c_trip + pas * t_trip)))
        n = min(n, max(1, int(600 / t_trip)))
        dt = n * t_trip * (1 + stand_frac)
        p.coins += n * c_trip + pas * dt
        rs, rv = p.train_rates(standing=stand_frac / (1 + stand_frac))
        p.add_xp(rs * dt, rv * dt)
        p.t += dt
    return p, ms, robux

def fmt_t(s):
    if s is None: return "-"
    h, m = divmod(int(round(s / 60)), 60)
    return f"{h}h{m:02d}m" if h else f"{m}m"

def run(profile, seeds=range(1, 8), stand=0.0):
    runs = [simulate(profile, seed=s, stand_frac=stand) for s in seeds]
    res = {}
    for k in list(range(2, NZ + 1)) + ["max"]:
        vals = [r[1].get(k) for r in runs if r[1].get(k) is not None]
        res[k] = statistics.median(vals) if len(vals) == len(runs) else None
    waits = {k: statistics.median([r[1].get(f"wait{k}", 0) for r in runs]) for k in range(2, NZ + 1)}
    return res, waits, runs

if __name__ == "__main__":
    for prof, stand in (("f2p", 0.0), ("f2p", 0.1), ("light", 0.0), ("heavy", 0.0)):
        res, waits, runs = run(prof, stand=stand)
        print(f"\n== {prof} stand={stand} robux={runs[0][2]}")
        print("  " + "  ".join(f"z{k}:{fmt_t(res[k])}" for k in list(range(2, NZ + 1)) + ["max"]))
        print("  gate waits: " + ("  ".join(f"z{k}:{fmt_t(waits[k])}" for k in range(2, NZ + 1) if waits[k]) or "none"))
        f = runs[0][0]
        print(f"  final(seed1): pick {f.pick} bag {f.bag} house {f.house} mach {f.mstr}/{f.mspd} STR {f.strl} SPD {f.spdl} eggs {f.eggs}")
