"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleDevelopWorldDropEnoughTipsController = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
WAIT_INTERVAL_MS = 500;
class RoleDevelopWorldDropEnoughTipsController
{
    static TryShow(o, e)
    {
        ModelManager_1.ModelManager.RoleDevelopModel.EnqueueWorldDropTip(o, e) && RoleDevelopWorldDropEnoughTipsController.xmr()
    }
    static xmr()
    {
        var o = ModelManager_1.ModelManager.RoleDevelopModel;
        !o.IsWorldDropTipShowing && o.HasPendingWorldDropTip() && (RoleDevelopWorldDropEnoughTipsController.fS0() ? o.AdvanceWorldDropTipToNext() && UiManager_1.UiManager.OpenView("RoleDevelopWorldDropEnoughTips") : RoleDevelopWorldDropEnoughTipsController.CS0())
    }
    static fS0()
    {
        var o = ModelManager_1.ModelManager.ItemModel;
        return o.IsWaitItemListEmpty() && o.IsWaitPhantomListEmpty() && o.IsWaitVillageInfrTreeListEmpty() && !UiManager_1.UiManager.IsViewOpen("NewItemTipsView") && !UiManager_1.UiManager.IsViewOpen("PhantomTipsView") && !UiManager_1.UiManager.IsViewOpen("VillageInfrNewTipsView")
    }
    static CS0()
    {
        RoleDevelopWorldDropEnoughTipsController.pS0 || (RoleDevelopWorldDropEnoughTipsController.pS0 = TimerSystem_1.TimerSystem.Forever(RoleDevelopWorldDropEnoughTipsController.vS0, WAIT_INTERVAL_MS, void 0, void 0, "RoleDevelopWorldDropEnoughTips.WaitNewItemTips"))
    }
    static yS0()
    {
        var o = RoleDevelopWorldDropEnoughTipsController.pS0;
        o && (RoleDevelopWorldDropEnoughTipsController.pS0 = void 0, o.Remove())
    }
    static GetCurrentDisplayItemId()
    {
        return ModelManager_1.ModelManager.RoleDevelopModel?.GetWorldDropTipCurrentEntry()?.DisplayItemId
    }
    static TryShowNext()
    {
        var o = ModelManager_1.ModelManager.RoleDevelopModel;
        o && (o.IsWorldDropTipShowing = !1), RoleDevelopWorldDropEnoughTipsController.xmr()
    }
}(exports.RoleDevelopWorldDropEnoughTipsController = RoleDevelopWorldDropEnoughTipsController).pS0 = void 0;
RoleDevelopWorldDropEnoughTipsController.vS0 = () =>
{
    var o = ModelManager_1.ModelManager.RoleDevelopModel;
    o && o.HasPendingWorldDropTip() ? RoleDevelopWorldDropEnoughTipsController.fS0() && (RoleDevelopWorldDropEnoughTipsController.yS0(), RoleDevelopWorldDropEnoughTipsController.xmr()) : RoleDevelopWorldDropEnoughTipsController.yS0()
};
//# sourceMappingURL=RoleDevelopWorldDropEnoughTipsController.js.map
