"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectWeaponDevItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectMaterialItem_1 = require("./RoleDevelopProjectMaterialItem"),
    weaponDevelopMaterialTypeToLogSubPageMap = {
        [2]: 12,
        4: 13,
        7: 14
    };
class RoleDevelopProjectWeaponDevItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.qVp = void 0, this.GVp = void 0, this.s4e = void 0, this
            .vpm = void 0, this.ypm = void 0, this.oad = () => {
                this.qVp?.(), this.Pe && ControllerHolder_1.ControllerHolder.RoleController.LogRoleDevelopClick(
                    this.Pe.GetId(), 2, 10)
            }, this.y8i = () => {
                var e;
                this.Pe && (e = this.Pe.GetDevelopRoleData()
                        .GetWeaponInstance()) && 0 < (e = RoleDevelopUtil_1.RoleDevelopUtil
                        .GetHotWeaponGachaIds(e.GetItemId(), !0))
                    .length && UiManager_1.UiManager.OpenView("GachaMainView", e[0])
            }, this.Bqe = () => new RoleDevelopProjectMaterialItem_1.RoleDevelopProjectMaterialItem, this.OVp =
            () => {
                var e, t;
                this.Pe && (t = this.Pe.GetDevelopRoleData()
                    .GetWeaponInstance()) && (e = t.GetIncId() ?? 0, t = t.GetItemId(), 0 < e ?
                    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemUid(e, t) :
                    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t))
            }, this.FVp = () => {
                var e, t;
                this.Pe && (t = this.Pe.GetDevelopRoleData()
                    .GetWeaponInstance()) && (e = ModelManager_1.ModelManager.WeaponSkinModel
                    .GetSkinIdByRoleId(t.GetRoleId()), t = {
                        WeaponIncId: t.GetIncId(),
                        WeaponSkinId: e,
                        IsFromRoleRootView: !1
                    }, UiManager_1.UiManager.OpenView("WeaponRootView", t), t = (e = this.Pe
                        .GetDevelopRoleData())
                    .IsWeaponMaxLevel() && !e.IsWeaponNeedBreakUp() ? 15 : 11, ControllerHolder_1
                    .ControllerHolder.RoleController.LogRoleDevelopClick(this.Pe.GetId(), 2, t))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIVerticalLayout],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.oad],
            [11, this.y8i]
        ]
    }
    async OnBeforeStartAsync() {
        this.NVp(), this.dAn(), await this.Oa1()
    }
    NVp() {
        this.GVp = new SmallItemGrid_1.SmallItemGrid, this.GVp.Initialize(this.GetItem(4)
            .GetOwner()), this.GVp.BindOnExtendToggleClicked(this.OVp)
    }
    async Oa1() {
        this.vpm = new ButtonItem_1.ButtonItem, await this.vpm.CreateThenShowByActorAsync(this.GetItem(7)
            .GetOwner()), this.ypm = new ButtonItem_1.ButtonItem, await this.ypm.CreateThenShowByActorAsync(
            this.GetItem(8)
            .GetOwner()), this.vpm.SetFunction(this.FVp), this.ypm.SetFunction(this.FVp)
    }
    dAn() {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), this.Bqe)
    }
    RefreshByData(e) {
        this.Pe = e, this.RefreshWeaponView(), this.RefreshLayout()
    }
    RefreshWeaponView() {
        var e, t, i, o, r, s, a;
        this.Pe && (e = this.Pe.GetDevelopRoleData(), r = this.Pe.GetProjectData(), s = e.GetWeaponInstance(),
            t = this.GVp, o = e.GetWeaponLevel(), i = this.GetText(6), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(5), e.GetWeaponName()), t.SetToggleInteractive(void 0 !== s), this.GetItem(12)
            .SetUIActive(void 0 !== s), s ? (a = {
                    Type: 4,
                    ItemConfigId: s.GetItemId(),
                    BottomTextId: "Text_LevelShow_Text",
                    BottomTextParameter: [o],
                    Data: this.Pe
                }, t.Apply(a), a = ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(s), this
                .GetItem(0)
                .SetUIActive(a), a = RoleDevelopUtil_1.RoleDevelopUtil.GetHotWeaponGachaIds(s.GetItemId(), !
                    0), this.GetButton(11)
                .RootUIComp.SetUIActive(0 < a.length), a = o >= e.GetWeaponTargetLevel(), o = o >= s
                .GetMaxLevel(), this.vpm.SetLocalTextNew(s = a || o ? "RoleProject_Button02" :
                    "RoleProject_Button01"), this.ypm.SetLocalTextNew(s), a || o ? (this.vpm.SetUiActive(!
                    0), this.ypm.SetUiActive(!1)) : (s = r.GetWeaponUpgradeNeedItems(), r = r
                    .GetWeaponBreachNeedItems(), s = RoleDevelopUtil_1.RoleDevelopUtil
                    .CheckIsAllNeedItemsEnoughOrCanBeFilled(s) && RoleDevelopUtil_1.RoleDevelopUtil
                    .CheckIsAllNeedItemsEnoughOrCanBeFilled(r), this.vpm.SetUiActive(!s), this.ypm
                    .SetUiActive(s)), a && !o ? LguiUtil_1.LguiUtil.SetLocalTextNew(i,
                "RoleProject_Tips04") : LguiUtil_1.LguiUtil.SetLocalTextNew(i, "RoleProject_TargetLevel", [e
                    .GetWeaponTargetLevel()
                ]), i.SetUIActive(!o)) : (r = this.Pe.GetProjectData()
                .GetWeaponType(), s = ConfigManager_1.ConfigManager.RoleDevConfig
                .GetRoleDevWeaponItemConfig(r), t.SetIconByPath(s.WeaponTypeIcon), t.SetBottomTextVisible(!
                    1), t.SetQuality(), i.SetUIActive(!1), a = RoleDevelopUtil_1.RoleDevelopUtil
                .IsAnyProspectRole(this.Pe.GetId()), this.GetItem(0)
                .SetUIActive(!a)))
    }
    RefreshLayout() {
        if (this.Pe) {
            const i = this.Pe.GetId();
            var e = this.Pe.GetProjectData()
                .GetWeaponDevelopProjectViewItems();
            e.forEach(e => {
                var t = weaponDevelopMaterialTypeToLogSubPageMap[e.GroupItem.Type];
                t && (e.LogSubPage = t, e.LogRoleId = i, e.LogMainPage = 2)
            }), this.s4e.RefreshByData(e)
        }
    }
    OnCommonItemCountAnyChange(e) {
        for (const t of this.s4e.GetLayoutItemList()) t.HasItem(e) && t.RefreshSelf()
    }
    SetClickSwitchCallback(e) {
        this.qVp = e
    }
}
exports.RoleDevelopProjectWeaponDevItem = RoleDevelopProjectWeaponDevItem;
//# sourceMappingURL=RoleDevelopProjectWeaponDevItem.js.map
