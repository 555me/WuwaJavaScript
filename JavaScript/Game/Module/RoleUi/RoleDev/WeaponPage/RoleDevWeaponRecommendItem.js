"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevWeaponRecommendItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevUtils_1 = require("../RoleDevUtils"),
    RoleDevRecommendItem_1 = require("./RoleDevRecommendItem");
class RoleDevWeaponRecommendItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.sft = void 0, this.pnd = void 0, this.A1d = void 0, this.D1d = void 0, this
            .OnClickBtnSwitch = void 0, this.Pe = void 0, this.hJs = () => {
                var t, e;
                this.Pe && (t = ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(this.Pe
                        .RoleId)
                    ?.GetIncId() ?? 0, e = this.Pe?.WeaponConfigId, 0 < t ? ControllerHolder_1
                    .ControllerHolder.ItemController.OpenItemTipsByItemUid(t, e) : 0 < e &&
                    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e))
            }, this.vnd = () => {
                return new RoleDevRecommendItem_1.RoleDevRecommendItem
            }, this.oad = () => {
                this.OnClickBtnSwitch && this.OnClickBtnSwitch()
            }, this.IOe = () => {
                var t = ModelManager_1.ModelManager.WeaponModel.GetWeaponInstanceByRoleId(this.Pe.RoleId)
                    .GetIncId();
                RoleDevUtils_1.RoleDevUtils.OpenWeaponReplaceView(this.Pe.RoleId, t), ControllerHolder_1
                    .ControllerHolder.RoleDevController.LogRoleDevSubPageClick(this.Pe.RoleId, 2, 6)
            }, this.y8i = () => {
                UiManager_1.UiManager.OpenView("GachaMainView", this.Pe.GachaId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIVerticalLayout],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.oad],
            [12, this.y8i]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.sft = new SmallItemGrid_1.SmallItemGrid, this.sft.Initialize(this.GetItem(3)
                .GetOwner()), this.sft.BindOnExtendToggleClicked(this.hJs), this.pnd = new GenericLayout_1
            .GenericLayout(this.GetVerticalLayout(9), this.vnd), this.A1d = new ButtonItem_1.ButtonItem, t.push(
                this.A1d.CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner())), this.A1d.SetFunction(this.IOe), this.A1d.SetLocalTextNew(
                "RoleProject_Button04"), this.D1d = new ButtonItem_1.ButtonItem, t.push(this.D1d
                .CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner())), this.D1d.SetFunction(this.IOe), this.D1d.SetLocalTextNew(
                "RoleProject_Button04"), await Promise.all(t)
    }
    Refresh(t) {
        this.Pe = t, this.fGd(t), this.RefreshWeaponViewItem(t), this.pnd.RefreshByData(t.SubRecommendItems)
    }
    fGd(t) {
        t = !t.IsRoleObtained || t.IsWeaponHighQuality;
        this.GetItem(11)
            .SetUIActive(t)
    }
    RefreshWeaponViewItem(t) {
        var e;
        t.IsRoleObtained ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.WeaponName), t
            .IsWeaponHighQuality ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                "RoleProject_Tips01") : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                "RoleProject_Tips08"), e = {
                Type: 4,
                ItemConfigId: ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(t
                        .WeaponConfigId)
                    .ItemId,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [t.WeaponLevel],
                Data: t
            }, this.sft.Apply(e), this.GetItem(6)
            .SetUIActive(!0), this.GetButton(12)
            .RootUIComp.SetUIActive(t.IsCall)) : (e = ConfigManager_1.ConfigManager.RoleDevConfig
            .GetRoleDevProjectConfig(t.RoleId), t = ConfigManager_1.ConfigManager.RoleDevConfig
            .GetRoleDevWeaponItemConfig(e.WeaponType), this.sft.SetIconByPath(t.WeaponTypeIcon), this.sft
            .SetBottomTextVisible(!1), this.sft.SetQuality(), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(4), t.WeaponTypeDescribe), this.GetText(5)
            ?.SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetButton(12)
            .RootUIComp.SetUIActive(!1)), this.A1d.SetUiActive(!0), this.D1d.SetUiActive(!1)
    }
    SetSwitchBtnVisible(t) {
        this.GetItem(11)
            ?.SetUIActive(t)
    }
}
exports.RoleDevWeaponRecommendItem = RoleDevWeaponRecommendItem;
//# sourceMappingURL=RoleDevWeaponRecommendItem.js.map
