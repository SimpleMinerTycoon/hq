"""Rebirth (star) loop on top of balance.py: how long until each star, and the first zone-8 arrival."""
import math, random, statistics, sys
import balance as B

STAR_COIN = 0.3      # +30% sell per star
TOKEN_PER_STAR = 2   # rebirth tokens per rebirth
TOKEN_BONUS = 0.02   # +2% sell per token (all tokens into the sell node)
def fee_table(k13=5, g4=2.5):
    """star n -> (required zone, coin fee). stars 1-3: k13 x portal cost of the required zone; 4+: x g4 per star"""
    return {1: (5, B.portal_cost(5) * k13), 2: (6, B.portal_cost(6) * k13), 3: (7, B.portal_cost(7) * k13),
            **{n: (8, B.portal_cost(8) * k13 * g4 ** (n - 4)) for n in range(4, 11)}}

def star_mult(star):
    return 1 + STAR_COIN * star + TOKEN_BONUS * TOKEN_PER_STAR * star

def simulate_rb(profile="f2p", seed=1, t_max=400 * 3600, max_star=10, fees=None):
    fees = fees or fee_table()
    rng = random.Random(seed)
    p = B.P(); p.pets.append((0, 1, False))
    star = 0
    base_mult = 1.0
    first = {}           # first arrival per zone
    star_t = {0: 0.0}
    flags = set()
    while p.t < t_max and star < max_star:
        if profile == "light" and "light" not in flags and p.t >= 300:
            base_mult = 2.0; p.train_mult = 2.0; flags.add("light")
        p.coin_mult = base_mult * star_mult(star)
        # rebirth?
        req_zone, fee = fees[star + 1]
        if p.zone >= req_zone and p.coins >= fee:
            star += 1; star_t[star] = p.t
            keep_pets = p.pets; keep_train = p.train_mult; keep_g = p.gpick
            t = p.t
            p = B.P(); p.pets = keep_pets; p.train_mult = keep_train; p.gpick = keep_g; p.t = t
            B.prune(p)
            continue
        # portal
        if p.zone < B.NZ and p.coins >= B.portal_cost(p.zone + 1):
            pc = B.portal_cost(p.zone + 1)
            if p.strl + p.spdl >= B.GATE[p.zone + 1]:
                p.coins -= pc; p.zone += 1
                first.setdefault(p.zone, p.t)
                if p.zone == 3 and not any(x[0] == 3 and x[1] == 3 for x in p.pets):
                    p.pets.append((3, 3, False))
                B.prune(p); continue
            cap = B.HOUSE[p.house][3]; bought = False
            for kind in ("mstr", "mspd"):
                lvl = getattr(p, kind)
                if lvl < cap and p.coins - pc >= B.mach_cost(lvl):
                    p.coins -= B.mach_cost(lvl); B.apply(p, kind, rng); bought = True
            if bought: continue
            if p.house < min(8, p.zone) and p.coins - pc >= B.house_cost(p.house + 1):
                p.coins -= B.house_cost(p.house + 1); B.apply(p, "house", rng); continue
            dt = 60.0
            rs, rv = p.train_rates(standing=1.0)
            p.add_xp(rs * dt, rv * dt); p.coins += B.passive_rate(p) * dt; p.t += dt
            continue
        # greedy purchase; target = next portal or rebirth fee
        base = B.total_rate(p)
        if p.zone < B.NZ and p.zone < req_zone:
            tgt_cost = B.portal_cost(p.zone + 1)
        elif p.zone >= req_zone:
            tgt_cost = fee
        else:
            tgt_cost = B.portal_cost(p.zone + 1)
        horizon = max(tgt_cost - p.coins, 0) / base
        best = None; unaff = []
        for kind, cost in B.candidates(p):
            if cost > p.coins: unaff.append(cost); continue
            if kind == "egg": gain = B.egg_gain(p, base)
            elif kind in ("mstr", "mspd"): gain = B.machine_gain(p, kind, rng, max(min(horizon, 1800), 300))
            else:
                q = p.copy(); B.apply(q, kind, rng); gain = B.total_rate(q) - base
            roi = gain / max(cost, 1)
            if best is None or roi > best[0]: best = (roi, kind, cost, gain)
        if best and best[3] > 0 and best[2] / best[3] < max(horizon, 60):
            p.coins -= best[2]; B.apply(p, best[1], rng); continue
        b, camp = B.best_trip(p)
        c_trip, t_trip = b[2], b[1]
        pas = B.passive_rate(p, camp)
        tgt = min(unaff + [tgt_cost]) if unaff else tgt_cost
        need = max(tgt - p.coins, c_trip)
        n = max(1, math.ceil(need / (c_trip + pas * t_trip)))
        n = min(n, max(1, int(600 / t_trip)))
        dt = n * t_trip
        p.coins += n * c_trip + pas * dt
        rs, rv = p.train_rates(); p.add_xp(rs * dt, rv * dt); p.t += dt
    return first, star_t

def report(profile="f2p", seeds=range(1, 6), **kw):
    runs = [simulate_rb(profile, seed=s, **kw) for s in seeds]
    z8 = statistics.median([r[0].get(8, float("nan")) for r in runs]) / 3600
    stars = {}
    for n in range(1, 11):
        vals = [r[1].get(n) for r in runs if r[1].get(n) is not None]
        stars[n] = statistics.median(vals) / 3600 if len(vals) == len(runs) else None
    print(f"{profile}: first zone8 {z8:.1f}h | " + " ".join(f"★{n}:{v:.0f}h" if v else f"★{n}:-" for n, v in stars.items()))
    return z8, stars

if __name__ == "__main__":
    for prof in ("f2p", "light"):
        report(prof, max_star=10, t_max=320 * 3600)
