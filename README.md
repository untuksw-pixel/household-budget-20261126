# household-budget-20261126

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/untuksw-pixel/household-budget-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/untuksw-pixel/household-budget-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HearthLedger — the household budget book. A static, fully offline site that keeps one month of household money in one place: an overview with spending charts and budget health, an interactive budget planner (income and category lines you can add, edit and remove, with every total recomputed live), a spending log that feeds the charts, a bills page with a due-date calendar and paid toggles, and savings goals with progress and months-to-goal worked out for you. It opens on a worked example month; change any figure and every page recalculates. No build step, no network requests: plain files under app/.

## Run it

```sh
node serve.ts        # or any static server with app/ at its root
# then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in: writes out/dossier.json
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=s88hqzas&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
