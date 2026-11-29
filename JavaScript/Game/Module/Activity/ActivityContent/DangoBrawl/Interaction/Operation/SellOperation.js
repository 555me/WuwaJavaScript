"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SellOperation = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlMigrateUtil_1 = require("../../Util/DangoBrawlMigrateUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
class SellOperation
{
    constructor()
    {
        this.Type = DangoBrawlDefine_1.EDangoBrawlOptionType.Sell
    }
    CanExecute(e)
    {
        return e.TargetUid !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && !!(e = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.Data.BagpackData?.GetItem(e.TargetUid)) && !DangoBrawlUtil_1.DangoBrawlUtil.IsItemBlockSell(e.MyConfigId)
    }
    async Execute(e)
    {
        return SellOperation._iM(e.TargetUid)
    }
    static async _iM(e)
    {
        var a, r, l, o;
        n = ModelManager_1.ModelManager.DangoBrawlModel;
        t = n?.GetTouchController();
        i = t?.Data.BagpackData;
        t = t?.Data.BenchData;
        return !(!i || !t || !(a = i.GetItem(e)) || (r = !!(n = (n?.GetViewRegistry())?.GetBackpackView()); a.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? (l = 0 < DangoBrawlUtil_1.DangoBrawlUtil.GetSellPrice(a.MyConfigId); o = n?.BeginSellCoinHold() ?? 0, await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopSell(e, !1, void 0, r) ? (await DangoBrawlUtil_1.DangoBrawlUtil.FinishSellAsync(e, o, DangoBrawlDefine_1.DangoBrawlConst.SellFlyDurationButton, DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackButtonSell, l), 0) : (n?.CancelSell(o), 1)) : a.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag || (l = i.GetBagFollowerItems(e), t.HasCapacityFor(l.length) ? (o = 0 < DangoBrawlUtil_1.DangoBrawlUtil.GetSellPrice(a.MyConfigId); i = n?.BeginSellCoinHold() ?? 0, await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopSell(e, !1, l.map(e => e.MyUid), r) ? (DangoBrawlMigrateUtil_1.DangoBrawlMigrateUtil.MoveItemsToBenchDataOnly(l), DangoBrawlMigrateUtil_1.DangoBrawlMigrateUtil.EmitBagToBenchForItems(l), await DangoBrawlUtil_1.DangoBrawlUtil.FinishSellAsync(e, i, DangoBrawlDefine_1.DangoBrawlConst.SellFlyDurationButton, DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackButtonSell, o), 0) : (n?.CancelSell(i), Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[Sell] 售卖背包主体失败"), 1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, `[Sell] 售卖背包取消：备战席容量不足以容纳 ${l.length} 个 followers`), 1))))
    }
}
exports.SellOperation = SellOperation;
//# sourceMappingURL=SellOperation.js.map
