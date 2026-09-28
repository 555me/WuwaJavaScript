"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleDevelopRootView = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
FilterSortEntrance_1 = require("../../../Common/FilterSort/FilterSortEntrance");
CommonSelectItem_1 = require("../../../Roguelike/View/CommonSelectItem");
UiSceneManager_1 = require("../../../UiComponent/UiSceneManager");
UiModelUtil_1 = require("../../../UiModel/UiModelUtil");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
RoleController_1 = require("../../RoleController");
RoleInstance_1 = require("../../View/ViewData/RoleInstance");
RoleViewViewModel_1 = require("../../View/ViewData/RoleViewViewModel");
RoleDevelopDefine_1 = require("../RoleDevelopDefine");
RoleDevelopUtil_1 = require("../RoleDevelopUtil");
RoleDevelopCategoryItem_1 = require("./RoleDevelopCategoryItem");
RoleDevelopGridItem_1 = require("./RoleDevelopGridItem");
RoleDevelopHotRoleGridItem_1 = require("./RoleDevelopHotRoleGridItem");
RoleDevelopProjectPhantomPanel_1 = require("./RoleDevelopProjectPhantomPanel");
RoleDevelopProjectRolePanel_1 = require("./RoleDevelopProjectRolePanel");
RoleDevelopProjectSkillPanel_1 = require("./RoleDevelopProjectSkillPanel");
RoleDevelopProjectWeaponPanel_1 = require("./RoleDevelopProjectWeaponPanel");
RoleDevelopTagItem_1 = require("./RoleDevelopTagItem");
class RoleDevelopRootView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.OpenParam = void 0;
        this.i5p = void 0;
        this.r5p = void 0;
        this.tFe = void 0;
        this.o5p = void 0;
        this.n5p = !1;
        this.s5p = void 0;
        this.a5p = void 0;
        this.h5p = void 0;
        this.aho = void 0;
        this.adi = void 0;
        this.m0o = [];
        this.l5p = [];
        this._5p = new Map;
        this.u5p = new Map;
        this.c5p = new Map;
        this.lt0 = !1;
        this.Ynv = !1;
        this.yil = void 0;
        this.dV1 = () =>
        {
            this.CloseMe()
        };
        this.d5p = () =>
        {
            var e = new RoleDevelopHotRoleGridItem_1.RoleDevelopHotRoleGridItem;
            return e.BindOnExtendToggleStateChanged(this.m5p), e.BindOnCanExecuteChange(this.g5p), e
        };
        this.f5p = () =>
        {
            var e = new RoleDevelopGridItem_1.RoleDevelopGridItem;
            return e.BindOnExtendToggleStateChanged(this.C5p), e.BindOnCanExecuteChange(this.p5p), e
        };
        this.C5p = e =>
        {
            this._t0(e.Data)
        };
        this.p5p = (e, t, i) => !!this.n5p || e.GetId() !== this.o5p?.GetId();
        this.m5p = e =>
        {
            this.ut0(e.Data)
        };
        this.g5p = (e, t, i) => !this.n5p || e.GetId() !== this.o5p?.GetId();
        this.y5p = () =>
        {
            var e = new RoleDevelopCategoryItem_1.RoleDevelopCategoryItem;
            return e.SetToggleCallback(this.S5p);
            e.SetCanExecuteCallback(this.M5p), e
        };
        this.S5p = e =>
        {
            this.h5p.DeselectCurrentGridProxy();
            this.h5p.SelectGridProxyByKey(e.CategoryType);
            this.a5p = e.CategoryType;
            this.qVp();
            this._5p.get(this.a5p)?.PlaySequenceByName("Start")
        };
        this.M5p = e => e.CategoryType !== this.a5p;
        this.Z4d = () =>
        {
            var e = this.o5p.GetId();
            e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === e ? 0 : e;
            t = this._5p.get(3);
            ControllerHolder_1.ControllerHolder.RoleController.RequestUpdateDevelopTarget(e, 2, t.SelectPlanId, t.SelectFirstVisionMonsterId)
        };
        this.S9d = () =>
        {
            this.eVd();
            this.tFe.RefreshWithoutDataSync();
            this.r5p.RefreshWithoutDataSync()
        };
        this.To_ = () =>
        {
            this.Ynv = !0
        };
        this.qdi = e =>
        {
            void 0 !== this.a5p && (this._5p.get(this.a5p).OnCommonItemCountAnyChange(e); this.Ro0())
        };
        this.E5p = (e, t, i) =>
        {
            var s = e;
            this.m0o = s;
            const o = new Map;
            for (let e = 0; e < s.length; e++) o.set(s[e].GetRoleId(), e);
            const h = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            this.l5p.sort((e, t) =>
            {
                e = e.GetId();
                t = t.GetId();
                if (0 < h)
                {
                    if (e === h) return -1;
                    if (t === h) return 1
                }
                return (o.get(e) ?? Number.MAX_SAFE_INTEGER) - (o.get(t) ?? Number.MAX_SAFE_INTEGER)
            });
            this.tFe.RefreshByData(this.l5p; this.I5p, !0);
            this.GetScrollViewWithScrollbar(24).SetScrollProgress(0)
        };
        this.I5p = () =>
        {
            void 0 === this.o5p && (this.o5p = this.l5p[0]);
            var e = this.o5p.GetId();
            this.Xl0(e) && (this.tFe.SelectGridProxyByKey(e); this._t0(this.o5p))
        };
        this.T5p = () =>
        {
            var e = this.o5p.GetId();
            this.Xl0(e) || (this.r5p.SelectGridProxyByKey(e, !0); this.ut0(this.o5p))
        };
        this.R5p = () =>
        {
            var e = this.o5p.GetId();
            RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(e) ? ControllerHolder_1.ControllerHolder.ChannelController.OpenGameIntroduction() : ControllerHolder_1.ControllerHolder.ChannelController.OpenGameIntroductionByRoleId(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIGridLayout], [2, UE.UIGridLayout], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIItem], [11, UE.UIHorizontalLayout], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIExtendToggle], [23, UE.UIButtonComponent], [24, UE.UIScrollViewWithScrollbarComponent]];
        this.BtnBindInfo = [[22;
this.Z4d], [23;
this.R5p]]
    }
    async OnBeforeStartAsync()
    {
        this.Fq(), RoleController_1.RoleController.RequestRoleDevelopVisionRecommendData(), await RoleController_1.RoleController.RequestRoleDevelopDependentData(), await this.L5p(), await this.w5p(), await this.b5p();
        this.P5p(), await this.U5p();
        this.A5p();
        this.D5p()
    }
    OnStart()
    {
        this.GetButton(23).RootUIComp.SetUIActive(!0);
        this.x5p();
        this.B5p();
        this.k5p(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveRole; this.To_)
    }
    OnHandleLoadScene()
    {
        var e;
        UiSceneManager_1.UiSceneManager.HasRoleSystemRoleActor() || (e = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId(); this.yil = new RoleViewViewModel_1.RoleViewViewModel(e, !0); this.yil.HandleLoadScene())
    }
    OnHandleReleaseScene()
    {
        this.rcv()
    }
    rcv()
    {
        this.yil && this.yil.HandleReleaseScene();
        this.yil = void 0
    }
    OnBeforeDestroy()
    {
        this.rcv();
        this.G5p(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveRole; this.To_)
    }
    OnBeforeShow()
    {
        this.q5p();
        this.Ynv && (this.l5p = ModelManager_1.ModelManager.RoleDevelopModel.GetNormalRoleDevelopData(); this.m0o = []; this.x5p(); this.B5p());
        this.Ynv = !1;
        this.lt0 && (this.v5p(); this.qVp(); this.Ro0(); this.tFe.RefreshWithoutDataSync(); this.r5p.RefreshWithoutDataSync());
        this.lt0 = !1
    }
    OnBeforeHide()
    {
        this.lt0 = !0
    }
    Fq()
    {
        this.l5p = ModelManager_1.ModelManager.RoleDevelopModel.GetNormalRoleDevelopData();
        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData();
        const t = this.OpenParam?.RoleId;
        t && (this.o5p = this.l5p.find(e => e.GetId() === t) ?? e.find(e => e.GetId() === t))
    }
    D5p()
    {
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(4); this.E5p)
    }
    async L5p()
    {
        this.i5p = new PopupCaptionItem_1.PopupCaptionItem;
        this.i5p.SetCloseCallBack(this.dV1), await this.i5p.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.i5p.SetTitleByTextIdAndArgNew("RoleProject_Name")
    }
    async w5p()
    {
        this.s5p = new RoleDevelopTagItem_1.RoleDevelopTagItem, await this.s5p.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())
    }
    async b5p()
    {
        this.aho = new CommonSelectItem_1.CommonElementItem, await this.aho.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())
    }
    P5p()
    {
        this.h5p = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11); this.y5p)
    }
    async U5p()
    {
        var e = new RoleDevelopProjectRolePanel_1.RoleDevelopProjectRolePanel;
        t = this.GetItem(13);
        i = this.GetItem(14);
        e = (await e.CreateThenShowByResourceIdAsync("UiItem_PlanRole", t); this._5p.set(1, e); this.u5p.set(1, t); this.c5p.set(1, i), new RoleDevelopProjectWeaponPanel_1.RoleDevelopProjectWeaponPanel);
        t = this.GetItem(17);
        i = this.GetItem(18);
        e = (await e.CreateThenShowByResourceIdAsync("UiItem_PlanWeapon", t); this._5p.set(2, e); this.u5p.set(2, t); this.c5p.set(2, i), new RoleDevelopProjectPhantomPanel_1.RoleDevelopProjectPhantomPanel);
        t = this.GetItem(19);
        i = this.GetItem(20);
        e = (await e.CreateThenShowByResourceIdAsync("UiItem_PlanVision", t); this._5p.set(3, e); this.u5p.set(3, t); this.c5p.set(3, i), new RoleDevelopProjectSkillPanel_1.RoleDevelopProjectSkillPanel);
        t = this.GetItem(15);
        i = this.GetItem(16);
        await e.CreateThenShowByResourceIdAsync("UiItem_PlanRoleSkill", t);
        this._5p.set(4, e);
        this.u5p.set(4, t);
        this.c5p.set(4, i)
    }
    A5p()
    {
        var e = this.GetItem(3).GetOwner();
        this.r5p = new GenericLayout_1.GenericLayout(this.GetGridLayout(1); this.d5p, e);
        this.tFe = new GenericLayout_1.GenericLayout(this.GetGridLayout(2); this.f5p, e)
    }
    G5p()
    {
        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (e = e.Model, UiModelUtil_1.UiModelUtil.StopFade(e), UiModelUtil_1.UiModelUtil.SetDitherEffect(e, 1), UiModelUtil_1.UiModelUtil.SetVisible(e, !0))
    }
    q5p()
    {
        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (e = e.Model, UiModelUtil_1.UiModelUtil.StopFade(e), UiModelUtil_1.UiModelUtil.SetDitherEffect(e, 0), UiModelUtil_1.UiModelUtil.SetVisible(e, !1))
    }
    x5p()
    {
        var e = this.l5p;
        if (this.m0o.length <= 0)
        {
            for (const i of e)
            {
                var t = i.GetId();
                let e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t);
                e = e || new RoleInstance_1.RoleInstance(t);
                this.m0o.push(e)
            }
            this.adi.UpdateData(47; this.m0o)
        }
        else this.tFe.RefreshByData(this.l5p; this.I5p, !0)
    }
    B5p()
    {
        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData(!0);
        e.length <= 0 ? this.r5p.SetActive(!1) : (this.r5p.SetActive(!0); this.r5p.RefreshByData(e; this.T5p, !0))
    }
    k5p()
    {
        var e = [...RoleDevelopDefine_1.roleDevelopCategoryConfig];
        void 0 === this.a5p && (this.a5p = this.OpenParam?.CategoryType ?? 1);
        this.h5p.RefreshByData(e, () =>
        {
            this.h5p.SelectGridProxyByKey(this.a5p, !0)
        })
    }
    v5p()
    {
        var e;
        this.o5p && (e = this.o5p.GetDevelopRoleData(); this.GetText(6).SetText(e.GetName()); this.SetTextureByPath(e.GetRoleSmallIconPath(); this.GetTexture(5)); this.aho.Refresh(e.GetElementId(), !1, 0); this.s5p.RefreshByData(this.o5p.GetHotRoleTag()); this.O5p(); this.eVd())
    }
    O5p()
    {
        var e, t;
        i = this.GetText(9);
        !this.o5p || RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(this.o5p.GetId()) || 0 === (t = this.o5p.GetDevelopRoleData().GetKeyProperty()) ? i.SetUIActive(!1) : (e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(this.o5p.GetId()); t = ConfigManager_1.ConfigManager.RoleDevConfig.GetPropertyIndexConfigByIndex(t); i.SetUIActive(!0); e = 1 === e.PropertyValue[0] ? e.PropertyValue[1].toString() : (e.PropertyValue[1] / 100).toFixed(1) + "%"; t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) + " " + e; t = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RoleProject_TargetProperty"), t); i.SetText(t))
    }
    qVp(e = !1)
    {
        if (this.o5p && void 0 !== this.a5p)
        {
            for (var [t, i] of this.u5p) i.SetUIActive(t === this.a5p);
            for (var [s, o] of this.c5p) o.SetUIActive(s === this.a5p);
            for (const r of this._5p.values()) r.RefreshView(this.o5p, e);
            var h = 3 === this.a5p && RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(this.o5p.GetId());
            this.GetItem(21).SetUIActive(h)
        }
    }
    eVd()
    {
        var e = this.o5p.GetId();
        t = this.GetExtendToggle(22);
        e = (t.RootUIComp.SetUIActive(!0); ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === e ? 1 : 0);
        t.SetToggleStateForce(e, !1)
    }
    Ro0()
    {
        var e = this.h5p.GetLayoutItemList();
        t = this.o5p.GetProjectData();
        for (const o of e)
        {
            var i = o.CategoryType;
            s = t.IsShowUpgradeHint(i);
            i = t.IsShowFinishHint(i);
            o.RefreshHint(s, i)
        }
    }
    ut0(e)
    {
        this.tFe.DeselectCurrentGridProxy();
        this.r5p.DeselectCurrentGridProxy();
        this.r5p.SelectGridProxyByKey(e.GetId());
        this.o5p = e;
        this.n5p = !0;
        this.v5p();
        this.qVp(!0);
        this.Ro0();
        this.UiViewSequence.PlayOrReplaySequenceByName("Switch")
    }
    _t0(e)
    {
        this.tFe.DeselectCurrentGridProxy();
        this.r5p.DeselectCurrentGridProxy();
        this.tFe.SelectGridProxyByKey(e.GetId());
        this.o5p = e;
        this.n5p = !1;
        this.v5p();
        this.qVp(!0);
        this.Ro0();
        this.UiViewSequence.PlayOrReplaySequenceByName("Switch")
    }
    Xl0(e)
    {
        return !RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(e)
    }
}
exports.RoleDevelopRootView = RoleDevelopRootView;
//# sourceMappingURL=RoleDevelopRootView.js.map
