"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballWeaponEquipTipItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../../Core/Common/Info"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Macro_1 = require("../../../../../../../Core/Preprocessor/Macro"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballWeaponAttrView_1 = require("./PinballWeaponAttrView"),
    PinballWeaponTipsTopView_1 = require("./PinballWeaponTipsTopView");
class PinballWeaponEquipTipItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.q9C = void 0, this.G9C = void 0, this.O9C = void 0, this
            .u7i = () => {
                this.Pe && this.Pe.ConfirmDelegate?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.q9C = new PinballWeaponTipsTopView_1.PinballWeaponTipsTopView, this.G9C =
            new PinballWeaponAttrView_1.PinballWeaponAttrView, this.O9C = new ButtonItem_1.ButtonItem,
            await Promise.all([this.q9C.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.G9C.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.O9C.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())]), this.O9C?.SetFunction(this.u7i), this.O9C.SetRedDotVisible(!1), this.GetText(7)
            .SetUIActive(Info_1.Info.IsBuildDevelopmentOrDebug)
    }
    SetLockToggleShowState(e) {
        this.q9C?.SetLockToggleShowState(e)
    }
    Refresh(e) {
        this.Pe = e, this.RefreshUi()
    }
    RefreshUi() {
        var e;
        this.Pe && (e = this.Pe.WeaponData, this.q9C?.Refresh(e), this.G9C?.Refresh(e), this.RefreshRoleItem(),
            this.RefreshStateItem())
    }
    RefreshLockToggleShowState() {
        this.q9C?.RefreshLockToggleShowState()
    }
    RefreshRoleItem() {
        var e;
        this.Pe && !((e = this.Pe.WeaponData.RoleId) <= 0) && (e = ConfigManager_1.ConfigManager.PinballConfig
                ?.GetPinballRoleConfigById(e)) ? (this.GetItem(4)
                .SetUIActive(!0), this.TrySetTextureByPath(e.SmallIcon, this.GetTexture(5)), e = ModelManager_1
                .ModelManager.PinballModel.GetRoleNameByPinballRoleConfig(e), e = MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew(e), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(6),
                    "Pinball_Weapon_ArmedInfo2", e)) : this.GetItem(4)
            .SetUIActive(!1)
    }
    RefreshStateItem() {
        if (this.Pe) {
            var i = this.Pe.State;
            if (this.O9C?.SetUiActive(this.Pe.ShowButton), this.Pe.ShowButton) {
                let e = "";
                switch (i) {
                    case 0:
                        e = "Pinball_Weapon_SelectInfo05";
                        break;
                    case 1:
                        e = "Pinball_Weapon_ArmedInfo1";
                        break;
                    case 2:
                        e = "Pinball_Weapon_SelectInfo06";
                        break;
                    default:
                        e = ""
                }
                this.O9C?.SetLocalTextNew(e), this.O9C?.SetEnableClick(0 === i)
            }
        }
    }
}
exports.PinballWeaponEquipTipItem = PinballWeaponEquipTipItem;
//# sourceMappingURL=PinballWeaponEquipTipItem.js.map
