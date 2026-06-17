"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorLinkageButton = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class MotorLinkageButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this._Dm = 0, this.NTt = void 0, this.x6f = void 0, this.Z9f = void 0, this.Fr =
        () => {
                this.NTt?.(this._Dm)
            }, this.D6f = () => {
                this.x6f?.(this._Dm)
            }, this.Y9f = () => {
                this.Z9f?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Fr]
        ]
    }
    OnStart() {
        var t = this.GetButton(0);
        t && (t.OnPointEnterCallBack.Bind(this.D6f), t.OnPointExitCallBack.Bind(this.Y9f))
    }
    OnBeforeShow() {
        this.Refresh()
    }
    Refresh() {
        var t, i = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfig(this._Dm);
        i && (t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController
            .ActivityData, this.GetItem(1)
            ?.SetUIActive(t.IsStickerReceived(i.IpStickerList[0])), this.GetItem(2)
            ?.SetUIActive(t.IsStickerReceived(i.IpStickerList[1])), i = t.IpHasAnyRewardCanReceive(this
            ._Dm), this.GetItem(3)
            ?.SetUIActive(i))
    }
    SetIpId(t) {
        this._Dm = t
    }
    SetClickCallback(t) {
        this.NTt = t
    }
    SetEnterCallback(t) {
        this.x6f = t
    }
    SetExitCallback(t) {
        this.Z9f = t
    }
}
exports.MotorLinkageButton = MotorLinkageButton;
//# sourceMappingURL=MotorLinkageButtonItem.js.map
