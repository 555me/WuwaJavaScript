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
        super(...arguments), this.KDm = 0, this.NTt = void 0, this.vGf = void 0, this.cNf = void 0, this.Fr = () => {
            this.NTt?.(this.KDm)
        }, this.CGf = () => {
            this.vGf?.(this.KDm)
        }, this.lNf = () => {
            this.cNf?.()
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
        t && (t.OnPointEnterCallBack.Bind(this.CGf), t.OnPointExitCallBack.Bind(this.lNf))
    }
    OnBeforeShow() {
        this.Refresh()
    }
    Refresh() {
        var t, i = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfig(this.KDm);
        i && (t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMotorLinkageController.ActivityData, this.GetItem(1)?.SetUIActive(t.IsStickerReceived(i.IpStickerList[0])), this.GetItem(2)?.SetUIActive(t.IsStickerReceived(i.IpStickerList[1])), i = t.IpHasAnyRewardCanReceive(this.KDm), this.GetItem(3)?.SetUIActive(i))
    }
    SetIpId(t) {
        this.KDm = t
    }
    SetClickCallback(t) {
        this.NTt = t
    }
    SetEnterCallback(t) {
        this.vGf = t
    }
    SetExitCallback(t) {
        this.cNf = t
    }
}
exports.MotorLinkageButton = MotorLinkageButton;
//# sourceMappingURL=MotorLinkageButtonItem.js.map