"""존 1 첫 15분 모델 (2026-11-09 존 1 아이디어 PM 권고안의 숫자 근거, 2026-11-10 검토 반영).

balance.py 의 trip() 과 같은 항(데미지·타수·무게·이동·감속·판매 2초)을 쓰되, 트립을
광석 하나씩 풀어서 목표 단계·구매·발견·쇠사슬·Lv업·숨은 상자의 시각을 찍는다.

    python -I sim/first15.py              # 400코인 도달 표, 타임라인(효율 100/85/75%), 비트 간격
    python -I sim/first15.py --scenarios  # 패키지 조합·효율별 진행 비트 최대 간격(계획 9.3)
    python -I sim/first15.py --eff 0.9    # 한 효율의 타임라인(리허설·15분 테스트 대조용, G-23)
    python -I sim/first15.py --nodes      # 5인 서버 광석 노드 수급(리틀의 법칙)
    python -I sim/first15.py --long       # 1회성 코인이 첫 환생·존 8 도달에 주는 영향(rebirth.py)

효율 e: 실제 플레이어의 모든 소요 시간을 시뮬레이터 이상값의 1/e 배로 늘린다.
레벨 디자인 3.1의 '실제 수요는 이상값의 70% 안팎' 가정에 맞춰 보통 플레이어 = 75%로 읽는다.

2026-11-10 검토 반영(계획 14장):
- 사다리 14단계: save_300 과 save_400 사이에 보상 0인 save_350 을 넣었다(빠른 플레이어의 10~14분 빈 구간).
- 구매 단계 건너뛰기: 그 단계를 사지 않고 Zones.TeaserPeak 이 기준(천 가방 60, 돌 곡괭이·한 방 80, 가죽 가방 160)에
  닿으면 보상 없이 다음 단계로. 기준은 사자마자 사는 정상 흐름의 그 단계 최고치(25~35, 81~82)보다 1~3트립 높게 잡았다
  (가격의 2배인 30이면 9단계 표에서 첫 판매 보상만으로 35코인이 돼 천 가방 단계가 바로 건너뛰어진다). check_no_premature_skip() 가 확인한다.
- 기본 9단계(UI 스펙, Z1 없음) 사다리와 상자 힌트 단계(save_portal)를 모델에 넣었다.
"""
import math
import os
import statistics
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import balance as B  # noqa: E402

ZONE = 1
ORES = [B.ore(ZONE, g) for g in range(3)]  # (가치, HP, 무게, _): 돌 / 석탄 / 구리
BANDS = B.BANDS                              # (이름, 거리, 등급 구성)

# 목표 사다리 (id, 보상 코인, 건너뛰기 기준 TeaserPeak 또는 None). 합 100
LADDER14 = [  # Z1 (계획 6.1, 14단계)
    ("first_ore", 5, None), ("fill_bag", 5, None), ("first_sell", 5, None), ("buy_bag2", 5, 60),
    ("buy_pick2", 10, 80), ("one_hit", 5, 80), ("coal_3", 15, None), ("buy_bag3", 15, 160),
    ("copper_3", 20, None), ("save_100", 5, None), ("save_200", 5, None), ("save_300", 5, None),
    ("save_350", 0, None), ("save_400", 0, None),
]
LADDER13 = [s for s in LADDER14 if s[0] != "save_350"]  # 검토 전(비교용)
BASE9 = [  # Z1 없음: UI 스펙 §5.8.3 9단계 (계획 6.1)
    ("first_ore", 10, None), ("fill_bag", 5, None), ("first_sell", 10, None), ("buy_bag2", 10, 60),
    ("buy_pick2", 15, 80), ("one_hit", 10, 80), ("buy_bag3", 20, 160), ("deep_copper", 20, None),
    ("save_portal", 0, None),
]
for _l in (LADDER14, LADDER13, BASE9):
    assert sum(r for _, r, _ in _l) == 100
LADDER = LADDER14

# 숨은 상자 4개: 이름, 코인, 우회 시간(초, 이상 플레이 기준), 힌트가 뜨는 사다리 단계(사다리별)
CACHES = [("B1 큰 참나무 뒤", 5, 12, "save_100"), ("B2 입구 북동 바위 턱", 8, 20, "save_100"),
          ("B3 중층 서쪽 갓길", 10, 15, "save_200"), ("B4 수정 첨탑 뒤", 12, 20, "save_300")]
CACHE_GATE_BASE9 = "save_portal"  # Z1 이 없으면 save_portal 의 보조 줄(side)이 상자 힌트를 차례로 보여 준다
CACHE_ALL_BONUS = 5
PASSIVE_XP = 0.25  # 기구 Lv 1 의 초당 XP (근력·스피드 각각)
PURCHASE_STEPS = ("buy_bag2", "buy_pick2", "buy_bag3")


class Player:
    def __init__(self, eff=1.0, stats_growth=True, tutorial=True, caches=True, start_lv=1,
                 ladder=None, buy_leather=True):
        self.t = 0.0
        self.coins = 0.0
        self.peak = 0.0
        self.pick = 1
        self.bag = 1
        self.eff = eff
        self.stats_growth = stats_growth
        self.tutorial = tutorial
        self.start_lv = start_lv
        self.ladder = ladder or LADDER
        self.ladder_index = {sid: i for i, (sid, _, _) in enumerate(self.ladder)}
        self.buy_leather = buy_leather
        self.counts = [0, 0, 0]
        self.step = 0
        self.events = []
        self.sold = 0
        self.full_seen = False
        self.one_hit_seen = False
        self.last_lv = start_lv
        self.bag_value = 0.0
        if caches:
            gate = None if "save_100" in self.ladder_index else CACHE_GATE_BASE9
            self.caches_left = [(n, c, d, gate or g) for n, c, d, g in CACHES]
        else:
            self.caches_left = []
        self.caches_pending = []
        self.caches_found = 0
        self.cache_coins = 0

    # 근력·스피드 (Z3: 접속 중 기구 Lv 1 속도로 자동 성장)
    def lv(self):
        if not self.stats_growth:
            return self.start_lv
        return max(self.start_lv, B.xp_to_level(PASSIVE_XP * self.t))

    def tick_levels(self):
        cur = self.lv()
        while self.last_lv < cur:
            self.last_lv += 1
            self.events.append((B.xp_for_level(self.last_lv) / PASSIVE_XP, "levelup", f"근력·스피드 Lv {self.last_lv}"))

    def cap(self):
        return B.bag_cap(self.bag)  # 1주 차에는 시작 펫 +5% 를 켜지 않는다

    def add(self, c):
        self.coins += c
        self.peak = max(self.peak, self.coins)
        self.ladder_check()

    def cond(self, sid):
        if sid == "first_ore":
            return self.counts[0] >= 3
        if sid == "fill_bag":
            return self.full_seen
        if sid == "first_sell":
            return self.sold >= 1
        if sid == "buy_bag2":
            return self.bag >= 2
        if sid == "buy_pick2":
            return self.pick >= 2
        if sid == "one_hit":
            return self.one_hit_seen
        if sid == "coal_3":
            return self.counts[1] >= 3
        if sid == "buy_bag3":
            return self.bag >= 3
        if sid in ("copper_3", "deep_copper"):
            return self.counts[2] >= 3
        if sid == "save_portal":
            return self.peak >= 400
        if sid.startswith("save_"):
            return self.peak >= int(sid[5:])
        return False

    def ladder_check(self):
        if not self.tutorial:
            return
        while self.step < len(self.ladder):
            sid, rew, skip = self.ladder[self.step]
            if self.cond(sid):
                self.events.append((self.t, "step", f"{self.step + 1}. {sid} +{rew}"))
                self.step += 1
                self.coins += rew
                self.peak = max(self.peak, self.coins)
                continue
            if skip is not None and self.peak >= skip:  # 구매 단계 건너뛰기(보상 없음, 비트로 세지 않음)
                self.events.append((self.t, "skip", f"{self.step + 1}. {sid} 건너뜀"))
                self.step += 1
                continue
            break

    def cur_step(self):
        return self.ladder[self.step][0] if self.step < len(self.ladder) else None

    def step_at_or_after(self, sid):
        idx = self.ladder_index.get(sid)
        return idx is not None and self.step >= idx

    def trip(self, band, want=None, first=False):
        name, dist, shares = BANDS[band]
        e = self.eff
        strl = spdl = self.lv()
        v0 = B.walk_speed(spdl)
        pen = B.weight_penalty(strl)
        t_move = B.T_MOVE / (1 - pen * 0.5)
        dmg = B.pick_damage(self.pick) * B.str_damage_mult(strl)
        self.t += ((73 if first else dist) / v0) / e  # 첫 트립은 스폰에서 첫 돌까지 73스터드
        if band == 1 and not any(k == "stamp_mid" for _, k, _ in self.events):
            self.events.append((self.t, "stamp_mid", "도장: 바위 문(중층)"))
        if band == 2 and not any(k == "stamp_deep" for _, k, _ in self.events):
            self.events.append((self.t, "stamp_deep", "도장: 수정 문(심층)"))
        self.tick_levels()
        cap = self.cap()
        load = 0.0
        acc = [0.0, 0.0, 0.0]
        w_avg = sum(s * ORES[g][2] for g, s in enumerate(shares))
        n_exp = max(1, int(cap / w_avg))
        mined = 0
        for _ in range(80):
            for g, s in enumerate(shares):
                acc[g] += s
            g = max(range(3), key=lambda k: acc[k])
            if want is not None and acc[want] >= 0.5:
                g = want
            acc[g] -= 1.0
            v, hp, w, _ = ORES[g]
            if load + w > cap + 1e-9:
                if load + ORES[0][2] > cap + 1e-9:
                    break      # 가장 가벼운 돌도 안 들어감 = 가방 가득
                continue       # F1: 못 담는 무거운 노드는 고르지 않는다
            hits = math.ceil(hp / dmg - 1e-9)
            self.t += (hits * B.pick_interval(self.pick) + t_move) / e
            load += w
            self.counts[g] += 1
            mined += 1
            self.bag_value += v
            if g == 0 and hits == 1 and self.pick >= 2 and not self.one_hit_seen:
                self.one_hit_seen = True
                self.events.append((self.t, "one_hit", "첫 한 방"))
            if g == 1 and self.counts[1] == 1:
                self.events.append((self.t, "discover", "발견: 석탄"))
            if g == 2 and self.counts[2] == 1:
                self.events.append((self.t, "discover", "발견: 구리"))
            self.ladder_check()
            self.tick_levels()
            if want is None and mined >= n_exp:
                break
        if not self.full_seen:
            self.full_seen = True
            self.events.append((self.t, "bagfull", "첫 가방 가득"))
            self.ladder_check()
        self.t += (dist / (v0 * (1 - pen))) / e
        self.tick_levels()
        self.t += B.T_SELL / e
        coins = self.bag_value
        self.bag_value = 0.0
        self.sold += 1
        self.events.append((self.t, "sell", f"판매 +{coins:.0f} ({name})"))
        self.add(coins)

    def shop(self):
        bought = True
        while bought:
            bought = False
            if self.bag < 2 and self.coins >= 15:
                self.coins -= 15; self.bag = 2; bought = True
                self.events.append((self.t, "buy", "천 가방(15)"))
            elif self.bag >= 2 and self.pick < 2 and self.coins >= 25:
                self.coins -= 25; self.pick = 2; bought = True
                self.events.append((self.t, "buy", "돌 곡괭이(25)"))
            elif (self.tutorial and self.buy_leather and self.pick >= 2 and self.bag < 3 and self.coins >= 80
                  and self.step_at_or_after("buy_bag3")):
                self.coins -= 80; self.bag = 3; bought = True
                self.events.append((self.t, "buy", "가죽 가방(80)"))
            self.ladder_check()

    def caches(self):
        for c in list(self.caches_left):
            if self.step_at_or_after(c[3]):
                self.caches_pending.append(c)
                self.caches_left.remove(c)
        if self.caches_pending:  # 트립 한 번에 상자 하나까지
            name, coins, detour, _ = self.caches_pending.pop(0)
            self.t += detour / self.eff
            self.caches_found += 1
            bonus = CACHE_ALL_BONUS if self.caches_found == len(CACHES) else 0
            self.cache_coins += coins + bonus
            self.events.append((self.t, "cache", f"숨은 상자 {name} +{coins}" + (f", 4/4 +{bonus}" if bonus else "")))
            if name.startswith("B4"):
                self.events.append((self.t, "stamp_spire", "도장: 수정 첨탑"))
            self.add(coins + bonus)

    def best_band(self):
        best = None
        for band in range(3):
            p = B.P(); p.pick = self.pick; p.bag = self.bag; p.strl = p.spdl = self.lv()
            r = B.trip(p, ZONE, band, self.cap())
            if best is None or r[0] > best[0]:
                best = (r[0], band)
        return best[1]


EARLY_STEPS = ("first_ore", "fill_bag", "first_sell", "buy_bag2", "buy_pick2", "one_hit")


def run(eff=1.0, t_end=30 * 60, **kw):
    p = Player(eff=eff, **kw)
    first = True
    marks = {}
    while p.t < t_end:
        st = p.cur_step()
        if st == "coal_3":
            p.trip(1, want=1)
        elif st in ("copper_3", "deep_copper"):
            p.trip(2, want=2)
        elif st in EARLY_STEPS or (st == "buy_bag3" and p.buy_leather):
            p.trip(0, first=first)
        else:
            p.trip(p.best_band(), first=first)
        first = False
        p.shop()
        p.caches()
        for n in (100, 200, 300, 350, 400):
            if p.peak >= n and n not in marks:
                marks[n] = p.t
    p.events.sort()
    return p, marks


PROGRESS = ("step", "buy", "one_hit", "discover", "stamp_mid", "stamp_deep", "stamp_spire", "levelup", "cache")
Z4_KINDS = ("discover", "stamp_mid", "stamp_deep", "stamp_spire")


def gaps(events, kinds=PROGRESS, t1=900.0):
    pts = [0.0] + sorted(t for t, k, _ in events if k in kinds and t <= t1) + [t1]
    gs = [(b - a, a) for a, b in zip(pts, pts[1:])]
    return max(gs), sum(1 for g, _ in gs if g > 90)


def mmss(t):
    return f"{int(t // 60):2d}:{int(t % 60):02d}"


def print_timeline(eff, t_show=16 * 60, **kw):
    p, m = run(eff=eff, t_end=t_show + 60, **kw)
    print(f"\n타임라인 효율 {eff:.0%} (최고치 100/200/300/350/400: "
          + "/".join(f"{m[k] / 60:.1f}" if k in m else "-" for k in (100, 200, 300, 350, 400)) + "분)")
    for t, k, txt in p.events:
        if t <= t_show:
            print(f"  {mmss(t)}  {k:11s} {txt}")
    (g, at), over = gaps(p.events)
    print(f"  진행 비트 최대 간격 {g:.0f}초({mmss(at).strip()}부터), 90초 넘는 간격 {over}번")
    return p


def main_pacing():
    print("400코인(첫 포탈 준비) 도달 분: 효율 100 / 85 / 75 / 60%")
    rows = [("a 사다리 없음, 가죽 가방 안 삼, 성장 있음 (balance.py 원형과 같은 조건)", dict(caches=False, tutorial=False)),
            ("b 사다리 100 + 성장 (Z1+Z3)", dict(caches=False)),
            ("c b + 숨은 상자 40 (Z5, 탐색 시간 포함)", dict()),
            ("d 사다리 100, 성장 없음 (Lv 1 고정)", dict(caches=False, stats_growth=False))]
    for label, kw in rows:
        vals = []
        for eff in (1.0, 0.85, 0.75, 0.6):
            _, m = run(eff=eff, **kw)
            vals.append(f"{m[400] / 60:.1f}" if 400 in m else "-")
        print(f"  {label}: " + " / ".join(vals))
    for eff in (1.0, 0.85, 0.75):
        p = print_timeline(eff)
        for label, kinds in (("Lv업 없이", tuple(k for k in PROGRESS if k != "levelup")),
                             ("상자 없이", tuple(k for k in PROGRESS if k != "cache")),
                             ("사다리·구매만", ("step", "buy", "one_hit"))):
            (g, at), over = gaps(p.events, kinds)
            print(f"  - {label}: 최대 {g:.0f}초({mmss(at).strip()}부터), 90초 초과 {over}번")


# 계획 9.3 '빼면 어떻게 되나' 표. (라벨, run 인자, 비트로 세는 종류)
SCENARIOS = [
    ("권고 묶음 Z1~Z5 (14단계)", dict(), PROGRESS),
    ("검토 전 13단계 (save_350 없음)", dict(ladder=LADDER13), PROGRESS),
    ("Z4 없이", dict(), tuple(k for k in PROGRESS if k not in Z4_KINDS)),
    ("Z5 없이", dict(caches=False), PROGRESS),
    ("Z3 없이", dict(stats_growth=False), PROGRESS),
    ("Z2 없이 Z1 (문구만 '코인 n', 비트 같음)", dict(), PROGRESS),
    ("Z1 없이 Z3·Z4·Z5 (9단계, 상자 힌트는 save_portal)", dict(ladder=BASE9), PROGRESS),
    ("Z1·Z5 없이 (9단계, Z3·Z4만)", dict(ladder=BASE9, caches=False), PROGRESS),
    ("패키지 없음 (9단계, 코어만)", dict(ladder=BASE9, caches=False, stats_growth=False),
     ("step", "buy", "one_hit")),
    ("가죽 가방 안 삼 (건너뛰기 규칙)", dict(buy_leather=False), PROGRESS),
]


def check_no_premature_skip():
    """사는 플레이어(정상 흐름)는 어느 표·효율에서도 건너뛰기가 일어나지 않아야 한다."""
    for ladder in (LADDER14, BASE9):
        for eff in (1.0, 0.85, 0.75, 0.6):
            p, _ = run(eff=eff, t_end=20 * 60, ladder=ladder)
            bad = [txt for _, k, txt in p.events if k == "skip"]
            assert not bad, (eff, bad)


def main_scenarios():
    check_no_premature_skip()
    print("진행 비트 최대 간격(초) / 90초 넘는 간격 수, 0~15분. 효율 100 / 85 / 75%")
    for label, kw, kinds in SCENARIOS:
        cells = []
        for eff in (1.0, 0.85, 0.75):
            p, _ = run(eff=eff, t_end=17 * 60, **kw)
            (g, at), over = gaps(p.events, kinds)
            cells.append(f"{g:4.0f}초 {over}번({mmss(at).strip()}~)")
        print(f"  {label}: " + " | ".join(cells))


def main_nodes():
    tbar = {0: 15.0, 1: 0.6 * 15 + 0.4 * 30, 2: 0.4 * 15 + 0.35 * 30 + 0.25 * 60}
    print("구역별 평균 리스폰 Tbar(초):", tbar)
    for pick, bag, lv in ((1, 1, 1), (2, 2, 3), (2, 3, 8)):
        p = B.P(); p.pick = pick; p.bag = bag; p.strl = p.spdl = lv
        row = []
        for band in range(3):
            r = B.trip(p, ZONE, band, B.bag_cap(bag))
            row.append(f"{BANDS[band][0]} lambda {r[4] / r[1]:.3f}")
        print(f"  곡괭이 {pick}·가방 {bag}·Lv {lv}: " + ", ".join(row))
    print("5명이 한 구역에 모두 있을 때 남는 비율 a = 1 - 5 x lambda x Tbar / N")
    for band, n_list, (pick, bag, lv) in ((0, (96, 80, 72), (2, 3, 8)), (0, (80,), (2, 2, 3)),
                                          (1, (48, 40), (2, 3, 8)), (1, (48,), (2, 2, 3)),
                                          (2, (64, 48), (2, 3, 8))):
        p = B.P(); p.pick = pick; p.bag = bag; p.strl = p.spdl = lv
        r = B.trip(p, ZONE, band, B.bag_cap(bag))
        lam = r[4] / r[1]
        for n in n_list:
            rr = 5 * lam * tbar[band]
            print(f"  {BANDS[band][0]} N {n} (곡괭이 {pick}·가방 {bag}·Lv {lv}): R {rr:.1f}, a {1 - rr / n:.0%}")


def main_long():
    import rebirth as R
    orig = B.P

    def once(extra):
        state = {"n": 0}

        class Seeded(orig):
            def __init__(self, *a, **k):
                super().__init__(*a, **k)
                if state["n"] == 0:
                    self.coins = extra
                state["n"] += 1

        out = []
        for seed in range(1, 6):
            state["n"] = 0
            B.P = Seeded
            try:
                first, star_t = R.simulate_rb("f2p", seed=seed, t_max=320 * 3600, max_star=10)
            finally:
                B.P = orig
            out.append((first[2] / 60, star_t[1] / 3600, first[8] / 3600, star_t[8] / 3600))
        return [statistics.median(o[i] for o in out) for i in range(4)]

    print("1회성 코인을 시작 시점에 몰아 준 상한(실제는 15분에 나눠 받으므로 이보다 작다)")
    for extra in (0, 100, 140):
        z2, s1, z8, s8 = once(extra)
        print(f"  시작 코인 +{extra:3d}: 존 2 {z2:.1f}분 | 첫 환생 {s1:.2f}시간 | 존 8 {z8:.2f}시간 | ★8 {s8:.1f}시간")


if __name__ == "__main__":
    try:  # Windows 콘솔(cp949)에서 못 찍는 글자가 있어도 멈추지 않게
        sys.stdout.reconfigure(errors="replace")
    except (AttributeError, ValueError):
        pass
    if "--nodes" in sys.argv:
        main_nodes()
    elif "--long" in sys.argv:
        main_long()
    elif "--scenarios" in sys.argv:
        main_scenarios()
    elif "--eff" in sys.argv:
        print_timeline(float(sys.argv[sys.argv.index("--eff") + 1]))
    else:
        main_pacing()
