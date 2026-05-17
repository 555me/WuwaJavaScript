"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopOverviewPanel = void 0;
const UE = require("ue"),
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
        super(...arguments), this.SGp = void 0, this.wGp = void 0, this.LGp = 0, this.Wpa = () => {
            var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            e <= 0 || (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e) ? RoleController_1.RoleController.OpenRoleMainView(0, e) : void 0 !== (e = RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaId(e, !0)) && GachaController_1.GachaController.OpenGachaView(e))
        }, this.Q7p = () => {
            var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            e <= 0 || !ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e) || this.X7p(e) && UiManager_1.UiManager.OpenView("RoleDevelopRootView", {
                RoleId: e,
                CategoryType: 2
            })
        }, this.MGp = () => new RoleDevelopOverviewMaterialItem_1.RoleDevelopOverviewMaterialItem, this.PGp = () => new RoleDevelopProjectPhantomSuitItem_1.RoleDevelopProjectPhantomSuitItem, this.Y7p = e => {
            var o = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            0 < o && RoleDevelopUtil_1.RoleDevelopUtil.HandleItemJump(o, e)
        }, this.z7p = () => {
            var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            e <= 0 || (e = {
                RoleId: e,
                IsFromRoleDev: !0,
                SuccessCallBack: this.eRm,
                GetSelectedFetterGroupIdCallBack: this.bGp
            }, UiManager_1.UiManager.OpenView("VisionRecommendView", e))
        }, this.J7p = () => {
            ControllerHolder_1.ControllerHolder.RoleController.OpenRoleDevelopSelectTargetView(1)
        }, this.eRm = (e, o) => {
            this.LGp = o, this.UGp()
        }, this.bGp = e => this.LGp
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
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.Wpa],
            [5, this.Q7p],
            [8, this.z7p],
            [11, this.J7p]
        ]
    }
    async OnBeforeStartAsync() {
        await ControllerHolder_1.ControllerHolder.RoleController.RequestRoleDevelopDependentData()
    }
    OnStart() {
        this.SGp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.MGp), this.wGp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), this.PGp)
    }
    RefreshView() {
        var e, o, i, t, r, l = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId,
            a = 0 < l;
        this.GetItem(0).SetUIActive(!a), this.GetItem(1).SetUIActive(a), a && (a = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(l), e = void 0 !== RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaId(l, !0), this.GetButton(3).RootUIComp.SetUIActive(a || e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), e ? "RoleProject_GuideBookTitle02" : "RoleProject_GuideBookTitle01"), e = ModelManager_1.ModelManager.RoleDevelopModel.GetRoleDevelopData(l)) && (i = e.GetProjectData(), e = e.GetDevelopRoleData(), a = a && this.X7p(l), r = i.GetSkillPlanNeedItems(), t = [...i.GetRoleUpgradeNeedItems(), ...i.GetRoleBreachNeedItems(), ...r], a || t.push(...i.GetWeaponUpgradeNeedItems(), ...i.GetWeaponBreachNeedItems()), o = RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(t, !0, !0, !0).map(e => ({
            GroupItem: e,
            JumpCallback: this.Y7p
        })), this.SGp?.RefreshByData(o), o = this.Z7p(t), t = e.GetRoleLevel() >= i.GetRoleTargetLevel(), r = 0 === r.length, i = e.GetWeaponLevel() >= i.GetWeaponTargetLevel(), t = t && r && !a && i, r = this.GetText(12), t ? LguiUtil_1.LguiUtil.SetLocalTextNew(r, "RoleProject_ChoseRole_FinishTips") : o ? LguiUtil_1.LguiUtil.SetLocalTextNew(r, "RoleProject_ChoseRole_ItemTips02") : LguiUtil_1.LguiUtil.SetLocalTextNew(r, "RoleProject_GuideBookTitle00"), this.GetSprite(2).SetUIActive(o), this.GetItem(4).SetUIActive(a), a && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), "RoleProject_GuideBookTips01"), RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(l) ? this.GetItem(15).SetUIActive(!1) : (this.GetItem(15).SetUIActive(!0), this.LGp = e.GetRecommendFetterGroupId(), this.UGp()))
    }
    Z7p(e) {
        var o = new Map;
        for (const l of e) {
            if (RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(l.ItemId)) return !1;
            o.set(l.ItemId, (o.get(l.ItemId) ?? 0) + l.Count)
        }
        var i, t, r = ModelManager_1.ModelManager.InventoryModel;
        for ([i, t] of o)
            if (r.GetItemCountByConfigId(i) < t) return !1;
        return !0
    }
    X7p(e) {
        var o, e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(e);
        return !(e instanceof WeaponInstance_1.WeaponInstance) || (o = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig().WeaponQualityThreshold, e.GetItemConfig().QualityId < o)
    }
    UGp() {
        var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId,
            e = ModelManager_1.ModelManager.RoleDevelopModel.GetRoleDevelopData(e);
        e && (e = e.GetDevelopRoleData().GetRecommendPhantomSuits(this.LGp), this.wGp?.RefreshByData(e))
    }
}
exports.RoleDevelopOverviewPanel = RoleDevelopOverviewPanel;
//# sourceMappingURL=RoleDevelopOverviewPanel.js.map