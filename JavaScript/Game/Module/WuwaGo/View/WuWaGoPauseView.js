"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoPauseView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager");
class WuWaGoPauseView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.QJu = () => {}, this.sW0 = () => {
            UiManager_1.UiManager.CloseView("WuWaGoPauseView"), ControllerHolder_1.ControllerHolder
                .WuWaGoController.RollbackToSavePoint()
        }, this.JN0 = () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "玩家主动退出玩法"), this.CloseMeAsync()
                .then(() => {
                    ControllerHolder_1.ControllerHolder.WuWaGoController.EndGameplay(!1)
                })
        }, this.ZN0 = () => {
            UiManager_1.UiManager.CloseView("WuWaGoPauseView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.QJu],
            [1, this.sW0],
            [2, this.JN0],
            [3, this.ZN0]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), (this.GetButton(1)
                ?.GetOwner()
                ?.GetComponentByClass(UE.UIInteractionGroup.StaticClass()))
            ?.SetInteractable(ControllerHolder_1.ControllerHolder.WuWaGoController.IsRollbackAvailable())
    }
}
exports.WuWaGoPauseView = WuWaGoPauseView;
//# sourceMappingURL=WuWaGoPauseView.js.map
