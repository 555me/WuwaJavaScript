"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotController = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    CameraController_1 = require("../../Camera/CameraController"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterBuffIds_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterBuffIds"),
    PerfSightController_1 = require("../../PerfSight/PerfSightController"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputDistributeDefine_1 = require("../../Ui/InputDistribute/InputDistributeDefine"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    PlotFormation_1 = require("./PlotFormation"),
    PlotSequenceInertiaKeeper_1 = require("./PlotSequenceInertiaKeeper"),
    PlotSwitchSubLevel_1 = require("./PlotSwitchSubLevel"),
    PlotAspectTransformView_1 = require("./PlotView/PlotAspectTransformView"),
    PlotViewManager_1 = require("./PlotView/PlotViewManager"),
    SequenceController_1 = require("./Sequence/SequenceController");
class PlotController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return this.EYi = !1, ResourceSystem_1.ResourceSystem.LoadAsync(ModelManager_1.ModelManager.PlotModel
            .PlotGlobalConfig.PlotGoBattleMaterialPath, UE.PD_CharacterControllerData_C, e => {
                e ? ModelManager_1.ModelManager.PlotModel.GoBattleMaterial = e : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Plot", 26, "剧情切人效果资产加载失败", ["path", ModelManager_1.ModelManager
                        .PlotModel.PlotGlobalConfig.PlotGoBattleMaterialPath
                    ])
            }), !0
    }
    static OnTick(e) {
        this.TickAll(e), ModelManager_1.ModelManager.PlotModel && (ModelManager_1.ModelManager.PlotModel
            .PlotWeather.OnTick(e), ModelManager_1.ModelManager.PlotModel.PlotTemplate.OnTick(e),
            ModelManager_1.ModelManager.PlotModel.PlotCleanRange.OnTick(e))
    }
    static AddTickPriority2(e) {
        return this._ld++, this.uld.set(this._ld, e), this._ld
    }
    static RemoveTickPriority2(e) {
        this.cld.delete(e), this.uld.delete(e)
    }
    static NextPriority2(e) {
        e = this.AddTickPriority2(e);
        return this.cld.add(e), e
    }
    static AddAfterTick(e) {
        return this.jcd++, this.Hcd.set(this.jcd, e), this.jcd
    }
    static RemoveAfterTick(e) {
        this.$cd.delete(e), this.Hcd.delete(e)
    }
    static NextAfterTick(e) {
        e = this.AddAfterTick(e);
        return this.$cd.add(e), e
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BeforeLoadMap, PlotController.SYi), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, PlotController.nye),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, PlotController.OnChangeRole),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnStartLoadingState, PlotController.hMe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged, PlotController.Zpe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveOnlineWorld, PlotController.Mze),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, PlotController.dLe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GeneralLogicTreePrepareRollback,
                PlotController.BMc), Net_1.Net.Register(17754, this.W$p), this.PlotViewManager.RegisterEvent()
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BeforeLoadMap, PlotController.SYi),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, PlotController
                .nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, PlotController
                .OnChangeRole), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnStartLoadingState,
                PlotController.hMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnBattleStateChanged, PlotController.Zpe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnLeaveOnlineWorld, PlotController.Mze), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnUpdateSceneTeam, PlotController.dLe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.GeneralLogicTreePrepareRollback, PlotController.BMc), Net_1.Net
            .UnRegister(17754), this.PlotViewManager.UnRegisterEvent()
    }
    static OnClear() {
        return this.ClearAnsPreloadGuaranteeCache(), !0
    }
    static TogglePlotStreamingSource(e) {
        var t = ModelManager_1.ModelManager.CameraModel.MainModel.SequenceCamera.DisplayComponent.CineCamera,
            t = (this.O01?.IsValid() || (this.O01 = ModelManager_1.ModelManager.GameModeModel
                ?.CreateShapedStreamingSource(), this.O01 && this.O01.K2_AttachToActor(t, void 0, 2, 2, 2, !
                    1)), this.O01?.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent
                .StaticClass()));
        e ? t?.EnableStreamingSource() : t?.DisableStreamingSource()
    }
    static TogglePlotIndependentStreaming(e, t = void 0) {
        this.eVf?.IsValid() || (this.eVf = ModelManager_1.ModelManager.GameModeModel
            ?.CreateShapedStreamingSource(360));
        var o = this.eVf?.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass());
        e && t ? (this.eVf?.D_K2_SetActorLocation(t.ToUeVector(!0), !1, void 0, !1), o
        ?.EnableStreamingSource()) : o?.DisableStreamingSource()
    }
    static ChangeFormation() {
        this.yYi.ChangeFormation()
    }
    static async CheckFormation() {
        return this.yYi.CheckFormationPromise()
    }
    static async CheckSwitchSubLevel() {
        return this.Vwu.CheckSwitchSubLevelPromise()
    }
    static OnStartPlotNetwork(e) {
        PerfSightController_1.PerfSightController.IsEnable && (cpp_1.FKuroPerfSightHelper.BeginExtTag("Plot"),
                this.qwa = `Plot_${e.FlowListName}_` + e.FlowId, cpp_1.FKuroPerfSightHelper.BeginExtTag(this
                    .qwa)), ModelManager_1.ModelManager.PlotModel.IsInPlot = !0, ModelManager_1.ModelManager
            .PlotModel.PlotStartFrame = Time_1.Time.Frame, ModelManager_1.ModelManager.PlotModel.FlowListName =
            e.FlowListName, ModelManager_1.ModelManager.PlotModel.CurContext = e.Context, ModelManager_1
            .ModelManager.PlotModel.IsServerNotify = e.IsServerNotify, ModelManager_1.ModelManager.PlotModel
            .IsAsync = e.IsAsync, ModelManager_1.ModelManager.PlotModel.KeepBgAudio = e.KeepMusic,
            ModelManager_1.ModelManager.PlotModel.PlotResult.Reset(), ModelManager_1.ModelManager.PlotModel
            .PlotResult.FlowListName = e.FlowListName, ModelManager_1.ModelManager.PlotModel.PlotResult.FlowId =
            e.FlowId, ModelManager_1.ModelManager.PlotModel.PlotResult.StateId = e.StateId, ModelManager_1
            .ModelManager.PlotModel.PlotResult.FlowIncId = e.FlowIncId, e.IsBackground || "LevelA" !== e
            .PlotLevel && "LevelB" !== e.PlotLevel || ModelManager_1.ModelManager.PlotModel.SetInPlotGameBudget(
                !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotNetworkStart, e)
    }
    static OnEndPlotNetwork() {
        PlotSequenceInertiaKeeper_1.PlotSequenceInertiaKeeper.Stop("PlotController.OnEndPlotNetwork"),
            PerfSightController_1.PerfSightController.IsEnable && (cpp_1.FKuroPerfSightHelper.EndExtTag("Plot"),
                cpp_1.FKuroPerfSightHelper.EndExtTag(this.qwa), this.qwa = ""), ModelManager_1.ModelManager
            .PlotModel.KeepBgAudio = !1, ModelManager_1.ModelManager.PlotModel.ResetAudioState(), ModelManager_1
            .ModelManager.PlotModel.IsInPlot = !1, ModelManager_1.ModelManager.PlotModel.FinishMontage(),
            SequenceController_1.SequenceController.ManualFinish(), ModelManager_1.ModelManager.PlotModel
            .SetRender(!1), ModelManager_1.ModelManager.PlotModel.SetInPlotGameBudget(!1), ModelManager_1
            .ModelManager.PlotModel.FinishTemplate(), ModelManager_1.ModelManager.PlotModel.PlotWeather
            .OnPlotEnd(), ModelManager_1.ModelManager.PlotModel.PlotTimeOfDay.OnPlotEnd(), ModelManager_1
            .ModelManager.PlotModel.PlotCleanRange.Close(), ModelManager_1.ModelManager.PlotModel.PlotAvg
            .OnPlotEnd(), ModelManager_1.ModelManager.PlotModel.GrayOptionMap.clear(), ModelManager_1
            .ModelManager.PlotModel.PlotConfig.DisableInput = !1, ModelManager_1.ModelManager.PlotModel
            .IsTipsViewShowed = !1, ModelManager_1.ModelManager.PlotModel.CurTalkItem = void 0, ModelManager_1
            .ModelManager.PlotModel.CurShowTalk = void 0, ModelManager_1.ModelManager.PlotModel
            .TimeLimitedOptionTag = !1, ModelManager_1.ModelManager.PlotModel.EntitySequenceInteractTag = !1,
            ModelManager_1.ModelManager.PlotModel.IsTeleportTransitionSeq = !1, Global_1.Global
            .CharacterCameraManager.FadeAmount = 0, CameraController_1.CameraController.ExitDialogMode(),
            InputDistributeController_1.InputDistributeController.RefreshInputTag(), this.TogglePlotProtect(!1),
            this.EnableViewControl(!1), ModelManager_1.ModelManager.PlotModel.HasEnterMovieMode && (
                ModelManager_1.ModelManager.PlotModel.HasEnterMovieMode = !1, ControllerHolder_1
                .ControllerHolder.MovieModeController.ExitMovieMode({
                    BlendTime: 0
                }));
        var e = ModelManager_1.ModelManager.PlotModel.PlotResult;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotNetworkEnd, e), UiManager_1.UiManager
            .IsViewOpen("MusicSubtitleView") && UiManager_1.UiManager.CloseView("MusicSubtitleView"),
            ControllerHolder_1.ControllerHolder.PreloadControllerNew.RemovePlot(e.FlowListName, e.FlowId, e
                .StateId), ModelManager_1.ModelManager.PreloadModelNew.PlotUiAssetManager.RemovePlotUiAsset(e
                .FormatId), ControllerHolder_1.ControllerHolder.FlowController
            .RunDeferredSeamlessFinalizeOnPlotEnd(), e.Reset(), ModelManager_1.ModelManager.PlotModel
            .ClearContext(), ModelManager_1.ModelManager.PlotModel.PlotTextReplacer.Clear(), 0 < ModelManager_1
            .ModelManager.PlotModel.PlotPendingList.length ? (ModelManager_1.ModelManager.PlotModel
                .IsBackInteractionAfterFlow = !1, this.EndInteraction(!0)) : (ModelManager_1.ModelManager
                .PlotModel.IsBackInteractionAfterFlow && (ModelManager_1.ModelManager.PlotModel
                    .IsBackInteractionAfterFlow = !1, this.TriggerInteraction()), ModelManager_1.ModelManager
                .SequenceModel.SkipUiWaiting = !1, ModelManager_1.ModelManager.PlotModel.SeamlessLockState = !1)
    }
    static CloseAllUi() {
        this.PlotViewManager.ClosePlotView(), this.PlotViewManager.CloseTipsView()
    }
    static ClearUi() {
        this.PlotViewManager.ClearPlotSubtitle()
    }
    static HideUi(e) {
        this.PlotViewManager.HidePlotUi(e)
    }
    static GetCurrentViewName() {
        return this.PlotViewManager.GetCurrentViewName()
    }
    static OpenPlotView(e, t, o) {
        this.PlotViewManager.OpenPlotView(e, t, o)
    }
    static OpenCurrentPlotView(e, t) {
        var o = ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotViewName;
        o ? this.PlotViewManager.OpenPlotView(o, e, t) : e?.(!0)
    }
    static WaitViewCallback(e) {
        this.PlotViewManager.WaitOpenCallback(e)
    }
    static RemoveViewCallback(e) {
        this.PlotViewManager.RemoveCallback(e)
    }
    static HandleShowCenterText(e) {
        var t = e ? "PlotTransitionViewPop" : "PlotTransitionView";
        UiManager_1.UiManager.IsViewShow(t) ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .UpdatePlotCenterText) : UiManager_1.UiManager.IsViewOpen(t) || (e ? UiManager_1.UiManager
            .OpenView(t, void 0, () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdatePlotCenterText)
            }) : UiManager_1.UiManager.OpenViewByPlot(t, void 0, () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdatePlotCenterText)
            }))
    }
    static ShowTipsView(e, t, o) {
        return !ModelManager_1.ModelManager.PlotModel.IsTipsViewShowed && (ModelManager_1.ModelManager.PlotModel
            .IsTipsViewShowed = !0, ModelManager_1.ModelManager.PlotModel.CurTalkItem = e, this
            .PlotViewManager.OpenTipsView(t, o), !0)
    }
    static ShowSystemOption(e, o) {
        const r = e;
        "RogueRandomEvent" === r.OptionConfig.Type ? (e = {
                BindId: r.OptionConfig.EventId,
                SelectCallback: t => {
                    o(r.Options.findIndex(e => e.TypeParams.OptionId === t), r.Options.find(e => e
                            .TypeParams.OptionId === t)
                        .Actions)
                }
            }, UiManager_1.UiManager.OpenView("RoguelikeRandomEventView", e)) : "GravityControl" === r
            .OptionConfig.Type ? UiManager_1.UiManager.IsViewOpen("GravityFlipView") ? EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.OnGravityFlipAnimFinish) : (e = {
                SelectCallback: e => {
                    o(e, [])
                }
            }, UiManager_1.UiManager.OpenView("GravityFlipView", e)) : "PermanentRogueRandomEvent" === r
            .OptionConfig.Type && (e = r.OptionConfig) && (e = {
                BindId: e.EventId,
                SelectCallback: t => {
                    o(r.Options.findIndex(e => e.TypeParams.OptionId === t), r.Options.find(e => e
                            .TypeParams.OptionId === t)
                        .Actions)
                }
            }, UiManager_1.UiManager.OpenView("RoguelikeRandomEventView", e))
    }
    static HandleSeqPlayerInput(e, t) {
        var o, r;
        GlobalData_1.GlobalData.GameInstance && (o = Global_1.Global.BaseCharacter, r = Global_1.Global
            .CharacterController, void 0 !== o) && void 0 !== r && (e || ModelManager_1.ModelManager
            .InputDistributeModel.SetInputDistributeTag(InputDistributeDefine_1.inputDistributeTagDefine
                .FightInputRootTag), ModelManager_1.ModelManager.InteractionModel.SetInteractionHintDisable(
                e), r.SetIgnoreLookInput(t))
    }
    static TogglePlotProtect(e) {
        this.EYi !== e && ((this.EYi = e) ? ModelManager_1.ModelManager.PlotModel.SaveCharacterLockOn() :
                ModelManager_1.ModelManager.PlotModel.RevertCharacterLockOn()), e ? this.ProtectCurrentRole() :
            this.IYi()
    }
    static ProtectCurrentRole() {
        var e, t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        t && !this.TYi.has(t.Id) && (this.TYi.add(t.Id), e = t?.Entity?.GetComponent(188), (t = t?.Entity
            ?.GetComponent(221)) && (t.HasTag(this.LYi) || t.AddTag(this.LYi), t.HasTag(this.DYi) || t
            .AddTag(this.DYi)), e?.AddBuff(CharacterBuffIds_1.buffId.StoryInvincibleCommon, {
            InstigatorId: e.CreatureDataId,
            Reason: "PlotController.ProtectCurrentRole"
        }))
    }
    static IYi() {
        for (const t of this.TYi) {
            var e = EntitySystem_1.EntitySystem.Get(t);
            this.RYi(e, !0)
        }
        this.TYi.clear()
    }
    static RYi(e, t) {
        var o = e?.GetComponent(188),
            e = e?.GetComponent(221);
        t && (e?.RemoveTag(this.LYi), e?.RemoveTag(this.DYi)), o?.RemoveBuff(CharacterBuffIds_1.buffId
            .StoryInvincibleCommon, -1, "PlotController.RemoveProtect")
    }
    static IsEnableInteract() {
        return !ModelManager_1.ModelManager.PlotModel.IsInPlot || "LevelD" === ModelManager_1.ModelManager
            .PlotModel.PlotConfig.PlotLevel || "Prompt" === ModelManager_1.ModelManager.PlotModel.PlotConfig
            .PlotLevel
    }
    static NeedInputRefresh() {
        return ModelManager_1.ModelManager.PlotModel.IsInPlot || 0 < ModelManager_1.ModelManager.PlotModel
            .PlotPendingList.length
    }
    static TriggerInteraction(t = !0) {
        if (ModelManager_1.ModelManager.PlotModel.IsInPlot) return ("LevelD" === ModelManager_1.ModelManager
            .PlotModel.PlotConfig.PlotLevel || "Prompt" === ModelManager_1.ModelManager.PlotModel
            .PlotConfig.PlotLevel) && (ModelManager_1.ModelManager.PlotModel.IsInInteraction = !0, this
            .SetBackInteractionAfterFlow(), ControllerHolder_1.ControllerHolder.FlowController
            .FinishFlow("触发交互结束剧情"), !0);
        ModelManager_1.ModelManager.PlotModel.IsInInteraction = !0, ModelManager_1.ModelManager.PlotModel
            .PlotConfig.SetMode({
                Mode: "LevelC",
                IsSwitchMainRole: !1,
                UseFlowCamera: !0
            }, !0), ModelManager_1.ModelManager.PlotModel.ApplyPlotConfig();
        var e = ModelManager_1.ModelManager.InteractionModel.CurrentInteractEntityId;
        if (e) {
            var o = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
            if (!o) return this.EndInteraction(), !1;
            var r = o.Entity.GetComponent(213);
            if (!r) return this.EndInteraction(), !1;
            if (!r.IsPawnInteractive()) return this.EndInteraction(), !1;
            ModelManager_1.ModelManager.PlotModel.CurrentInteractEntity = o, Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Interaction", 36, "设置当前交互目标", ["EntityId", e]), EventSystem_1.EventSystem
                .EmitWithTarget(o.Entity, EventDefine_1.EEventName.OnInteractPlotStart);
            const l = r.GetInteractController();
            ModelManager_1.ModelManager.PlotModel.InteractController = l, this.OpenPlotView("PlotView", e => {
                t && e && ModelManager_1.ModelManager.PlotModel.IsInInteraction && EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.TriggerPlotInteraction, l), e ?
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotInteractViewOpen) : this
                    .EndInteraction()
            })
        } else this.EndInteraction(), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 17, "交互目标为空");
        return !0
    }
    static EndInteractionByInteractController(e) {
        ModelManager_1.ModelManager.PlotModel.InteractController === e && this.EndInteraction()
    }
    static EndInteraction(e = !1, t = !1) {
        (ModelManager_1.ModelManager.PlotModel.IsInInteraction || t) && (ModelManager_1.ModelManager.PlotModel
            .IsInInteraction = !1, ModelManager_1.ModelManager.PlotModel.InteractController = void 0, e ? this
            .ClearUi() : (ModelManager_1.ModelManager.PlotModel.ResetAudioState(), CameraController_1
                .CameraController.ExitDialogMode(), this.CloseAllUi(), InputDistributeController_1
                .InputDistributeController.RefreshInputTag(), this.TogglePlotProtect(!1)), ModelManager_1
            .ModelManager.PlotModel.CurrentInteractEntity ? (EventSystem_1.EventSystem.EmitWithTarget(
                    ModelManager_1.ModelManager.PlotModel.CurrentInteractEntity.Entity, EventDefine_1.EEventName
                    .OnInteractPlotEnd), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 36,
                    "清空当前交互目标", ["EntityId", ModelManager_1.ModelManager.PlotModel.CurrentInteractEntity.Id]),
                ModelManager_1.ModelManager.PlotModel.CurrentInteractEntity = void 0) : Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("Interaction", 36, "当前交互目标为空"))
    }
    static SetBackInteractionAfterFlow() {
        ModelManager_1.ModelManager.PlotModel.IsBackInteractionAfterFlow = !0
    }
    static GetTalkItemsOfFlow(e) {
        if (e) {
            var t = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e.FlowListName, e.FlowId, e
                .StateId);
            if (t) {
                t = t.find(e => "ShowTalk" === e.Name);
                if (t) return t.Params.TalkItems;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 7,
                    "[PlotController.StartPlotNetwork] 无法找到对应剧情的ShowTalk行为", ["FlowListName", e
                        .FlowListName], ["FlowId", e.FlowId], ["StateId", e.StateId])
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 7,
                "[PlotController.StartPlotNetwork] 无法找到对应剧情的状态", ["FlowListName", e.FlowListName], [
                    "FlowId", e.FlowId
                ], ["StateId", e.StateId])
        }
    }
    static GetTalkItemsOfCenterText(e) {
        if (e) {
            var t = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e.FlowListName, e.FlowId, e
                .StateId);
            if (t) {
                t = t.find(e => "ShowCenterText" === e.Name);
                if (t) return t.Params.TidCenterText;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 45,
                    "[PlotController.StartPlotNetwork] 无法找到对应剧情的ShowCenterText行为", ["FlowListName", e
                        .FlowListName
                    ], ["FlowId", e.FlowId], ["StateId", e.StateId])
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 45,
                "[PlotController.StartPlotNetwork] 无法找到对应剧情的状态", ["FlowListName", e.FlowListName], [
                    "FlowId", e.FlowId
                ], ["StateId", e.StateId])
        }
    }
    static GetTalkItemsOfCenterTextForTeleport() {
        var e = ModelManager_1.ModelManager.PlotModel.PlayFlow;
        if (e) {
            var t = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e.FlowListName, e.FlowId, e
                .StateId);
            if (!t || t.length <= 0) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 45,
                "[PlotController.StartPlotNetwork] 无法找到对应剧情的状态", ["FlowListName", e.FlowListName], [
                    "FlowId", e.FlowId
                ], ["StateId", e.StateId]);
            else {
                t = t[0];
                if (t) {
                    if ("ShowCenterText" === t.Name) return t.Params;
                    if ("ShowTalk" === t.Name) {
                        t = t.Params;
                        if (t && 0 < t.TalkItems.length)
                            if ("CenterText" === t.TalkItems[0].Type) return {
                                ...t.TalkItems[0].CenterTextConfig,
                                TextId: t.TalkItems[0].TextId ?? 1,
                                TidCenterText: t.TalkItems[0].TidTalk
                            }
                    }
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 45,
                    "[PlotController.StartPlotNetwork] 无法找到对应剧情的ShowCenterText行为", ["FlowListName", e
                        .FlowListName
                    ], ["FlowId", e.FlowId], ["StateId", e.StateId])
            }
        }
    }
    static TriggerBlackSequence() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TriggerBlackSequence)
    }
    static ChangeWeather(e, t, o) {
        (ModelManager_1.ModelManager.PlotModel.IsInPlot || GlobalData_1.GlobalData.IsPlayInEditor) &&
        ModelManager_1.ModelManager.PlotModel.PlotWeather.ChangeWeather(e, t, o)
    }
    static ChangePlotTimeOfDay(e, t, o = 0, r = 0) {
        (ModelManager_1.ModelManager.PlotModel.IsInPlot || GlobalData_1.GlobalData.IsPlayInEditor) &&
        ModelManager_1.ModelManager.PlotModel.PlotTimeOfDay.SetTimeDuration(e, t, o, r)
    }
    static EnableViewControl(e) {
        ModelManager_1.ModelManager.PlotModel.CanControlView = e, ModelManager_1.ModelManager.PlotModel
            .UpdateLastViewControl(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .PlotEnableControlView, e)
    }
    static iHu() {
        return ModelManager_1.ModelManager.PlotModel.GetLastViewControl()
    }
    static UpdateViewControl(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[ViewControl]UpdateViewControl", ["value", e]),
            ModelManager_1.ModelManager.PlotModel.CanControlView = e, EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.PlotEnableControlView, e)
    }
    static ResetViewControl() {
        var e = this.iHu();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[ViewControl]ResetViewControl", ["value", e]), this
            .EnableViewControl(e)
    }
    static HideSummonedEntity() {
        ModelManager_1.ModelManager.SceneTeamModel?.GetTeamEntities()
            .forEach(e => {
                if (e?.Valid)
                    for (const o of e.Entity.GetComponent(0)
                            .CustomServerEntityIds) {
                        var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(o);
                        t?.Valid && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t
                            .Entity, !1, "剧情隐藏伴生物")
                    }
            })
    }
    static TestOpenTick(e) {
        this.TestId = this.AddTick(e)
    }
    static TestCloseTick() {
        this.RemoveTick(this.TestId)
    }
    static AddTick(e) {
        return this.UYi++, this.AYi++, this.PYi.set(this.UYi, e), this.UYi
    }
    static RemoveTick(e) {
        this.PYi.delete(e) && this.AYi--
    }
    static TickAll(o) {
        this.AYi <= 0 || this.PYi.forEach((e, t) => {
            try {
                e(o)
            } catch (e) {
                Log_1.Log.CheckError() && Log_1.Log.Error("Event", 26, "PlotModel Tick 异常", ["name", t],
                    ["error", e])
            }
        })
    }
    static RequestChangeRole() {
        let e = -1;
        for (const o of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0)) {
            var t = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(o.GetConfigId);
            if (t)
                if (ModelManager_1.ModelManager.RoleModel.IsMainRole(t))
                    if (void 0 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender()) Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("Plot", 45, "RequestChangeRole:性别信息丢失", ["id", o
                            .GetCreatureDataId()
                        ]);
                    else if (ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(t)
                ?.Gender !== ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender()) Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Plot", 45, "RequestChangeRole:非对应性别主角", ["id", o
                    .GetCreatureDataId()
                ]);
            else {
                if (!o.IsDead()) {
                    t = ConfigManager_1.ConfigManager.RoleConfig.IsTrialRole(o.GetConfigId) ? ModelManager_1
                        .ModelManager.RoleModel.GetRoleRobotData(o.GetConfigId) : ModelManager_1.ModelManager
                        .RoleModel.GetRoleInstanceById(o.GetConfigId);
                    if (t) {
                        t = t.GetRoleSkinId();
                        if (ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(t)
                            .GetRoleSkinConfig()
                            .GroupId !== ModelManager_1.ModelManager.PlotModel.PlotConfig.PlayerSkinId) {
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "RequestChangeRole:非主角皮肤", [
                                "id", o.GetCreatureDataId()
                            ]);
                            continue
                        }
                    }
                    e = o.GetCreatureDataId();
                    break
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "RequestChangeRole:主角角色已死亡", ["id", o
                    .GetCreatureDataId()
                ])
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "RequestChangeRole:非主角角色", ["id", o
                .GetCreatureDataId()
            ])
        } - 1 === e ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "RequestChangeRole:主角ID不存在", ["id",
            e
        ]) : ControllerHolder_1.ControllerHolder.SceneTeamController.RequestChangeRole(e, {
            GoBattleInvincible: !0,
            CanUseGoBattleSkill: !1
        })
    }
    static RestoreChangeRole() {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
            e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(e)
            ?.GetGroup(1)
            ?.GetCurrentRole();
        e ? ControllerHolder_1.ControllerHolder.SceneTeamController.RequestChangeRole(e.CreatureDataId, {
            GoBattleInvincible: !0,
            CanUseGoBattleSkill: !1
        }) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "RestoreChangeRole: 找不到切回角色")
    }
    static ManualAdaptAspectRatio(e) {
        var t = ModelManager_1.ModelManager.CameraModel.MainModel.SequenceCamera.DisplayComponent.CineCamera
            .GetCineCameraComponent(),
            o = (0, puerts_1.$ref)(0),
            r = (0, puerts_1.$ref)(0),
            o = (Global_1.Global.CharacterController.GetViewportSize(o, r), (0, puerts_1.$unref)(o)),
            o = o / (0, puerts_1.$unref)(r);
        ModelManager_1.ModelManager.PlotModel.PlotAspectTransformView?.EnableAutoBlendOut(e), t
            .bConstrainAspectRatio = !1, t.Filmback.SensorWidth / t.Filmback.SensorHeight < o ? t.Filmback
            .SensorWidth = t.Filmback.SensorHeight * o : t.Filmback.SensorHeight = t.Filmback.SensorWidth / o,
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 26, "打印宽高尺寸.ManualAdaptAspectRatio")
    }
    static async CreateAspectTransformView() {
        ModelManager_1.ModelManager.PlotModel.PlotAspectTransformView || (ModelManager_1.ModelManager.PlotModel
            .PlotAspectTransformView = new PlotAspectTransformView_1.PlotAspectTransformView,
            await ModelManager_1.ModelManager.PlotModel.PlotAspectTransformView
            .CreateThenShowByResourceIdAsync("UiView_BlackFadeScreen_Prefab", UiLayer_1.UiLayer
                .GetLayerRootUiItem(UiLayerType_1.ELayerType.Float)))
    }
    static RemoveAspectTransformView() {
        ModelManager_1.ModelManager.PlotModel.PlotAspectTransformView && (ModelManager_1.ModelManager.PlotModel
            .PlotAspectTransformView.CloseMeAsync(), ModelManager_1.ModelManager.PlotModel
            .PlotAspectTransformView = void 0)
    }
    static ClearAnsPreloadGuaranteeCache() {
        this.vRp = void 0, this.yRp = void 0, this.SRp = void 0, this.fRp = void 0, this.CRp = void 0
    }
    static RegisterOnMontageEnd(e, t, o, r) {
        r && (this.fRp = r.GetCurrentActiveMontage(), this.CRp = r, this.pRp(), r.OnMontageEnded.Remove(this
                .RemovePreloadOnMontageEnd), r.OnMontageEnded.Add(this.RemovePreloadOnMontageEnd), this
            .vRp = e, this.yRp = t, this.SRp = o)
    }
    static pRp() {
        var e;
        ModelManager_1.ModelManager.PlotModel.AnsPreloadMark ? this.vRp && this.yRp && this.SRp && (
            ControllerHolder_1.ControllerHolder.PreloadControllerNew.RemovePlot(this.vRp, this.yRp, this
                .SRp), e = `${this.vRp},${this.yRp},` + this.SRp, ModelManager_1.ModelManager
            .PreloadModelNew.PlotUiAssetManager.RemovePlotUiAsset(e), ControllerHolder_1.ControllerHolder
            .PlotController.CloseAllUi(), ModelManager_1.ModelManager.SequenceModel.SkipUiWaiting = !1,
            ModelManager_1.ModelManager.PlotModel.SeamlessLockState = !1, ModelManager_1.ModelManager
            .PlotModel.AnsPreloadMark = !1, Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 74,
                "TsAnimNotifyStatePreloadPlot ANS结束时演出未触发, 卸载预加载的资源", ["PlotName", this.vRp]), this.vRp =
            void 0, this.yRp = void 0, this.SRp = void 0) : (this.vRp = void 0, this.yRp = void 0, this
            .SRp = void 0)
    }
}
exports.PlotController = PlotController, (_a = PlotController)
    .PlotViewManager = new PlotViewManager_1.PlotViewManager, PlotController.yYi = new PlotFormation_1.PlotFormation,
    PlotController.Vwu = new PlotSwitchSubLevel_1.PlotSwitchSubLevel, PlotController.LYi = 1659230325, PlotController
    .DYi = 426183687, PlotController.EYi = !1, PlotController.TYi = new Set, PlotController.UYi = 0, PlotController
    .PYi = new Map, PlotController.AYi = 0, PlotController.qwa = "", PlotController.uld = new Map, PlotController.cld =
    new Set, PlotController._ld = 0, PlotController.TickPriority2 = o => {
        _a.uld.size <= 0 || (_a.uld.forEach((e, t) => {
            try {
                e(o)
            } catch (e) {
                Log_1.Log.CheckError() && Log_1.Log.Error("Event", 26, "PlotController TickPriority2 异常", [
                    "name", t
                ], ["error", e])
            }
        }), 0 < _a.cld.size && (_a.cld.forEach(e => {
            _a.uld.delete(e)
        }), _a.cld.clear()))
    }, PlotController.Hcd = new Map, PlotController.$cd = new Set, PlotController.jcd = 0, PlotController.AfterTick =
    o => {
        _a.Hcd.size <= 0 || (_a.Hcd.forEach((e, t) => {
            e(o)
        }), 0 < _a.$cd.size && (_a.$cd.forEach(e => {
            _a.Hcd.delete(e)
        }), _a.$cd.clear()))
    }, PlotController.O01 = void 0, PlotController.eVf = void 0, PlotController.SYi = () => {
        ModelManager_1.ModelManager.PlotModel.IsInPlot && (ModelManager_1.ModelManager.PlotModel.PlotResult.ResultCode =
            1, ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("加载地图前跳过当前剧情", !1))
    }, PlotController.nye = () => {
        ModelManager_1.ModelManager.PlotModel.IsInPlot || PlotController.RYi(ModelManager_1.ModelManager.SceneTeamModel
            ?.GetCurrentEntity?.Entity, !1)
    }, PlotController.hMe = () => {
        PlotController.EndInteraction()
    }, PlotController.Mze = () => {
        ModelManager_1.ModelManager.PlotModel.IsInPlot && (ControllerHolder_1.ControllerHolder.FlowController
            .FinishFlow("退出联机时退出剧情"), ControllerHolder_1.ControllerHolder.FlowController.ClearOnLeaveOnlineWorld())
    }, PlotController.Zpe = e => {
        e && ControllerHolder_1.ControllerHolder.FlowController.IsInShowTalk() && ModelManager_1.ModelManager.PlotModel
            .PlotConfig.SkipTalkWhenFighting && ControllerHolder_1.ControllerHolder.FlowController.FinishFlow(
                "战斗状态改变结束剧情")
    }, PlotController.OnChangeRole = (e, t) => {
        ModelManager_1.ModelManager.PlotModel.IsInHighLevelPlot() ? PlotController.ProtectCurrentRole() : PlotController
            .RYi(e.Entity, !1)
    }, PlotController.dLe = () => {
        3 === ModelManager_1.ModelManager.SceneTeamModel.CurrentGroupType && PlotController.ProtectCurrentRole()
    }, PlotController.BMc = e => {
        ModelManager_1.ModelManager.PlotModel.IsInPlot && 6 === ModelManager_1.ModelManager.PlotModel.CurContext
            ?.Type && ModelManager_1.ModelManager.PlotModel.CurContext.TreeConfigId === e && ControllerHolder_1
            .ControllerHolder.FlowController.FinishFlow("任务树回退打断剧情")
    }, PlotController.TestId = 0, PlotController.vRp = void 0, PlotController.yRp = void 0, PlotController.SRp = void 0,
    PlotController.fRp = void 0, PlotController.CRp = void 0, PlotController.RemovePreloadOnMontageEnd = (e, t) => {
        e && e === _a.fRp && (_a.CRp?.OnMontageEnded.Remove(_a.RemovePreloadOnMontageEnd), _a.pRp())
    }, PlotController.W$p = e => {
        ControllerHolder_1.ControllerHolder.PreloadControllerNew.RemovePlot(e.v5n, e.M5n, e.S5n), Log_1.Log
        .CheckInfo() && Log_1.Log.Info("Plot", 74, "收到服务器通知移除预加载的剧情", ["Plot", e.A$p])
    };
//# sourceMappingURL=PlotController.js.map
