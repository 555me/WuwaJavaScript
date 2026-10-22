"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlFightingClock = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
class DangoBrawlFightingClock
{
    constructor()
    {
        this.tXs = 0;
        this.eHS = 0
    }
    Tick(t)
    {
        this.tXs += t;
        t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.BattleReportPlayer;
        return t && t.IsFightOver() || (this.eHS = this.tXs);
        this.tXs
    }
    get Elapsed()
    {
        return this.tXs
    }
    get FightingElapsed()
    {
        return this.eHS
    }
}
exports.DangoBrawlFightingClock = DangoBrawlFightingClock;
//# sourceMappingURL=DangoBrawlFightingClock.js.map
