import random, statistics
# rarity indices: 2 희귀, 3 영웅, 4 전설, 5 신화, 6 비밀
PET_BASE = {2: .50, 3: .35, 4: .12, 5: .027, 6: .003}
PET_S5 = {2: .46, 3: .35, 4: .13, 5: .054, 6: .006}
PICK_BASE = {2: .55, 3: .32, 4: .11, 5: .02}
PICK_S5 = {2: .53, 3: .32, 4: .11, 5: .04}
def cond(d, minr):
    s = sum(v for k, v in d.items() if k >= minr)
    return {k: v / s for k, v in d.items() if k >= minr}
# step: (pulls, price, price_first, guarantee_min_rarity or None, table)
PET_STEPS = [(1, 5, None, None, "base"), (3, 25, None, None, "base"), (5, 49, None, 3, "base"),
             (10, 119, None, 4, "base"), (10, 179, None, None, "s5")]
PICK_STEPS = [(1, 9, None, None, "base"), (3, 29, None, None, "base"), (5, 69, None, 3, "base"),
              (10, 149, None, 4, "base"), (10, 229, None, None, "s5")]
def roll(rng, d):
    r = rng.random(); acc = 0
    for k, v in d.items():
        acc += v
        if r < acc: return k
    return max(d)
def cost_to_target(steps, base, s5, target, pity, rng):
    spent = 0; pulls = 0; since = 0; first = True; step = 0
    while True:
        n, price, pfirst, gmin, tab = steps[step]
        spent += pfirst if (first and pfirst) else price
        if step == 0: first = False
        table = s5 if tab == "s5" else base
        for i in range(n):
            pulls += 1; since += 1
            if since >= pity:
                r = target
            elif gmin is not None and i == n - 1:
                r = roll(rng, cond(table, gmin))
            else:
                r = roll(rng, table)
            if r >= target:
                return spent, pulls
        step = (step + 1) % len(steps)
rng = random.Random(7)
for name, steps, base, s5, pity in (("pet", PET_STEPS, PET_BASE, PET_S5, 50), ("pick", PICK_STEPS, PICK_BASE, PICK_S5, 50)):
    res = [cost_to_target(steps, base, s5, 5, pity, rng) for _ in range(200000)]
    costs = [c for c, _ in res]; pulls = [p for _, p in res]
    cyc = sum(s[1] for s in steps); cyc_first = cyc
    npulls = sum(s[0] for s in steps)
    print(f"{name}: cycle {npulls} pulls, first cycle {cyc_first}, later {cyc}, per-pull {cyc/npulls:.1f}")
    print(f"   to mythic+: mean cost {statistics.mean(costs):.0f}, median {statistics.median(costs):.0f}, p90 {sorted(costs)[int(.9*len(costs))]}, max {max(costs)}, mean pulls {statistics.mean(pulls):.1f}")
    for i, s in enumerate(steps):
        print(f"   step{i+1}: {s[0]} pulls, {s[1]} R (first {s[2]}), per pull {s[1]/s[0]:.1f}, guarantee {s[3]}")
    print("   guarantee slot odds 영웅+:", {k: round(v*100, 1) for k, v in cond(base, 3).items()}, " 전설+:", {k: round(v*100, 1) for k, v in cond(base, 4).items()})
    print("   sums", round(sum(base.values()), 6), round(sum(s5.values()), 6))
