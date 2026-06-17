"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopOverviewPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GachaController_1 = require("../../../Gacha/GachaController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    WeaponInstance_1 = require("../../../Weapon/WeaponInstance"),
    RoleController_1 = require("../../RoleController"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopOverviewMaterialItem_1 = require("./RoleDevelopOverviewMaterialItem"),
    RoleDevelopProjectPhantomSuitItem_1 = require("./RoleDevelopProjectPhantomSuitItem");
class RoleDevelopOverviewPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.mVp = void 0, this.SVp = void 0, this.yVp = 0, this.Wpa = () => {
                var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
                e <= 0 || (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e) ? RoleController_1
                    .RoleController.OpenRoleMainView(0, e) : void 0 !== (e = RoleDevelopUtil_1
                        .RoleDevelopUtil.GetHotRoleGachaId(e, !0)) && GachaController_1.GachaController
                    .OpenGachaView(e))
            }, this.Je0 = () => {
                var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
                e <= 0 || !ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e) || this.Ze0(e) && UiManager_1
                    .UiManager.OpenView("RoleDevelopRootView", {
                        RoleId: e,
                        CategoryType: 2
                    })
            }, this.gVp = () => new RoleDevelopOverviewMaterialItem_1.RoleDevelopOverviewMaterialItem, this
            .EVp = () => new RoleDevelopProjectPhantomSuitItem_1.RoleDevelopProjectPhantomSuitItem, this.et0 =
            e => {
                var t = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
                0 < t && RoleDevelopUtil_1.RoleDevelopUtil.HandleItemJump(t, e)
            }, this.tt0 = () => {
                var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
                e <= 0 || (e = {
                    RoleId: e,
                    IsFromRoleDev: !0,
                    SuccessCallBack: this.eRm,
                    GetSelectedFetterGroupIdCallBack: this.MVp
                }, UiManager_1.UiManager.OpenView("VisionRecommendView", e))
            }, this.qdi = e => {
                var t = this.mVp?.GetLayoutItemList();
                if (t)
                    if (this.Az0() !== t.length) this.RefreshView();
                    else
                        for (const o of t) o.HasItem(e) && o.RefreshSelf()
            }, this.it0 = () => {
                ControllerHolder_1.ControllerHolder.RoleController.OpenRoleDevelopSelectTargetView(1)
            }, this.eRm = (e, t) => {
                this.yVp = t, this.IVp()
            }, this.MVp = e => this.yVp
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIVerticalLayout],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIText],
            [13, UE.UIText],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.Wpa],
            [5, this.Je0],
            [8, this.tt0],
            [11, this.it0]
        ]
    }
    async OnBeforeStartAsync() {
        RoleController_1.RoleController.RequestRoleDevelopVisionRecommendData(), await RoleController_1
            .RoleController.RequestRoleDevelopDependentData()
    }
    OnStart() {
        this.mVp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.gVp), this.SVp =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), this.EVp), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi)
    }
    RefreshView() {
        var e, t, o, i, r, l = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId,
            a = 0 < l;
        this.GetItem(0)
            .SetUIActive(!a), this.GetItem(1)
            .SetUIActive(a), a && (a = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(l), e = void 0 !==
                RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaId(l, !0), this.GetItem(16)
                .SetUIActive(a || e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), e && !a ?
                    "RoleProject_GuideBookTitle02" : "RoleProject_GuideBookTitle01"), e = ModelManager_1
                .ModelManager.RoleDevelopModel.GetRoleDevelopData(l)) && (o = e.GetProjectData(), e = e
                .GetDevelopRoleData(), a = a && this.Ze0(l), r = o.GetSkillPlanNeedItems(), i = this.Uz0(l)) &&
            (t = RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(i, !0, !0, !0)
                .map(e => ({
                    GroupItem: e,
                    JumpCallback: this.et0
                })), this.mVp?.RefreshByData(t), t = this.rt0(i), i = e.GetRoleLevel() >= o
            .GetRoleTargetLevel(), r = 0 === r.length, o = e.GetWeaponLevel() >= o.GetWeaponTargetLevel(), i =
                i && r && !a && o, r = this.GetText(12), i ? LguiUtil_1.LguiUtil.SetLocalTextNew(r,
                    "RoleProject_ChoseRole_FinishTips") : t ? LguiUtil_1.LguiUtil.SetLocalTextNew(r,
                    "RoleProject_ChoseRole_ItemTips02") : LguiUtil_1.LguiUtil.SetLocalTextNew(r,
                    "RoleProject_GuideBookTitle00"), this.GetSprite(2)
                .SetUIActive(t), this.GetItem(4)
                .SetUIActive(a), a && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14),
                    "RoleProject_GuideBookTips01"), RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(l) ?
                this.GetItem(15)
                .SetUIActive(!1) : (this.GetItem(15)
                    .SetUIActive(!0), this.yVp = e.GetRecommendFetterGroupId(), this.IVp()))
    }
    rt0(e) {
        var t = new Map;
        for (const l of e) RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(l.ItemId) || t.set(l.ItemId, (t.get(l
            .ItemId) ?? 0) + l.Count);
        var o, i, r = ModelManager_1.ModelManager.InventoryModel;
        for ([o, i] of t)
            if (r.GetItemCountByConfigId(o) < i) return !1;
        return !0
    }
    Ze0(e) {
        var t, e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(e);
        return !(e instanceof WeaponInstance_1.WeaponInstance) || (t = ConfigManager_1.ConfigManager
            .RoleDevConfig.GetRoleDevStaticConfig()
            .WeaponQualityThreshold, e.GetItemConfig()
            .QualityId < t)
    }
    IVp() {
        var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId,
            e = ModelManager_1.ModelManager.RoleDevelopModel.GetRoleDevelopData(e);
        e && (e = e.GetDevelopRoleData()
            .GetRecommendPhantomSuits(this.yVp), this.SVp?.RefreshByData(e))
    }
    Az0() {
        var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
        return !(e <= 0) && (e = this.Uz0(e)) ? RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(
                e, !0, !0, !0)
            .length : 0
    }
    Uz0(e) {
        var t, o = ModelManager_1.ModelManager.RoleDevelopModel.GetRoleDevelopData(e);
        if (o) return o = o.GetProjectData(), e = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e) && this
            .Ze0(e), t = [...o.GetRoleUpgradeNeedItems(), ...o.GetRoleBreachNeedItems(), ...o
                .GetSkillPlanNeedItems()
            ], e || t.push(...o.GetWeaponUpgradeNeedItems(), ...o.GetWeaponBreachNeedItems()), t
    }
}
exports.RoleDevelopOverviewPanel = RoleDevelopOverviewPanel;
//# sourceMappingURL=RoleDevelopOverviewPanel.js.map
