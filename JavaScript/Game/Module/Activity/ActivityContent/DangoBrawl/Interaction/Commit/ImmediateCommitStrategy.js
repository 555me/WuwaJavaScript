"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ImmediateCommitStrategy = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
BagSourceAdapter_1 = require("../../Touch/Adapters/BagSourceAdapter");
DangoBrawlPlaceUtil_1 = require("../../Util/DangoBrawlPlaceUtil");
class ImmediateCommitStrategy
{
    constructor(e)
    {
        this.Pe = void 0;
        this.Pe = e
    }
    async Commit(e, a, r, i)
    {
        if (void 0 === r) return Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Reject);
        switch (r.Kind)
        {
            case DangoBrawlDefine_1.EDragTargetKind.Shop:
                return this.dQv(e, a, r, i);
            case DangoBrawlDefine_1.EDragTargetKind.Bench:
                return this.cQv(e, a, r, i);
            case DangoBrawlDefine_1.EDragTargetKind.Bag:
                return this.uQv(e, a, r, i);
            default:
                return Promise.resolve(DangoBrawlDefine_1.EPlaceResult.Reject)
        }
    }
    async dQv(e, a, r, i)
    {
        return a.Source === DangoBrawlDefine_1.EDragSourceKind.Shop ? DangoBrawlDefine_1.EPlaceResult.Reject : this.May(e, a, r, i)
    }
    async cQv(e, a, r, i)
    {
        return this.May(e, a, r, i)
    }
    async uQv(e, a, r, i)
    {
        var t = this.Pe.BagpackData;
        return void 0 === t || void 0 === r.Bag ? DangoBrawlDefine_1.EPlaceResult.Reject : DangoBrawlPlaceUtil_1.DangoBrawlPlaceUtil.EvaluatePrimaryMode(t, a, r.Bag.LeftTopPos, r.Bag.Rotate) !== DangoBrawlPlaceUtil_1.EDangoBrawlPlaceMode.Direct ? DangoBrawlDefine_1.EPlaceResult.Holding : e instanceof BagSourceAdapter_1.BagSourceAdapter ? ([t] = await e.CommitToBagBestEffort(a, r, i), t || Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[ImmediateCommit] Bag 直落失败被回退 uid=${a.SourceUid} target=[${r.Bag.LeftTopPos.RowIndex},${r.Bag.LeftTopPos.ColIndex}]r${r.Bag.Rotate}（裁决 primaryMode=Direct 却提交失败）`), t ? DangoBrawlDefine_1.EPlaceResult.Success : DangoBrawlDefine_1.EPlaceResult.Reject) : this.May(e, a, r, i)
    }
    async May(e, a, r, i)
    {
        return await e.Commit(a, r, i) ? DangoBrawlDefine_1.EPlaceResult.Success : DangoBrawlDefine_1.EPlaceResult.Reject
    }
}
exports.ImmediateCommitStrategy = ImmediateCommitStrategy;
//# sourceMappingURL=ImmediateCommitStrategy.js.map
