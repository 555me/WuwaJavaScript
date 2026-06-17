"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MowingRiskUiContext = void 0;
class MowingRiskUiContext
{

    constructor(t)
    {

        this.AttachedModel = void 0;
        this.CurrentBuffViewUsage = 0;
        this.CurrentBuffViewType = 0;
        this.CurrentChosenOverviewBuffId = void 0;
        this.CurrentChosenProgressIndex = void 0;
        this.NewBuffToShowCache = [];
        this.AttachedModel = t
    }
    Dispose()
    {}
    SyncNewBuff(t)
    {

        for (const s of t) this.NewBuffToShowCache.includes(s) || this.NewBuffToShowCache.push(s)
    }
    ResetCacheInBattle()
    {

        this.NewBuffToShowCache.length = 0
    }
}
exports.MowingRiskUiContext = MowingRiskUiContext;
//# sourceMappingURL=MowingRiskUiContext.js.map
