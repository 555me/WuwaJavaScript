"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopWorldDropEnoughTipsController = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager");
class RoleDevelopWorldDropEnoughTipsController {
    static TryShow(e, o) {
        ModelManager_1.ModelManager.RoleDevelopModel.EnqueueWorldDropTip(e, o) && RoleDevelopWorldDropEnoughTipsController.xmr()
    }
    static xmr() {
        var e = ModelManager_1.ModelManager.RoleDevelopModel;
        !e.IsWorldDropTipShowing && e.HasPendingWorldDropTip() && e.AdvanceWorldDropTipToNext() && UiManager_1.UiManager.OpenView("RoleDevelopWorldDropEnoughTips")
    }
    static GetCurrentDisplayItemId() {
        return ModelManager_1.ModelManager.RoleDevelopModel?.GetWorldDropTipCurrentEntry()?.DisplayItemId
    }
    static TryShowNext() {
        var e = ModelManager_1.ModelManager.RoleDevelopModel;
        e && (e.IsWorldDropTipShowing = !1), RoleDevelopWorldDropEnoughTipsController.xmr()
    }
}
exports.RoleDevelopWorldDropEnoughTipsController = RoleDevelopWorldDropEnoughTipsController;
//# sourceMappingURL=RoleDevelopWorldDropEnoughTipsController.js.map