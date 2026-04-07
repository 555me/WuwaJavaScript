"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleWeaponTabView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiTabViewBase_1 = require("../../../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballWeaponAttrView_1 = require("../Weapon/PinballWeaponAttrView");
class PinballRoleWeaponTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.ViewProxy = void 0, this.AttrView = void 0, this.ConfirmButtonItem = void 0, this.Z4C = () => {
            this.OpenWeaponEquipView()
        }, this.sOt = () => {
            this.OpenWeaponEquipView()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.Z4C],
            [7, this.sOt]
        ]
    }
    async OnBeforeStartAsync() {
        this.AttrView = new PinballWeaponAttrView_1.PinballWeaponAttrView, this.ConfirmButtonItem = new ButtonItem_1.ButtonItem, await Promise.all([this.AttrView.CreateThenShowByActorAsync(this.GetItem(6).GetOwner()), this.ConfirmButtonItem.CreateThenShowByActorAsync(this.GetButton(7).GetOwner())]), this.ConfirmButtonItem.SetRedDotVisible(!1), this.ConfirmButtonItem.SetLocalTextNew("Pinball_Weapon_SelectInfo05"), this.ConfirmButtonItem.SetFunction(this.sOt)
    }
    OnBeforeShow() {
        this.ViewProxy = this.ExtraParams, this.RefreshView()
    }
    async OnShowAsyncImplementImplement() {
        await this.UiViewSequence?.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise)
    }
    async OnHideAsyncImplementImplement() {
        await this.UiViewSequence?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    RefreshView() {
        var i, e, t, s = this.ViewProxy?.GetRoleData();
        s && (t = void 0 !== (i = s.GetWeaponData()), this.GetItem(0).SetUIActive(t), this.GetItem(8).SetUIActive(!t), this.GetItem(9).SetUIActive(!t), this.GetButton(7).RootUIComp.SetUIActive(t), t ? (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponConfigById(i.Id), e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponTypeConfigById(t.Type), this.SetTextureByPath(e.Icon, this.GetTexture(1)), this.SetTextureByPath(t.Icon, this.GetTexture(5)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.Name), this.AttrView?.Refresh(i)) : (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigByRoleId(s.GetId())) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Pinball_Character_lockedinfo", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name)))
    }
    RefreshByRoleChange() {
        this.RefreshView()
    }
    OpenWeaponEquipView() {
        var i = this.ViewProxy?.GetRoleData(),
            e = this.ViewProxy?.GetActivityData();
        i && e && (e = {
            ActivityData: e,
            RoleData: i
        }, UiManager_1.UiManager.OpenView("PinballWeaponEquipView", e))
    }
}
exports.PinballRoleWeaponTabView = PinballRoleWeaponTabView;
//# sourceMappingURL=PinballRoleWeaponTabView.js.map