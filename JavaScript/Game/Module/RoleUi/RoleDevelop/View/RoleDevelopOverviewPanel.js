"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevelopOverviewPanel = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../Ui/UiManager");
GachaController_1 = require("../../../Gacha/GachaController");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
WeaponInstance_1 = require("../../../Weapon/WeaponInstance");
RoleController_1 = require("../../RoleController");
RoleDevelopUtil_1 = require("../RoleDevelopUtil");
RoleDevelopOverviewMaterialItem_1 = require("./RoleDevelopOverviewMaterialItem");
RoleDevelopProjectPhantomSuitItem_1 = require("./RoleDevelopProjectPhantomSuitItem");
class RoleDevelopOverviewPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.SGp = void 0;
        this.wGp = void 0;
        this.LGp = 0;
        this.nu0 = 0;
        this.Wpa = () =>
        {

            var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            e <= 0 || (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e) ? RoleController_1.RoleController.OpenRoleMainView(0, e) : 0 < (e = RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaIds(e, !0)).length && GachaController_1.GachaController.OpenGachaView(e[0]))
        };
        this.Q7p = () =>
        {

            const i = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            var e;
            i <= 0 || !ModelManager_1.ModelManager.RoleModel.IsRoleOwned(i) || this.X7p(i) && (e = {

                AgentType: 0,
                FinishCallback: (e, t) =>
                {

                    UiManager_1.UiManager.OpenView("RoleDevelopRootView",
                    {

                        RoleId: i,
                        CategoryType: 2
                    })
                }
            }, ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam(e))
        };
        this.MGp = () => new RoleDevelopOverviewMaterialItem_1.RoleDevelopOverviewMaterialItem;
        this.PGp = () => new RoleDevelopProjectPhantomSuitItem_1.RoleDevelopProjectPhantomSuitItem;
        this.Y7p = e =>
        {

            var t = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            0 < t && RoleDevelopUtil_1.RoleDevelopUtil.HandleItemJump(t, e)
        };
        this.z7p = () =>
        {

            var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            e <= 0 || (e = {

                RoleId: e,
                IsFromRoleDev: !0,
                SuccessCallBack: this.eRm,
                GetSelectedFetterGroupIdCallBack: this.bGp
            }, UiManager_1.UiManager.OpenView("VisionRecommendView", e))
        };
        this.qdi = e =>
        {

            var t = this.SGp?.GetLayoutItemList();
            t && (this.d10() !== t.length ? this.RefreshView() : this.SGp?.RefreshWithoutDataSync())
        };
        this.J7p = () =>
        {

            ControllerHolder_1.ControllerHolder.RoleController.OpenRoleDevelopSelectTargetView(1)
        };
        this.eRm = (e, t) =>
        {

            this.LGp = t;
            this.UGp(!0)
        };
        this.bGp = e => this.LGp
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UIButtonComponent], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIVerticalLayout], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UIVerticalLayout], [10, UE.UIItem], [11, UE.UIButtonComponent], [12, UE.UIText], [13, UE.UIText], [14, UE.UIText], [15, UE.UIItem], [16, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.Wpa], [5;
this.Q7p], [8;
this.z7p], [11;
this.J7p]]
    }
    async OnBeforeStartAsync()
    {

        RoleController_1.RoleController.RequestRoleDevelopVisionRecommendData(), await RoleController_1.RoleController.RequestRoleDevelopDependentData()
    }
    OnStart()
    {

        this.SGp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6); this.MGp);
        this.wGp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9); this.PGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi)
    }
    OnBeforeDestroy()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi)
    }
    RefreshView(e = !1)
    {

        var t, i, o, r, l;
        a = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
        n = 0 < a;
        this.GetItem(0).SetUIActive(!n);
        this.GetItem(1).SetUIActive(n), n && (n = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(a); o = 0 < RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaIds(a, !0).length; this.GetItem(16).SetUIActive(n || o), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), o && !n ? "RoleProject_GuideBookTitle02" : "RoleProject_GuideBookTitle01"); o = ModelManager_1.ModelManager.RoleDevelopModel.GetRoleDevelopData(a)) && (r = o.GetProjectData(); o = o.GetDevelopRoleData(); this.nu0 !== a && (this.LGp = o.GetRecommendFetterGroupId(); this.nu0 = a); n = n && this.X7p(a); i = r.GetSkillPlanNeedItems(); l = this.m10(a)) && (t = RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(l, !0, !0, !0).map(e => (
        {

            GroupItem: e,
            JumpCallback: this.Y7p
        })); this.SGp?.RefreshByData(t); t = this.Z7p(l); l = o.GetRoleLevel() >= r.GetRoleTargetLevel(); i = 0 === i.length; o = o.GetWeaponLevel() >= r.GetWeaponTargetLevel(); r = l && i && !n && o; l = this.GetText(12), r ? LguiUtil_1.LguiUtil.SetLocalTextNew(l, "RoleProject_ChoseRole_FinishTips") : t ? LguiUtil_1.LguiUtil.SetLocalTextNew(l, "RoleProject_ChoseRole_ItemTips02") : LguiUtil_1.LguiUtil.SetLocalTextNew(l, "RoleProject_GuideBookTitle00"); this.GetSprite(2).SetUIActive(t); this.GetItem(4).SetUIActive(n), n && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), "RoleProject_GuideBookTips01"), RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(a) ? this.GetItem(15).SetUIActive(!1) : (this.GetItem(15).SetUIActive(!0); this.UGp(e)))
    }
    Z7p(e)
    {

        var t = new Map;
        for (const l of e) RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(l.ItemId) || t.set(l.ItemId, (t.get(l.ItemId) ?? 0) + l.Count);
        var i, o;
        r = ModelManager_1.ModelManager.InventoryModel;
        for ([i, o] of t)
            if (r.GetItemCountByConfigId(i) < o) return !1;
        return !0
    }
    X7p(e)
    {

        var t;
        e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByRoleDataId(e);
        return !(e instanceof WeaponInstance_1.WeaponInstance) || (t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevStaticConfig().WeaponQualityThreshold; e.GetItemConfig().QualityId < t)
    }
    UGp(e)
    {

        var t = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
        t = ModelManager_1.ModelManager.RoleDevelopModel.GetRoleDevelopData(t);
        t && (!e && 0 < this.wGp.GetDisplayGridNum() ? this.wGp?.RefreshWithoutDataSync() : (e = t.GetDevelopRoleData().GetRecommendPhantomSuits(this.LGp); this.wGp?.RefreshByData(e)))
    }
    d10()
    {

        var e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
        return !(e <= 0) && (e = this.m10(e)) ? RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(e, !0, !0, !0).length : 0
    }
    m10(e)
    {

        var t;
        i = ModelManager_1.ModelManager.RoleDevelopModel.GetRoleDevelopData(e);
        if (i) return i = i.GetProjectData();
        e = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e) && this.X7p(e);
        t = [...i.GetRoleUpgradeNeedItems(), ...i.GetRoleBreachNeedItems(), ...i.GetSkillPlanNeedItems()], e || t.push(...i.GetWeaponUpgradeNeedItems(), ...i.GetWeaponBreachNeedItems()), t
    }
}
exports.RoleDevelopOverviewPanel = RoleDevelopOverviewPanel;
//# sourceMappingURL=RoleDevelopOverviewPanel.js.map
