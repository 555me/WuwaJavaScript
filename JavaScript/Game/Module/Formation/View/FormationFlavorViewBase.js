"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationFlavorViewBase = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiLayer_1 = require("../../../Ui/UiLayer");
UiManager_1 = require("../../../Ui/UiManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LogReportController_1 = require("../../LogReport/LogReportController");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
QuickRoleSelectView_1 = require("../../RoleSelect/QuickRoleSelectView");
TeamRoleSelectView_1 = require("../../RoleSelect/TeamRoleSelectView");
RoleUtils_1 = require("../../RoleUi/RoleUtils");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
LguiUtil_1 = require("../../Util/LguiUtil");
FormationNetHandler_1 = require("../Controller/FormationNetHandler");
FormationValidators_1 = require("../Controller/FormationValidators");
FormationDefine_1 = require("../FormationDefine");
FormationDataProvider_1 = require("../Model/FormationDataProvider");
FormationViewBase_1 = require("./FormationViewBase");
class FormationFlavorViewBase extends FormationViewBase_1.FormationViewBase
{
    constructor()
    {
        super(...arguments);
        this.Provider = new FormationDataProvider_1.FormationDataProvider;
        this.Validator = new FormationValidators_1.FormationContextValidator;
        this.GoBattleFormationId = -1;
        this.IsResetToBattle = !0;
        this.DelayLoadingTimer = void 0;
        this.AutoCloseTimer = void 0;
        this.yxy = void 0;
        this.fBy = !1;
        this.CBy = !1;
        this.TmS = !1;
        this.K0S = void 0;
        this.Q0S = void 0;
        this.X0S = !0;
        this.lVM = Date.now();
        this._VM = void 0;
        this.uVM = Promise.resolve(0);
        this.cVM = void 0;
        this.OnRefreshRoleView = i =>
        {
            this.IsDestroyOrDestroying || (this.RefreshConfirmButton(); this.RefreshAllRoleView(this.EditFormationId, i))
        };
        this.OnClickConfirm = () =>
        {
            this.WaitingClose || this.IsAllowClose() && (this.RequestOnConfirm(); this.ShowLoading())
        };
        this.OnClickClose = () =>
        {
            this.WaitingClose || this.EditFormationId === ModelManager_1.ModelManager.FormationModel.CurrentFormationId && !this.IsAllowClose() || (this.RequestOnClose(); this.ShowLoading())
        };
        this.OnClickQuickSelect = () =>
        {
            var i = ModelManager_1.ModelManager.FormationModel;
            if (!(this.WaitingClose || i.IsViewSwitching() || UiManager_1.UiManager.IsViewOpen("QuickRoleSelectView")))
            {
                var t = [];
                for (const e of i.GetEditingRoleIdList(this.EditFormationId)) t.push(e);
                i = ModelManager_1.ModelManager.RoleModel.GetRoleDataList(this.CanShowSpecialTrialRole);
                i = new QuickRoleSelectView_1.QuickRoleSelectViewData(5, t, i);
                i.CanConfirm = this.OnQuickSelectCanConfirm;
                i.OnConfirm = this.OnQuickSelectConfirm;
                i.OnBack = this.OnSelectBack;
                i.OnHideFinish = this.WSS;
                i.CanSelectRole = this.OnQuickSelectCanSelect;
                i.CanUseSpecialTrialRole = this.CanUseSpecialTrailRole, UiManager_1.UiManager.OpenView("QuickRoleSelectView", i, (i, t) =>
                {
                    i && this.AddChildViewById(t)
                });
                this.SetCloseButtonVisible(!1)
            }
        };
        this.WSS = () =>
        {
            var i = UiManager_1.UiManager.GetViewByName("RoleRootView");
            !i || i.WaitToDestroy || i.IsDestroyOrDestroying ? (this.OnQuickSelectHideFinishCallBack(); this.UiViewSequence && this.PlayOrReplaySequence(this.UiViewSequence.StartSequenceName)) : this.SetCloseButtonVisible(!0)
        };
        this.OnClickPresetForm = () =>
        {
            var i;
            this.WaitingClose || UiManager_1.UiManager.IsViewOpen("FormationEditView") || (this.RmS(!0); i = {
                InitialFormationId: this.EditFormationId,
                SwitchFormationCallback: this.diS,
                RenameFormationCallback: this.LmS,
                CloseCallback: this.wmS,
                ConfirmCallback: this.cBM,
                QuickSelectConfirmCallback: this.dVM
            }, UiManager_1.UiManager.OpenView("FormationEditView", i, (i, t) =>
            {
                this.IsDestroyOrDestroying || (i ? this.AddChildViewById(t) : this.RmS(!1))
            }))
        };
        this.wmS = () =>
        {
            this.IsDestroyOrDestroying || this.RmS(!1)
        };
        this.cBM = () =>
        {
            this.IsDestroyOrDestroying || this.OnClickConfirm()
        };
        this.LmS = i =>
        {
            this.EditFormationId === i && this.TabComponent?.RefreshTitleByIndex(i - 1)
        };
        this.OnClickEditFormName = () =>
        {
            if (!this.WaitingClose)
            {
                const i = this.EditFormationId;
                ControllerHolder_1.ControllerHolder.FormationController.OpenRenameFormationInputView(i, () =>
                {
                    this.EditFormationId === i && this.TabComponent?.RefreshTitleByIndex(i - 1)
                })
            }
        };
        this.diS = i =>
        {
            if (this.WaitingClose) return this.cVM = void 0, !1;
            this.SoS();
            var t = i - 1;
            if (this.TabComponent.GetSelectedIndex() === t) this.RefreshAllRoleView(i);
            this.RefreshConfirmButton();
            else
            {
                if (this.TabComponent.SelectToggleByIndex(t); this.TabComponent.GetSelectedIndex() !== t) return this.cVM = void 0, !1;
                this.TabComponent.ScrollToToggleByIndex(t)
            }
            return this.bmS(), !0
        };
        this.RoleSelectViewName = "TeamRoleSelectView";
        this.OnAddRoleButtonClicked = i =>
        {
            this.WaitingClose || (ModelManager_1.ModelManager.FormationModel.IsMyPosition(i) ? (i = this.ECS(i); this.EditPosition = i, UiManager_1.UiManager.IsViewShow(this.RoleSelectViewName) || (UiManager_1.UiManager.OpenView(this.RoleSelectViewName; this.GetRoleSelectViewData()); this.OnEnterRoleSelectScene(i)); this.SetCloseButtonVisible(!1)) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("IsNotMyRole"))
        };
        this.OnEnsureFormation = i =>
        {
            this.SetCloseButtonVisible(!0);
            this.OnExitRoleSelectScene();
            var t;
            e = ModelManager_1.ModelManager.FormationModel;
            s = e.GetEditingRolePosition(this.EditFormationId, i);
            o = this.EditPosition;
            r = `[${this.constructor.name}]`;
            e.IsInEditingFormation(this.EditFormationId, i) ? e.GetEditingRoleId(this.EditFormationId, o) ? s === o ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, r + " 编队角色位置相同,换下", ["position", o]); e.SetEditingRoleId(this.EditFormationId, o)) : (t = e.GetEditingRoleId(this.EditFormationId, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, r + " 编队角色更换"); e.SetEditingRoleId(this.EditFormationId, o, i); e.SetEditingRoleId(this.EditFormationId, s, t)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, r + " 编队角色换下", ["position", s]); e.SetEditingRoleId(this.EditFormationId, s)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, r + " 编队角色加入", ["position", o], ["roleId", i]); e.SetEditingRoleId(this.EditFormationId; this.EditPosition, i); this.PlayJoinTeamAudio(i))
        };
        this.OnQuickSelectConfirm = t =>
        {
            this.SetCloseButtonVisible(!0);
            var e = ModelManager_1.ModelManager.FormationModel;
            for (let i = 0; i < FormationDefine_1.FORMATION_MAX_SLOT_COUNT; i++)
            {
                var s = i < t.length ? t[i] : 0;
                o = i + 1;
                e.SetEditingRoleId(this.EditFormationId, o, s, !1)
            }
            this.dVM(this.EditFormationId)
        };
        this.Sxy = i =>
        {
            this.WaitingClose || ModelManager_1.ModelManager.FormationModel.IsViewSwitching() || 2 === i ? this.Mxy() : (i = 0 === i) !== this.Exy() && this.Ixy(i)
        };
        this.dVM = i =>
        {
            this.cVM = this.mVM(3, i)
        }
    }
    async OnBeforeStartAsync()
    {
        this.InitCommonStartContext();
        this.IsResetToBattle = this.OpenParam ?? !0;
        var i;
        t = ModelManager_1.ModelManager.FormationModel;
        e = t.TakeViewSwitchCache();
        s = e?.EditFormationId ?? t.CurrentFormationId;
        void 0 === s ? Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 110, `[${this.constructor.name}] 打开界面时当前编队为空`) : (this.EditFormationId = s; this.GoBattleFormationId = e?.GoBattleFormationId ?? s; i = ControllerHolder_1.ControllerHolder.FormationController.TakeFormationViewOpenStartTimeMs(); this.lVM = e?.SwitchStartTimeMs ?? i ?? this.lVM, e ? t.RestoreEditingFormationSnapshot(e.EditingSnapshot) : t.InitEditingFormationMap(); this._VM = this.mVM(e ? this.Exy() ? 1 : 0 : 2, s), await this.CreateAllFormationButtons(), await this.CreateAllSlotsAsync(); this.s8y(); this.RefreshConfirmButton(); this.FinalizeStartViewVisibility())
    }
    async OnHandlePostLoadSceneAsync(i)
    {
        await super.OnHandlePostLoadSceneAsync(i);
        this.Exy() && !this.fBy && (this.fBy = !0; this.CBy = !0; this.uVM = this.RefreshAllRoleViewAsync(this.EditFormationId).catch(() =>
        {}))
    }
    OnBeforeShow()
    {
        this.Presenter.ActivateDragData();
        var i;
        t = !ModelManager_1.ModelManager.GameModeModel.IsMulti;
        t && (i = this.EditFormationId - 1; this.TabComponent.SelectToggleByIndex(i); this.TabComponent.ScrollToToggleByIndex(i); this.TabComponent.RefreshTitleByIndex(i); this.SoS()), (this.GetButton(this.FormationActionKeys.PresetForm)?.RootUIComp.GetAttachParent())?.SetUIActive(t);
        this.GetButton(this.FormationActionKeys.EditFormName)?.RootUIComp.SetUIActive(t);
        this.CBy ? this.CBy = !1 : this.RefreshAllRoleView(this.EditFormationId);
        this.Mxy()
    }
    OnStart()
    {
        ModelManager_1.ModelManager.RoleModel.StartGamePlayRoleEdit("Normal");
        var i = this.GetItem(this.Keys.Tab);
        this.K0S = new LevelSequencePlayer_1.LevelSequencePlayer(i);
        this.Q0S = new LevelSequencePlayer_1.LevelSequencePlayer(i)
    }
    OnAfterShow()
    {
        ModelManager_1.ModelManager.FormationModel.SetViewSwitching(!1);
        this.skS()
    }
    OnBeforeDestroy()
    {
        this.yxy?.OnStateChange.Remove(this.Sxy);
        this.yxy = void 0, super.OnBeforeDestroy();
        this.DelayLoadingTimer && (TimerSystem_1.GameplayTimerSystem.Has(this.DelayLoadingTimer) && TimerSystem_1.GameplayTimerSystem.Remove(this.DelayLoadingTimer); this.DelayLoadingTimer = void 0);
        this.AutoCloseTimer && (TimerSystem_1.GameplayTimerSystem.Has(this.AutoCloseTimer) && TimerSystem_1.GameplayTimerSystem.Remove(this.AutoCloseTimer); this.AutoCloseTimer = void 0);
        this.K0S?.Clear();
        this.K0S = void 0;
        this.Q0S?.Clear();
        this.Q0S = void 0
    }
    RefreshAllRoleView(t, e)
    {
        var i = this.cVM;
        if (this.cVM = void 0, i?.i_formation_id === t) this.gVM(i; this.RefreshAllRoleViewAsync(t, e));
        else if (ModelManager_1.ModelManager.FormationModel.GetEditingRoleIdList(t).length <= 0) this.Presenter.ResetAll();
        else
            for (let i = 1; i <= FormationDefine_1.FORMATION_MAX_SLOT_COUNT; i++) e && !e.includes(i) || this.RefreshRoleView(t, i)
    }
    async RefreshAllRoleViewAsync(i, t)
    {
        return this.RefreshAllRoleView(i, t), Promise.resolve(0)
    }
    RefreshRoleView(i, t)
    {
        i = this.Provider.BuildSlotDisplayData(i, t);
        i.ConfigId <= 0 ? this.Presenter.Reset(t) : this.Presenter.Refresh(t, i)
    }
    RefreshConfirmButton()
    {
        if (!ModelManager_1.ModelManager.GameModeModel.IsMulti)
        {
            var t = ModelManager_1.ModelManager.FormationModel;
            e = this.EditFormationId !== t.CurrentFormationId;
            let i = e;
            i && !this.CanUseSpecialTrailRole && (t = t.GetEditingRoleIdList(this.EditFormationId).some(i => RoleUtils_1.RoleUtils.IsSpecialTrialRole(i)); i = !t);
            this.GetButton(this.Keys.Confirm).SetSelfInteractive(i);
            t = e ? "EditBattleTeamFight" : "EditBattleTeamFighting";
            LguiUtil_1.LguiUtil.SetLocalText(this.GetText(this.Keys.ConfirmText), t)
        }
    }
    RmS(i)
    {
        this.TmS = i;
        this.bmS()
    }
    bmS()
    {
        var i = !this.TmS;
        i = (this.SetTabVisible(i), i && !ModelManager_1.ModelManager.GameModeModel.IsMulti);
        this.GetButton(this.Keys.Confirm)?.RootUIComp.SetUIActive(i);
        this.GetButton(this.Keys.QuickSelect)?.RootUIComp.SetUIActive(i);
        this.OnFormationEditViewOpenChanged(this.TmS)
    }
    SetTabVisible(i)
    {
        this.X0S !== i && ((this.X0S = i) ? this.PlayTabStartSequence() : (this.K0S?.StopSequenceByKey("Start", !1, !0); this.Q0S?.PlayLevelSequenceByName("Close")))
    }
    PlayTabStartSequence()
    {
        this.GetItem(this.Keys.Tab)?.SetUIActive(!0);
        this.Q0S?.StopSequenceByKey("Close", !1, !1);
        this.K0S?.IsPlayingSequence("Start") ? this.K0S.ReplaySequenceByKey("Start") : this.K0S?.PlayLevelSequenceByName("Start")
    }
    OnFormationEditViewOpenChanged(i)
    {}
    async RequestOnConfirm()
    {
        var i = ModelManager_1.ModelManager.GameModeModel.IsMulti;
        let t = !1;
        t = i ? await FormationNetHandler_1.FormationNetHandler.UpdateFightRoleRequest() : await FormationNetHandler_1.FormationNetHandler.EditFormationRequest(this.EditFormationId);
        this.GoBattleFormationId = this.EditFormationId, !i && t && ModelManager_1.ModelManager.FormationModel.ApplyCurrentFormationData(this.GoBattleFormationId);
        this.WaitEntityAddBeforeClose()
    }
    async RequestOnClose()
    {
        var i = ModelManager_1.ModelManager.GameModeModel.IsMulti;
        t = ModelManager_1.ModelManager.FormationModel.CurrentFormationId;
        let e = !1;
        e = i ? await FormationNetHandler_1.FormationNetHandler.UpdateFightRoleRequest() : await FormationNetHandler_1.FormationNetHandler.EditFormationRequest(t);
        var s = this.EditFormationId === t;
        !i && s && e && ModelManager_1.ModelManager.FormationModel.ApplyCurrentFormationData(t);
        this.WaitEntityAddBeforeClose()
    }
    ShowLoading()
    {
        this.DelayLoadingTimer || (UiLayer_1.UiLayer.SetShowMaskLayer("FormationViewClosing", !0); this.DelayLoadingTimer = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.SetCloseButtonVisible(!1);
            this.GetItem(this.Keys.Loading).SetUIActive(!0)
        }, FormationDefine_1.DELAY_SHOW_LOADING_MS));
        this.AutoCloseTimer || (this.AutoCloseTimer = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            UiLayer_1.UiLayer.SetShowMaskLayer("FormationViewClosing", !1);
            this.CloseFormationView()
        }, FormationDefine_1.AUTO_CLOSE_FORMATION_MS))
    }
    async WaitEntityAddBeforeClose()
    {
        this.WaitingClose = !0;
        this.yxy?.RootUIComp.SetUIActive(!1), await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, UiLayer_1.UiLayer.SetShowMaskLayer("FormationViewClosing", !1);
        this.CloseFormationView()
    }
    CloseFormationView()
    {
        this.IsResetToBattle ? UiManager_1.UiManager.ResetToBattleView() : this.CloseMe()
    }
    IsAllowClose()
    {
        var i = ModelManager_1.ModelManager.FormationModel;
        t = i.GetEditingRoleIdList(this.EditFormationId);
        if (0 === t.length) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamNoRole"), !1;
        let e = !0;
        for (const s of t)
            if (!i.IsRoleDead(s))
            {
                e = !1;
                break
            } return e ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditFormationAllDead"), !1) : !(!this.CanUseSpecialTrailRole && t.some(i => RoleUtils_1.RoleUtils.IsSpecialTrialRole(i)))
    }
    ECS(t)
    {
        var e = ModelManager_1.ModelManager.FormationModel;
        if (!(ModelManager_1.ModelManager.GameModeModel.IsMulti || 0 < e.GetEditingRoleId(this.EditFormationId, t)))
            for (let i = 1; i < t; i++)
                if (0 === e.GetEditingRoleId(this.EditFormationId, i)) return i;
        return t
    }
    GetRoleSelectViewData()
    {
        var i = ModelManager_1.ModelManager.FormationModel;
        t = ModelManager_1.ModelManager.RoleModel.GetRoleDataList(this.CanShowSpecialTrialRole);
        e = i.GetEditingRoleId(this.EditFormationId; this.EditPosition);
        e = new TeamRoleSelectView_1.TeamRoleSelectViewData(5, e, t; this.OnEnsureFormation; this.OnSelectBack; this.EditPosition);
        return e.SetGetConfirmButtonEnableFunction(i => this.Validator.IsConfirmButtonEnable(i; this.EditFormationId; this.EditPosition));
        e.SetGetConfirmButtonTextFunction(i => this.Validator.GetConfirmButtonTextId(i; this.EditFormationId; this.EditPosition));
        e.SetHideFinishCallBack(this.OnRefreshRoleView);
        e.SetConfirmCheckFunction(i => this.Validator.ConfirmCheck(i; this.EditFormationId; this.EditPosition));
        e.IsNeedRevive = i => this.Validator.IsNeedRevive(i; this.EditFormationId);
        e.CanJoinTeam = i => this.Validator.CanJoinTeam(i; this.EditFormationId);
        e.CanUseSpecialTrialRole = this.CanUseSpecialTrailRole;
        e.FormationRoleList = i.GetEditingRoleIdList(this.EditFormationId), e
    }
    IsCurrentTab(i)
    {
        return i === ModelManager_1.ModelManager.FormationModel.CurrentFormationId
    }
    SoS()
    {
        var t = ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId();
        for (let i = 1; i <= t; i++) this.TabComponent?.GetTabItemByIndex(i - 1)?.ShowTeamBattleTips(this.IsCurrentTab(i))
    }
    s8y()
    {
        var i = this.Keys.DescToggleItem;
        void 0 !== i && (i = this.GetExtendToggle(i)) && (Info_1.Info.IsLowMemoryDevice ? i.RootUIComp.SetUIActive(!1) : (this.yxy = i; this.yxy.OnStateChange.Add(this.Sxy); this.Mxy()))
    }
    Mxy()
    {
        var i = this.Exy() ? 0 : 1;
        this.yxy?.SetToggleState(i, !1)
    }
    Exy()
    {
        return "Formation3DView" === this.Info?.Name
    }
    Ixy(i)
    {
        this.iTM(i)
    }
    async iTM(i)
    {
        var t = this.OpenParam;
        e = this.Exy();
        s = this.Info.Name;
        o = i ? "Formation3DView" : "Formation2DView";
        r = !e && i;
        h = this.UiViewSequence?.CloseSequenceName;
        a = ModelManager_1.ModelManager.FormationModel;
        a.SetViewSwitchCache(this.EditFormationId; this.GoBattleFormationId), ControllerHolder_1.ControllerHolder.FormationController.SetUseFormation3DView(i), r && (this.UiViewSequence.CloseSequenceName = "To3D");
        this.WaitingClose = !0;
        a.SetViewSwitching(!0);
        let n = !1;
        try
        {
            n = await UiManager_1.UiManager.CloseAndOpenViewAsync(s, o, t)
        }
        catch (i)
        {
            Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Formation", 110, "[Formation] 2D/3D 切换流程执行异常", i, ["currentViewName", s], ["nextViewName", o])
        }
        n || (a.SetViewSwitching(!1), r && this.UiViewSequence && void 0 !== h && (this.UiViewSequence.CloseSequenceName = h), a.ClearViewSwitchCache(), ControllerHolder_1.ControllerHolder.FormationController.SetUseFormation3DView(e); this.IsDestroyOrDestroying) || (this.WaitingClose = !1; this.Mxy())
    }
    skS()
    {
        var i = this._VM;
        i && (this._VM = void 0; i.i_cost_time = Date.now() - this.lVM; this.gVM(i; this.uVM))
    }
    mVM(i, t)
    {
        var e = new LogReportDefine_1.Team3DSwitchLogData;
        s = (e.i_type = i; e.i_formation_id = t, []);
        for (let i = 1; i <= FormationDefine_1.FORMATION_MAX_SLOT_COUNT; i++)
        {
            var o = this.Provider.BuildSlotDisplayData(t, i).ConfigId;
            0 < o && s.push(o)
        }
        return e.s_roles = s.join(","), e
    }
    async gVM(i, t)
    {
        t = await t.catch(() =>
        {});
        void 0 === t || this.WaitToDestroy || this.IsDestroyOrDestroying || (i.i_use_time = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[Formation] 2D/3D 切换上报", ["i_type", i.i_type], ["i_formation_id", i.i_formation_id], ["s_roles", i.s_roles], ["i_cost_time", i.i_cost_time], ["i_use_time", i.i_use_time]), LogReportController_1.LogReportController.LogReport(i))
    }
}
exports.FormationFlavorViewBase = FormationFlavorViewBase;
//# sourceMappingURL=FormationFlavorViewBase.js.map
