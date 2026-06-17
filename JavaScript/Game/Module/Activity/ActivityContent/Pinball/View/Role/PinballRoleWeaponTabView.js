"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleWeaponTabView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballWeaponAttrView_1 = require("../Weapon/PinballWeaponAttrView");
class PinballRoleWeaponTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.ViewProxy = void 0, this.AttrView = void 0, this.ConfirmButtonItem = void 0,
            this.k9C = () => {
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
            [4, this.k9C],
            [7, this.sOt]
        ]
    }
    async OnBeforeStartAsync() {
        this.AttrView = new PinballWeaponAttrView_1.PinballWeaponAttrView, this.ConfirmButtonItem =
            new ButtonItem_1.ButtonItem, await Promise.all([this.AttrView.CreateThenShowByActorAsync(this
                .GetItem(6)
                .GetOwner()), this.ConfirmButtonItem.CreateThenShowByActorAsync(this.GetButton(7)
                .GetOwner())]), this.ConfirmButtonItem.SetLocalTextNew("Pinball_Weapon_SelectInfo05"), this
            .ConfirmButtonItem.SetFunction(this.sOt)
    }
    OnBeforeShow() {
        this.ViewProxy = this.ExtraParams, this.RefreshView(), this.UiViewSequence?.PlayOrReplaySequenceByName(
            "Start")
    }
    RefreshView() {
        var i = this.ViewProxy?.GetRoleData();
        if (i) {
            var e = i.GetWeaponData(),
                t = void 0 !== e;
            if (this.GetItem(0)
                .SetUIActive(t), this.GetItem(8)
                .SetUIActive(!t), this.GetItem(9)
                .SetUIActive(!t), this.GetButton(7)
                .RootUIComp.SetUIActive(t), t) {
                var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponConfigById(e.Id),
                    a = ConfigManager_1.ConfigManager.PinballConfig.GetPinballWeaponTypeConfigById(t.Type);
                this.SetTextureByPath(a.Icon2, this.GetTexture(1)), this.SetTextureByPath(t.Icon, this
                        .GetTexture(5)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name),
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), a.Name), this.AttrView?.Refresh(e)
            } else {
                t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigByRoleId(i.GetId());
                if (!t) return;
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "Pinball_Character_lockedinfo",
                    MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name))
            }
            this.ConfirmButtonItem?.SetRedDotVisible(ModelManager_1.ModelManager.PinballModel.GetWeaponRedDot(
                this.ViewProxy.GetActivityData()
                .Id, this.ViewProxy.GetRoleData()
                .GetId()))
        }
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
