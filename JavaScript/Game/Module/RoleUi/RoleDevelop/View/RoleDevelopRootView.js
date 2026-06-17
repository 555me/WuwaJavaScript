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
        this.oOp = void 0;
        this.nOp = void 0;
        this.tFe = void 0;
        this.sOp = void 0;
        this.aOp = !1;
        this.hOp = void 0;
        this.lOp = void 0;
        this._Op = void 0;
        this.aho = void 0;
        this.adi = void 0;
        this.m0o = [];
        this.uOp = [];
        this.cOp = new Map;
        this.dOp = new Map;
        this.mOp = new Map;
        this.MHp = !1;
        this.X10 = !1;
        this.yil = void 0;
        this.dV1 = () =>
        {

            this.CloseMe()
        };
        this.gOp = () =>
        {

            var e = new RoleDevelopHotRoleGridItem_1.RoleDevelopHotRoleGridItem;
            return e.BindOnExtendToggleStateChanged(this.fOp), e.BindOnCanExecuteChange(this.COp), e
        };
        this.pOp = () =>
        {

            var e = new RoleDevelopGridItem_1.RoleDevelopGridItem;
            return e.BindOnExtendToggleStateChanged(this.vOp), e.BindOnCanExecuteChange(this.yOp), e
        };
        this.vOp = e =>
        {

            this.e9p(e.Data)
        };
        this.yOp = (e, t, i) => !!this.aOp || e.GetId() !== this.sOp?.GetId();
        this.fOp = e =>
        {

            this.t9p(e.Data)
        };
        this.COp = (e, t, i) => !this.aOp || e.GetId() !== this.sOp?.GetId();
        this.MOp = () =>
        {

            var e = new RoleDevelopCategoryItem_1.RoleDevelopCategoryItem;
            return e.SetToggleCallback(this.EOp);
            e.SetCanExecuteCallback(this.IOp), e
        };
        this.EOp = e =>
        {

            this._Op.DeselectCurrentGridProxy();
            this._Op.SelectGridProxyByKey(e.CategoryType);
            this.lOp = e.CategoryType;
            this.OGp();
            this.cOp.get(this.lOp)?.PlaySequenceByName("Start")
        };
        this.IOp = e => e.CategoryType !== this.lOp;
        this.Z4d = () =>
        {

            var e = this.sOp.GetId();
            e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === e ? 0 : e;
            ControllerHolder_1.ControllerHolder.RoleController.RequestUpdateDevelopTarget(e, 2)
        };
        this.S9d = () =>
        {

            this.eVd();
            this.tFe.RefreshWithoutDataSync();
            this.nOp.RefreshWithoutDataSync()
        };
        this.To_ = () =>
        {

            this.X10 = !0
        };
        this.qdi = e =>
        {

            void 0 !== this.lOp && (this.cOp.get(this.lOp).OnCommonItemCountAnyChange(e); this.TKp())
        };
        this.TOp = (e, t, i) =>
        {

            var s = e;
            this.m0o = s;
            const o = new Map;
            for (let e = 0; e < s.length; e++) o.set(s[e].GetRoleId(), e);
            const r = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
            this.uOp.sort((e, t) =>
            {

                e = e.GetId();
                t = t.GetId();
                if (0 < r)
                {

                    if (e === r) return -1;
                    if (t === r) return 1
                }
                return (o.get(e) ?? Number.MAX_SAFE_INTEGER) - (o.get(t) ?? Number.MAX_SAFE_INTEGER)
            });
            this.tFe.RefreshByData(this.uOp; this.ROp, !0);
            this.GetScrollViewWithScrollbar(24).SetScrollProgress(0)
        };
        this.ROp = () =>
        {

            void 0 === this.sOp && (this.sOp = this.uOp[0]);
            var e = this.sOp.GetId();
            this.gYp(e) && (this.tFe.SelectGridProxyByKey(e); this.e9p(this.sOp))
        };
        this.LOp = () =>
        {

            var e = this.sOp.GetId();
            this.gYp(e) || (this.nOp.SelectGridProxyByKey(e, !0); this.t9p(this.sOp))
        };
        this.wOp = () =>
        {

            var e = this.sOp.GetId();
            RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(e) ? ControllerHolder_1.ControllerHolder.ChannelController.OpenGameIntroduction() : ControllerHolder_1.ControllerHolder.ChannelController.OpenGameIntroductionByRoleId(e)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIGridLayout], [2, UE.UIGridLayout], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIItem], [11, UE.UIHorizontalLayout], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIExtendToggle], [23, UE.UIButtonComponent], [24, UE.UIScrollViewWithScrollbarComponent]];
        this.BtnBindInfo = [[22;
this.Z4d], [23;
this.wOp]]
    }
    async OnBeforeStartAsync()
    {

        this.Fq(), RoleController_1.RoleController.RequestRoleDevelopVisionRecommendData(), await RoleController_1.RoleController.RequestRoleDevelopDependentData(), await this.bOp(), await this.POp(), await this.UOp();
        this.AOp(), await this.DOp();
        this.xOp();
        this.BOp()
    }
    OnStart()
    {

        this.GetButton(23).RootUIComp.SetUIActive(!0);
        this.kOp();
        this.qOp();
        this.GOp(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveRole; this.To_)
    }
    OnHandleLoadScene()
    {

        var e;
        UiSceneManager_1.UiSceneManager.HasRoleSystemRoleActor() || (e = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId(); this.yil = new RoleViewViewModel_1.RoleViewViewModel(e, !0); this.yil.HandleLoadScene())
    }
    OnHandleReleaseScene()
    {

        this.w_0()
    }
    w_0()
    {

        this.yil && this.yil.HandleReleaseScene();
        this.yil = void 0
    }
    OnBeforeDestroy()
    {

        this.w_0();
        this.FOp(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange; this.S9d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveRole; this.To_)
    }
    OnBeforeShow()
    {

        this.OOp();
        this.X10 && (this.uOp = ModelManager_1.ModelManager.RoleDevelopModel.GetNormalRoleDevelopData(); this.m0o = []; this.kOp(); this.qOp());
        this.X10 = !1;
        this.MHp && (this.SOp(); this.OGp(); this.TKp(); this.tFe.RefreshWithoutDataSync(); this.nOp.RefreshWithoutDataSync());
        this.MHp = !1
    }
    OnBeforeHide()
    {

        this.MHp = !0
    }
    Fq()
    {

        this.uOp = ModelManager_1.ModelManager.RoleDevelopModel.GetNormalRoleDevelopData();
        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData();
        const t = this.OpenParam?.RoleId;
        t && (this.sOp = this.uOp.find(e => e.GetId() === t) ?? e.find(e => e.GetId() === t))
    }
    BOp()
    {

        this.adi = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(4); this.TOp)
    }
    async bOp()
    {

        this.oOp = new PopupCaptionItem_1.PopupCaptionItem;
        this.oOp.SetCloseCallBack(this.dV1), await this.oOp.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.oOp.SetTitleByTextIdAndArgNew("RoleProject_Name")
    }
    async POp()
    {

        this.hOp = new RoleDevelopTagItem_1.RoleDevelopTagItem, await this.hOp.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())
    }
    async UOp()
    {

        this.aho = new CommonSelectItem_1.CommonElementItem, await this.aho.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())
    }
    AOp()
    {

        this._Op = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11); this.MOp)
    }
    async DOp()
    {

        var e = new RoleDevelopProjectRolePanel_1.RoleDevelopProjectRolePanel;
        t = this.GetItem(13);
        i = this.GetItem(14);
        e = (await e.CreateThenShowByResourceIdAsync("UiItem_PlanRole", t); this.cOp.set(1, e); this.dOp.set(1, t); this.mOp.set(1, i), new RoleDevelopProjectWeaponPanel_1.RoleDevelopProjectWeaponPanel);
        t = this.GetItem(17);
        i = this.GetItem(18);
        e = (await e.CreateThenShowByResourceIdAsync("UiItem_PlanWeapon", t); this.cOp.set(2, e); this.dOp.set(2, t); this.mOp.set(2, i), new RoleDevelopProjectPhantomPanel_1.RoleDevelopProjectPhantomPanel);
        t = this.GetItem(19);
        i = this.GetItem(20);
        e = (await e.CreateThenShowByResourceIdAsync("UiItem_PlanVision", t); this.cOp.set(3, e); this.dOp.set(3, t); this.mOp.set(3, i), new RoleDevelopProjectSkillPanel_1.RoleDevelopProjectSkillPanel);
        t = this.GetItem(15);
        i = this.GetItem(16);
        await e.CreateThenShowByResourceIdAsync("UiItem_PlanRoleSkill", t);
        this.cOp.set(4, e);
        this.dOp.set(4, t);
        this.mOp.set(4, i)
    }
    xOp()
    {

        var e = this.GetItem(3).GetOwner();
        this.nOp = new GenericLayout_1.GenericLayout(this.GetGridLayout(1); this.gOp, e);
        this.tFe = new GenericLayout_1.GenericLayout(this.GetGridLayout(2); this.pOp, e)
    }
    FOp()
    {

        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (e = e.Model, UiModelUtil_1.UiModelUtil.StopFade(e), UiModelUtil_1.UiModelUtil.SetDitherEffect(e, 1), UiModelUtil_1.UiModelUtil.SetVisible(e, !0))
    }
    OOp()
    {

        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (e = e.Model, UiModelUtil_1.UiModelUtil.StopFade(e), UiModelUtil_1.UiModelUtil.SetDitherEffect(e, 0), UiModelUtil_1.UiModelUtil.SetVisible(e, !1))
    }
    kOp()
    {

        var e = this.uOp;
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
        else this.tFe.RefreshByData(this.uOp; this.ROp, !0)
    }
    qOp()
    {

        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData(!0);
        e.length <= 0 ? this.nOp.SetActive(!1) : (this.nOp.SetActive(!0); this.nOp.RefreshByData(e; this.LOp, !0))
    }
    GOp()
    {

        var e = [...RoleDevelopDefine_1.roleDevelopCategoryConfig];
        void 0 === this.lOp && (this.lOp = this.OpenParam?.CategoryType ?? 1);
        this._Op.RefreshByData(e, () =>
        {

            this._Op.SelectGridProxyByKey(this.lOp, !0)
        })
    }
    SOp()
    {

        var e;
        this.sOp && (e = this.sOp.GetDevelopRoleData(); this.GetText(6).SetText(e.GetName()); this.SetTextureByPath(e.GetRoleSmallIconPath(); this.GetTexture(5)); this.aho.Refresh(e.GetElementId(), !1, 0); this.hOp.RefreshByData(this.sOp.GetHotRoleTag()); this.NOp(); this.eVd())
    }
    NOp()
    {

        var e, t;
        i = this.GetText(9);
        !this.sOp || 0 === (t = this.sOp.GetDevelopRoleData().GetKeyProperty()) ? i.SetUIActive(!1) : (e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(this.sOp.GetId()); t = ConfigManager_1.ConfigManager.RoleDevConfig.GetPropertyIndexConfigByIndex(t); i.SetUIActive(!0); e = 1 === e.PropertyValue[0] ? e.PropertyValue[1].toString() : (e.PropertyValue[1] / 100).toFixed(1) + "%"; t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) + " " + e; t = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RoleProject_TargetProperty"), t); i.SetText(t))
    }
    OGp(e = !1)
    {

        if (this.sOp && void 0 !== this.lOp)
        {

            for (var [t, i] of this.dOp) i.SetUIActive(t === this.lOp);
            for (var [s, o] of this.mOp) o.SetUIActive(s === this.lOp);
            for (const h of this.cOp.values()) h.RefreshView(this.sOp, e);
            var r = 3 === this.lOp && RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(this.sOp.GetId());
            this.GetItem(21).SetUIActive(r)
        }
    }
    eVd()
    {

        var e = this.sOp.GetId();
        t = this.GetExtendToggle(22);
        e = (t.RootUIComp.SetUIActive(!0); ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === e ? 1 : 0);
        t.SetToggleStateForce(e, !1)
    }
    TKp()
    {

        var e = this._Op.GetLayoutItemList();
        t = this.sOp.GetProjectData();
        for (const o of e)
        {

            var i = o.CategoryType;
            s = t.IsShowUpgradeHint(i);
            i = t.IsShowFinishHint(i);
            o.RefreshHint(s, i)
        }
    }
    t9p(e)
    {

        this.tFe.DeselectCurrentGridProxy();
        this.nOp.DeselectCurrentGridProxy();
        this.nOp.SelectGridProxyByKey(e.GetId());
        this.sOp = e;
        this.aOp = !0;
        this.SOp();
        this.OGp(!0);
        this.TKp();
        this.UiViewSequence.PlayOrReplaySequenceByName("Switch")
    }
    e9p(e)
    {

        this.tFe.DeselectCurrentGridProxy();
        this.nOp.DeselectCurrentGridProxy();
        this.tFe.SelectGridProxyByKey(e.GetId());
        this.sOp = e;
        this.aOp = !1;
        this.SOp();
        this.OGp(!0);
        this.TKp();
        this.UiViewSequence.PlayOrReplaySequenceByName("Switch")
    }
    gYp(e)
    {

        return !RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(e)
    }
}
exports.RoleDevelopRootView = RoleDevelopRootView;
//# sourceMappingURL=RoleDevelopRootView.js.map
