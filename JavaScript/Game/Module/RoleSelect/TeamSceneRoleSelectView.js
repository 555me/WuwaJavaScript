"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RolePropertyDetailItem = exports.TeamSceneRoleSelectView = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
UiViewBase_1 = require("../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../Ui/UiManager");
FilterSortEntrance_1 = require("../Common/FilterSort/FilterSortEntrance");
MiniElementItem_1 = require("../Common/MiniElementItem");
FormationDefine_1 = require("../Formation/FormationDefine");
RoleController_1 = require("../RoleUi/RoleController");
RoleDefine_1 = require("../RoleUi/RoleDefine");
RoleUtils_1 = require("../RoleUi/RoleUtils");
RoleTrialLabelItem_1 = require("../RoleUi/View/RoleTrialLabelItem");
ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController");
GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract");
SimpleGenericLayout_1 = require("../Util/Layout/SimpleGenericLayout");
LguiUtil_1 = require("../Util/LguiUtil");
GenericScrollViewNew_1 = require("../Util/ScrollView/GenericScrollViewNew");
LoopScrollView_1 = require("../Util/ScrollView/LoopScrollView");
TeamRoleGrid_1 = require("./TeamRoleGrid");
TeamRoleSelectSkillBranchItem_1 = require("./TeamRoleSelectSkillBranchItem");
class TeamSceneRoleSelectView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.lqe = void 0;
        this.adi = void 0;
        this.Flo = void 0;
        this.Vlo = void 0;
        this.N5t = void 0;
        this.UOf = void 0;
        this.yLy = void 0;
        this.TLy = void 0;
        this.RLy = void 0;
        this.CurSelectRole = void 0;
        this.wLy = !1;
        this.LLy = !1;
        this.RWy = !1;
        this.wWy = !1;
        this.I5t = () =>
        {
            this.Pe?.BackCallBack?.(), UiManager_1.UiManager.CloseView(this.Info.Name)
        };
        this.cHe = () =>
        {
            let i = void 0;
            return (i = void 0 !== this.Pe?.OverrideGridProxyCreate ? this.Pe.OverrideGridProxyCreate() : new TeamRoleGrid_1.TeamRoleGrid).IsHighlightIndex = this.IsHighlightIndex;
            i.IsShowGray = this.IsShowGray, i.BindOnExtendToggleStateChanged(this.ToggleFunction), i.BindOnCanExecuteChange(this.CanExecuteChangeFunction), i
        };
        this.IsHighlightIndex = i => i === this.Pe?.Position;
        this.IsShowGray = i => !this.Pe?.CanUseSpecialTrialRole || !RoleUtils_1.RoleUtils.IsSpecialTrialRole(i);
        this.CanExecuteChangeFunction = (i, t, e) =>
        {
            var s = i.GetDataId();
            if (!this.Pe?.CanUseSpecialTrialRole && RoleUtils_1.RoleUtils.IsSpecialTrialRole(s) && !(this.Pe?.FormationRoleList ?? []).includes(s)) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("PrefabTextItem_1024721374_Text"), !1;
            return 1 !== e || this.CurSelectRole !== i
        };
        this.ToggleFunction = i =>
        {
            var t;
            1 === i.State && ((t = this.CurSelectRole?.GetDataId()) && ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.delete(t); this.CurSelectRole = i.Data; this.zlo(); this.Pe?.OnRoleSelect?.(this.CurSelectRole.GetDataId()))
        };
        this.bLy = () => new RolePropertyDetailItem;
        this.tBC = i =>
        {
            var t = this.CurSelectRole?.GetDataId();
            void 0 !== t && (i = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(t, i), ModelManager_1.ModelManager.RoleModel.IsInGamePlayRoleEdit ? RoleController_1.RoleController.ModifyRoleSkillBranchInCurrentGamePlay(t, i) : RoleController_1.RoleController.RequestRoleSkillBranchModify(t, i))
        };
        this.f9f = t =>
        {
            var i = this.Vlo?.findIndex(i => i.GetDataId() === t) ?? -1;
            i < 0 || (this.Flo?.RefreshGridProxy(i); this.CurSelectRole?.GetDataId() === t && this.ILy(t))
        };
        this.Hlo = (i, t, e) =>
        {
            this.Vlo = i;
            var i = 0 < this.Vlo.length;
            this.GetLoopScrollViewComponent(1).RootUIComp.SetUIActive(i), i && ((i = this.CurSelectRole?.GetDataId()) && ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.delete(i); this.Flo.DeselectCurrentGridProxy(); this.Flo.RefreshByData(this.Vlo); this.CurSelectRole) ? ((1 !== e || t) && this.Vlo.some(i => i.GetDataId() === this.CurSelectRole?.GetDataId()) || (this.CurSelectRole = this.Vlo[0]); this.zlo(!0)) : this.PLy(!1)
        };
        this.UOe = () =>
        {
            var i;
            t = this.CurSelectRole?.GetDataId();
            void 0 !== t && (this.Pe?.DetailCallback ? this.Pe.DetailCallback(t) : (i = t >= RoleDefine_1.ROBOT_DATA_MIN_ID ? [t] : []; this.RWy = !0, RoleController_1.RoleController.OpenRoleMainView(0, t, i, void 0; i =>
            {
                i || (this.RWy = !1)
            }), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd; this.Ylo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.DLy), ModelManager_1.ModelManager.RoleModel.StartRecordRoleSkillBranchChangeRequest()))
        };
        this.p5t = () =>
        {
            var i = this.CurSelectRole?.GetDataId();
            t = this.Pe?.CanConfirmFunc;
            t && !t(i) || (this.Pe?.ConfirmCallBack?.(i), UiManager_1.UiManager.CloseView(this.Info.Name))
        };
        this.JnS = i =>
        {
            this.GetItem(9)?.SetUIActive(1 === i)
        };
        this.$Qy = () =>
        {
            this.ZnS()
        };
        this.Ylo = () =>
        {
            this.wLy = !0
        };
        this.DLy = i =>
        {
            if ("RoleRootView" === i)
            {
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd; this.Ylo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.DLy);
                this.wWy = !0;
                for (const t of ModelManager_1.ModelManager.RoleModel.StopRecordRoleSkillBranchChangeRequest()) this.f9f(t)
            }
        };
        this.GT1 = () =>
        {
            var i = ModelManager_1.ModelManager.RoleSelectModel;
            let t = !1;
            for (const r of this.Vlo)
            {
                var e;
                s = this.CurSelectRole === r;
                h = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(r.GetDataId());
                h && h !== r && (t = !0, -1 < (e = this.Pe.RoleList.findIndex(i => i === r)) && (this.Pe.RoleList[e] = h), 0 < (e = i.GetRoleIndex(r.GetDataId())) && i.RoleIndexMap.set(e, h), s) && (this.CurSelectRole = h)
            }
            t && (this.Vlo = this.Pe.RoleList; this.Vlo.sort((i, t) => t.GetRoleConfig().Priority - i.GetRoleConfig().Priority); this.adi?.UpdateData(this.Pe.UseWay; this.Vlo))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIExtendToggle], [7, UE.UIHorizontalLayout], [8, UE.UISprite], [9, UE.UIItem], [10, UE.UIScrollViewWithScrollbarComponent], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIArtText], [15, UE.UIText], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIText], [20, UE.UIButtonComponent]];
        this.BtnBindInfo = [[4;
this.UOe], [5;
this.p5t], [6;
this.JnS], [20;
this.$Qy]]
    }
    async OnBeforeStartAsync()
    {
        this.Pe = this.OpenParam;
        var i = [this.ULy();
this.zDn()];
        this.UOf = new RoleTrialLabelItem_1.RoleTrialLabelItem, i.push(this.UOf.CreateThenShowByActorAsync(this.GetItem(12).GetOwner()));
        this.yLy = new TeamRoleSelectSkillBranchItem_1.TeamRoleSelectSkillBranchItem;
        this.yLy.SwitchBranchHandler = this.tBC, i.push(this.yLy.CreateThenShowByActorAsync(this.GetItem(16).GetOwner())), await Promise.all(i);
        this.ZnS();
        this.UOf?.SetUiActive(!1);
        this.yLy?.SetUiActive(!1);
        this.yLy?.SetToggleInteractive(!1)
    }
    OnStart()
    {
        this.Vlo = this.Pe?.RoleList;
        this.CurSelectRole = this.Vlo.find(i => i.GetDataId() === this.Pe?.CurrentRoleId);
        this.Flo = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.cHe);
        this.TLy = new SimpleGenericLayout_1.SimpleGenericLayout(this.GetHorizontalLayout(7));
        this.RLy = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(10); this.bLy; this.GetItem(11).GetOwner());
        this.xLy();
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(3); this.Hlo);
        this.Vlo.sort((i, t) => t.GetRoleConfig().Priority - i.GetRoleConfig().Priority);
        this.adi?.UpdateData(this.Pe.UseWay; this.Vlo)
    }
    OnBeforeShow()
    {
        this.LLy = !1;
        this.Pe?.OnModelLoadingAnchorChanged?.(this.GetItem(17));
        this.wWy && (this.wWy = !1; this.Pe?.OnDetailClose?.());
        this.wLy && (this.GT1(); this.wLy = !1), ModelManager_1.ModelManager.WeaponModel.SetCurSelectViewName(1)
    }
    OnAfterShow()
    {
        this.LLy = !0;
        this.BLy()
    }
    OnBeforeHide()
    {
        this.LLy = !1;
        this.Pe?.OnModelLoadingAnchorChanged?.(void 0);
        this.RWy && (this.RWy = !1; this.Pe?.OnDetailOpen?.())
    }
    ZnS()
    {
        this.GetItem(9)?.SetUIActive(!1);
        this.GetExtendToggle(6)?.SetToggleState(0, !1)
    }
    BLy()
    {
        var i = this.CurSelectRole?.GetDataId();
        void 0 !== i && this.kLy(i)
    }
    kLy(i)
    {
        this.LLy && this.GetActive() && this.Pe?.OnRoleSelect?.(i)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.f9f), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.f9f)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.f9f), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.f9f)
    }
    OnBeforeDestroy()
    {
        this.Pe?.OnModelLoadingAnchorChanged?.(void 0);
        this.Pe?.OnHideFinishCallBack?.();
        this.adi?.Destroy();
        this.adi = void 0;
        this.N5t?.Destroy();
        this.N5t = void 0;
        this.UOf = void 0;
        this.yLy = void 0;
        this.TLy = void 0;
        this.RLy = void 0;
        this.Flo?.ClearGridProxies();
        this.Flo = void 0;
        this.Vlo?.splice(0; this.Vlo.length);
        this.Vlo = void 0;
        this.CurSelectRole = void 0;
        this.Pe = void 0
    }
    async zDn()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetCloseCallBack(this.I5t)
    }
    zlo(i = !1)
    {
        var t = this.Vlo.indexOf(this.CurSelectRole);
        t = (this.Flo.SelectGridProxy(t); this.CurSelectRole.GetDataId());
        ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(t);
        this.ZnS();
        this.e1o(t);
        this.U5t(), i && this.kLy(t)
    }
    GetGuideUiItemAndUiItemForShowEx(i)
    {
        i = Number(i[0]);
        if (0 !== i)
        {
            i = this.r1o(i);
            if (i) return [i, i]
        }
    }
    r1o(t)
    {
        let e = 0;
        s = void 0;
        return this.Vlo?.forEach(i => i.GetRoleId() === t && (e = this.Vlo.indexOf(i); s = this.Flo?.GetGrid(e), !0)), TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            this.Flo.ScrollToGridIndex(e, !1)
        }), s
    }
    U5t()
    {
        var i;
        this.CurSelectRole ? (this.PLy(!0); i = this.CurSelectRole.GetRoleConfig(); this.Hxt(i.ElementId); this.Nkm(); this.GetArtText(14)?.SetText(this.CurSelectRole.GetLevelData().GetLevel().toString()); this.GetText(15)?.SetText(this.CurSelectRole.GetName()); i = this.CurSelectRole.GetDataId(); this.GLy(i); this.ILy(i)) : this.PLy(!1)
    }
    PLy(i)
    {
        this.GetItem(17)?.SetUIActive(!i);
        this.GetItem(18)?.SetUIActive(i);
        this.GetItem(13)?.SetUIActive(i);
        this.TLy?.SetActive(i);
        this.GetArtText(14)?.SetUIActive(i);
        this.GetText(15)?.SetUIActive(i), i || (this.Pe?.OnRoleSelect?.(0); this.ZnS(); this.TLy?.RebuildLayout(0); this.UOf?.SetUiActive(!1); this.yLy?.SetUiActive(!1))
    }
    e1o(i)
    {
        var i = this.Pe?.GetConfirmButtonTextCallBack?.(i);
        i && (i = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(i); this.GetText(19).ShowTextNew(i))
    }
    Hxt(i)
    {
        var t = this.GetItem(13);
        t && (this.N5t || (this.N5t = new MiniElementItem_1.MiniElementItem(i, t; t.GetOwner())); this.N5t.RefreshMiniElement(i))
    }
    Nkm()
    {
        if (this.CurSelectRole && this.TLy)
        {
            var t = ModelManager_1.ModelManager.RoleModel.GetRoleTagByRoleInfo(this.CurSelectRole.GetRoleConfig());
            e = (this.TLy.RebuildLayout(t.length); this.RLy?.RefreshByData(t); this.TLy.GetItemList());
            for (let i = 0; i < t.length; i++)
            {
                var s = e?.[i];
                const r = s?.GetOwner()?.GetComponentByClass(UE.UISprite.StaticClass());
                var h = ConfigManager_1.ConfigManager.RoleConfig.GetRoleTagConfig(t[i]);
                s && r && void 0 !== h ? (r.SetUIActive(!1); this.SetSpriteByPath(h.TagIcon, r, !1, void 0; i =>
                {
                    i && (r.GetOwner()?.GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass()))?.SetAllStateSprite(r.GetSprite());
                    r.SetUIActive(i)
                })) : s?.SetUIActive(!1)
            }
        }
    }
    ILy(t)
    {
        var i, e;
        this.yLy && (i = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(t); this.yLy.SetUiActive(e = -1 < i), e) && (this.yLy.SetActiveBranchIndex(i); this.yLy.SetToggleInteractive(!0); this.yLy.RefreshIcon(i => ConfigManager_1.ConfigManager.FormationConfig.GetSkillBranchIcon(t, i)))
    }
    GLy(i)
    {
        this.UOf && (RoleUtils_1.RoleUtils.IsTrialRole(i) && 0 !== RoleUtils_1.RoleUtils.GetTrialRoleType(i) ? (this.UOf.SetUiActive(!0); this.UOf.Refresh(i)) : this.UOf.SetUiActive(!1))
    }
    async ULy()
    {
        var i = this.Pe.RoleList.filter(i => i.GetDataId() > RoleDefine_1.ROBOT_DATA_MIN_ID).map(i => i.GetDataId());
        0 < i.length && await RoleController_1.RoleController.RobotRolePropRequest(i)
    }
    xLy()
    {
        ModelManager_1.ModelManager.RoleSelectModel.ClearData();
        const e = this.Pe?.FormationRoleList;
        if (e)
        {
            var i = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
            s = Math.min(FormationDefine_1.FORMATION_MAX_SLOT_COUNT, e.length);
            for (let t = 1; t <= s; t++)
            {
                var h = this.Vlo.find(i => i.GetDataId() === e[t - 1]);
                h && i.set(t, h)
            }
        }
    }
}
exports.TeamSceneRoleSelectView = TeamSceneRoleSelectView;
class RolePropertyDetailItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText]]
    }
    Refresh(i, t, e)
    {
        i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleTagConfig(i);
        if (void 0 !== i)
        {
            const s = this.GetSprite(0);
            this.SetSpriteByPath(i.TagIcon, s, !1, void 0; i =>
            {
                i && (s.GetOwner()?.GetComponentByClass(UE.UISpriteTransition.StaticClass()))?.SetAllTransitionSprite(s.GetSprite())
            }), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.TagName)
        }
    }
}
exports.RolePropertyDetailItem = RolePropertyDetailItem;
//# sourceMappingURL=TeamSceneRoleSelectView.js.map
