"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiySkinTogItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class MotorcycleDiySkinTogItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.BIl = 0, this.CanExecuteChange = void 0, this.OnClickToggleBack = void 0, this
            .kqe = () => {
                this.OnClickToggleBack?.(this.BIl)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(() => !this.CanExecuteChange || this.CanExecuteChange(this.BIl))
    }
    Refresh(t) {
        this.BIl = t;
        t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(t);
        t && this.SetTextureByPath(t.Icon, this.GetTexture(1))
    }
    SetRedDotVisible(t) {
        this.GetItem(4)
            .SetUIActive(t)
    }
    SetEquippedStatus(t) {
        this.GetTexture(2)
            .SetUIActive(t)
    }
    SetLockedStatus(t) {
        this.GetItem(3)
            .SetUIActive(t)
    }
    SetToggleStateForce(t, e = !0) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(t, e)
    }
    GetSkinId() {
        return this.BIl
    }
    GetToggleState() {
        return this.GetExtendToggle(0)
            .ToggleState
    }
}
exports.MotorcycleDiySkinTogItem = MotorcycleDiySkinTogItem;
//# sourceMappingURL=MotorcycleDiySkinTogItem.js.map
