"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopWorldDropEnoughTipsController = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    WAIT_INTERVAL_MS = 500;
class RoleDevelopWorldDropEnoughTipsController {
    static TryShow(o, e) {
        ModelManager_1.ModelManager.RoleDevelopModel.EnqueueWorldDropTip(o, e) &&
            RoleDevelopWorldDropEnoughTipsController.xmr()
    }
    static xmr() {
        var o = ModelManager_1.ModelManager.RoleDevelopModel;
        !o.IsWorldDropTipShowing && o.HasPendingWorldDropTip() && (RoleDevelopWorldDropEnoughTipsController.lS0() ?
            o.AdvanceWorldDropTipToNext() && UiManager_1.UiManager.OpenView("RoleDevelopWorldDropEnoughTips") :
            RoleDevelopWorldDropEnoughTipsController._S0())
    }
    static lS0() {
        var o = ModelManager_1.ModelManager.ItemModel;
        return o.IsWaitItemListEmpty() && o.IsWaitPhantomListEmpty() && o.IsWaitVillageInfrTreeListEmpty() && !
            UiManager_1.UiManager.IsViewOpen("NewItemTipsView") && !UiManager_1.UiManager.IsViewOpen(
                "PhantomTipsView") && !UiManager_1.UiManager.IsViewOpen("VillageInfrNewTipsView")
    }
    static _S0() {
        RoleDevelopWorldDropEnoughTipsController.uS0 || (RoleDevelopWorldDropEnoughTipsController.uS0 =
            TimerSystem_1.TimerSystem.Forever(RoleDevelopWorldDropEnoughTipsController.cS0, WAIT_INTERVAL_MS,
                void 0, void 0, "RoleDevelopWorldDropEnoughTips.WaitNewItemTips"))
    }
    static dS0() {
        var o = RoleDevelopWorldDropEnoughTipsController.uS0;
        o && (RoleDevelopWorldDropEnoughTipsController.uS0 = void 0, o.Remove())
    }
    static GetCurrentDisplayItemId() {
        return ModelManager_1.ModelManager.RoleDevelopModel?.GetWorldDropTipCurrentEntry()
            ?.DisplayItemId
    }
    static TryShowNext() {
        var o = ModelManager_1.ModelManager.RoleDevelopModel;
        o && (o.IsWorldDropTipShowing = !1), RoleDevelopWorldDropEnoughTipsController.xmr()
    }
}(exports.RoleDevelopWorldDropEnoughTipsController = RoleDevelopWorldDropEnoughTipsController)
.uS0 = void 0, RoleDevelopWorldDropEnoughTipsController.cS0 = () => {
    var o = ModelManager_1.ModelManager.RoleDevelopModel;
    o && o.HasPendingWorldDropTip() ? RoleDevelopWorldDropEnoughTipsController.lS0() && (
            RoleDevelopWorldDropEnoughTipsController.dS0(), RoleDevelopWorldDropEnoughTipsController.xmr()) :
        RoleDevelopWorldDropEnoughTipsController.dS0()
};
//# sourceMappingURL=RoleDevelopWorldDropEnoughTipsController.js.map
