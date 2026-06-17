"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManagerConfigResetPopItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
class PhantomManagerConfigResetPopItem extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CurrentSelectId = 0, this.OnSuccessCb = void 0, this.ilC = () => {
            this.GetExtendToggle(3)
                .SetToggleState(0), this.CurrentSelectId = 0
        }, this.rlC = () => {
            this.GetExtendToggle(2)
                .SetToggleState(0), this.CurrentSelectId = 1
        }, this.jhm = () => {
            this.CloseMe()
        }, this.iGu = () => {
            ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData()
                .ResetAllFetterOpen(1 === this.CurrentSelectId)
                .then(e => {
                    e && (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "PhantomProject_CleanPlan_Des_6"), this.OnSuccessCb && this
                    .OnSuccessCb(), this.CloseMe())
                })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIExtendToggle],
            [3, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [0, this.jhm],
            [1, this.iGu],
            [2, this.ilC],
            [3, this.rlC]
        ]
    }
    OnStart() {
        this.GetExtendToggle(2)
            .SetToggleState(1), this.OnSuccessCb = this.OpenParam
    }
}
exports.PhantomManagerConfigResetPopItem = PhantomManagerConfigResetPopItem;
//# sourceMappingURL=PhantomManagerConfigResetPopItem.js.map
