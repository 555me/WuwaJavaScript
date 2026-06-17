"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballWeaponTipsTopView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    ActivityManager_1 = require("../../../../ActivityManager");
class PinballWeaponTipsTopView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.IZC = !0, this.S3C = i => {
            this.Pe ? ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks
                    .Proto_PinballActivity)
                .RequestWeaponLock(this.Pe.IncId, 0 === i) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "PinballBattle", 87, "锁定武器失败，武器数据为空")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [4, this.S3C]
        ]
    }
    Refresh(i) {
        this.Pe = i, this.Hqe()
    }
    SetLockToggleShowState(i) {
        this.IZC = i
    }
    Hqe() {
        this.Pe && (this.RefreshLockToggleShowState(), this.TrySetTextureByPath(ConfigManager_1.ConfigManager
                .PinballConfig?.GetPinballWeaponQualityConfigById(this.Pe.Quality)
                ?.TexQuality, this.GetTexture(0)), this.TrySetTextureByPath(this.Pe.Icon, this.GetTexture(
                1)), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), this.Pe.Name), LguiUtil_1
            .LguiUtil.TrySetLocalTextNew(this.GetText(3), ConfigManager_1.ConfigManager.PinballConfig
                ?.GetPinballWeaponTypeName(this.Pe.Type)), this.GetExtendToggle(4)
            ?.SetToggleStateForce(this.Pe.GetIsLock() ? 0 : 1))
    }
    RefreshLockToggleShowState() {
        this.GetExtendToggle(4)
            ?.RootUIComp.SetUIActive(this.IZC)
    }
}
exports.PinballWeaponTipsTopView = PinballWeaponTipsTopView;
//# sourceMappingURL=PinballWeaponTipsTopView.js.map
