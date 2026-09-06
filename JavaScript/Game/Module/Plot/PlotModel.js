"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotModel = exports.PlotConfig = exports.EntityControlRuntimeOptions = exports.COLOR_BLACK = exports.COLOR_WHITE = exports.INVALID_NUM = exports.INTERLUDE_FADE_OUT = exports.INTERLUDE_FADE_IN = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
ExternalSourceSettingById_1 = require("../../../Core/Define/ConfigQuery/ExternalSourceSettingById");
PlotAudioById_1 = require("../../../Core/Define/ConfigQuery/PlotAudioById");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
GameBudgetInterfaceController_1 = require("../../../Core/GameBudgetAllocator/GameBudgetInterfaceController");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
IGlobal_1 = require("../../../UniverseEditor/Interface/IGlobal");
CameraController_1 = require("../../Camera/CameraController");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
PublicUtil_1 = require("../../Common/PublicUtil");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController");
UiManager_1 = require("../../Ui/UiManager");
LevelLoadingController_1 = require("../LevelLoading/LevelLoadingController");
PlotAvg_1 = require("./Avg/PlotAvg");
PlotAudioModel_1 = require("./PlotAudioModel");
PlotCleanRange_1 = require("./PlotCleanRange");
PlotData_1 = require("./PlotData");
PlotGlobalConfig_1 = require("./PlotGlobalConfig");
PlotMontage_1 = require("./PlotMontage");
PlotProgressSequencePlayer_1 = require("./PlotProgressSequencePlayer");
PlotTemplate_1 = require("./PlotTemplate");
PlotTextReplacer_1 = require("./PlotTextReplacer");
PlotTimeOfDay_1 = require("./PlotTimeOfDay");
PlotWeather_1 = require("./PlotWeather");
AUDIO_STATE_PLOT_LEVEL_GROUP = (exports.INTERLUDE_FADE_IN = 1; exports.INTERLUDE_FADE_OUT = 1; exports.INVALID_NUM = -1; exports.COLOR_WHITE = 0; exports.COLOR_BLACK = 1, "plot_level");
AUDIO_STATE_NOT_PLOT = "none";
PLOT_END_AUDIO_EVENT = "plot_controller_end_plot";
CAN_SKIP = !0;
audioStatePlotLevel = {
    LevelA: "level_a",
    LevelB: "level_b",
    LevelC: "level_c",
    LevelD: "level_d",
    Prompt: "level_d",
    ControlEntity: "level_d"
};
audioStateOverrideAudioLevel = {
    [IAction_1.EOverrideAudioLevel.LevelA]: "level_a",
    [IAction_1.EOverrideAudioLevel.LevelB]: "level_b",
    [IAction_1.EOverrideAudioLevel.LevelC]: "level_c",
    [IAction_1.EOverrideAudioLevel.LevelD]: "level_d"
};
skinMap = {
    Default: 1e3,
    Uniform: 2e3
};
class EntityControlRuntimeOptions
{
    constructor(t, e, i, s)
    {
        this.IsEnabled = t;
        this.CameraMode = e;
        this.HandlePlayer = i;
        this.HideSkipButton = s
    }
    get UseSequenceCamera()
    {
        return "UseSequenceCamera" === this.CameraMode
    }
    get FollowSequencePlayer()
    {
        return "FollowSequencePlayer" === this.CameraMode
    }
}
exports.EntityControlRuntimeOptions = EntityControlRuntimeOptions;
class PlotConfig
{
    constructor()
    {
        this.DisableInput = !1;
        this.CanSkip = !1;
        this.CanSkipDebug = !1;
        this.CanInteractive = !1;
        this.CanPause = !1;
        this.CameraMode = void 0;
        this.EntityControlOptions = void 0;
        this.AutoPlayState = 0;
        this.AutoPlayStateCache = 0;
        this.PlotLevel = void 0;
        this.SubtitleLevel = void 0;
        this.PlotViewName = void 0;
        this.ShouldSwitchMainRole = !1;
        this.PauseTime = !1;
        this.SkipTalkWhenFighting = !1;
        this.SkipHiddenBlackScreenAtEnd = !1;
        this.IsGmPlayPlotOnce = !1;
        this.IsPreStreaming = !1;
        this.IsSkipConfirmBoxShow = !0;
        this.ActivityGamePlayPlotConfig = void 0;
        this.PlayerSkinId = exports.INVALID_NUM;
        this.OverrideAudioLevel = void 0;
        this.PlotModeUiStyle = void 0
    }
    SetMode(t; e = !1)
    {
        switch (this.SkipHiddenBlackScreenAtEnd = t.DisableAutoFadeOut ?? !1; this.IsGmPlayPlotOnce && (this.IsGmPlayPlotOnce = !1; this.SkipHiddenBlackScreenAtEnd = !1), t.Mode && "ControlEntity" !== t.Mode && (this.EntityControlOptions = void 0), t.Mode)
        {
            case "LevelA":
                this.oRC(t);
                break;
            case "LevelB":
                this.nRC(t);
                break;
            case "LevelC":
            case "Avg":
                this.sRC(t, e);
                break;
            case "LevelD":
                this.aRC(t);
                break;
            case "Prompt":
                this.hRC(t);
                break;
            case "ControlEntity":
                this.r10(t)
        }
        if (this.lRC(t), t.SubtitleStyle) switch (t.SubtitleStyle.Type)
        {
            case IAction_1.ESubtitleStyle.LevelA:
                this.SubtitleLevel = "LevelA";
                break;
            case IAction_1.ESubtitleStyle.NewLevelB:
                this.SubtitleLevel = this.PlotLevel
        }
        else this.SubtitleLevel = this.PlotLevel;
        this.PlayerSkinId = skinMap[t.MainCharacterSkin ?? "Default"];
        this.OverrideAudioLevel = t.OverrideAudioLevel;
        this.PlotModeUiStyle = t.UiStyle, !t.Mode && "ControlEntity" === this.PlotLevel && t.EntityControlConfig && this.fRS(t)
    }
    ResetForPlotLifecycle()
    {
        this.DisableInput = !1;
        this.CanSkip = !1;
        this.CanInteractive = !1;
        this.CanPause = !1;
        this.CameraMode = void 0;
        this.EntityControlOptions = void 0;
        this.AutoPlayState = 0;
        this.PlotLevel = void 0;
        this.SubtitleLevel = void 0;
        this.PlotViewName = void 0;
        this.ShouldSwitchMainRole = !1;
        this.PauseTime = !1;
        this.SkipTalkWhenFighting = !1;
        this.SkipHiddenBlackScreenAtEnd = !1;
        this.IsPreStreaming = !1;
        this.ActivityGamePlayPlotConfig = void 0;
        this.PlayerSkinId = exports.INVALID_NUM;
        this.OverrideAudioLevel = void 0;
        this.PlotModeUiStyle = void 0
    }
    GetPlotViewNameByMode(t)
    {
        if (!t.Mp4Mode) switch (t.Mode)
        {
            case "LevelA":
            case "LevelB":
                return "PlotSubtitleView";
            case "LevelC":
                return t.SystemGameDialogConfigId ? "ActivityGamePlayPlotView" : "PlotView";
            case "LevelD":
                return "LevelD" === t.UiStyle?.Type && "GiantSubtitle" === t.UiStyle.UiStyle?.Type ? "PlotGiantSubtitleView" : "PlotViewHUD";
            case "Avg":
                return "PinballPlotView";
            case "ControlEntity":
                return "PlotViewHUD";
            default:
                return
        }
    }
    lRC(t)
    {
        this.PlotViewName = this.GetPlotViewNameByMode(t)
    }
    oRC(t)
    {
        this.CameraMode = 0;
        this.CanInteractive = !1;
        var e = ModelManager_1.ModelManager.PlotModel.IsTeleportTransitionSeq;
        this.CanSkip = CAN_SKIP && !t.NoSkip && !e || this.CanSkipDebug;
        this.DisableInput = !0;
        this.CanPause = !1;
        this.PlotLevel = "LevelA";
        this.AutoPlayState = 2;
        this.ShouldSwitchMainRole = !1;
        this.PauseTime = !0;
        this.SkipTalkWhenFighting = !1, ControllerHolder_1.ControllerHolder.PlotController.TogglePlotProtect(!0), ControllerHolder_1.ControllerHolder.PlotController.EnableViewControl(!1)
    }
    nRC(t)
    {
        this.CameraMode = 0;
        this.CanInteractive = !0;
        var e = ModelManager_1.ModelManager.PlotModel.IsTeleportTransitionSeq;
        this.CanSkip = CAN_SKIP && !t.NoSkip && !e || this.CanSkipDebug;
        this.DisableInput = !0;
        this.CanPause = !0;
        this.AutoPlayState = this.AutoPlayStateCache;
        this.PlotLevel = "LevelB";
        this.ShouldSwitchMainRole = !1;
        this.PauseTime = !0;
        this.SkipTalkWhenFighting = !1, ControllerHolder_1.ControllerHolder.PlotController.TogglePlotProtect(!0), ControllerHolder_1.ControllerHolder.PlotController.EnableViewControl(!1)
    }
    sRC(t; e = !1)
    {
        void 0 === t.UseFlowCamera ? this.CameraMode = 2 : this.CameraMode = t.UseFlowCamera ? 2 : 1;
        this.CanInteractive = !0;
        this.CanSkip = CAN_SKIP && !t.NoSkip || this.CanSkipDebug;
        this.DisableInput = !0;
        this.CanPause = !e;
        this.AutoPlayState = this.AutoPlayStateCache;
        this.PlotLevel = "LevelC";
        this.ShouldSwitchMainRole = t.IsSwitchMainRole;
        this.PauseTime = !e;
        this.SkipTalkWhenFighting = !1;
        this.ActivityGamePlayPlotConfig = t.SystemGameDialogConfigId, ControllerHolder_1.ControllerHolder.PlotController.TogglePlotProtect(!0), ControllerHolder_1.ControllerHolder.PlotController.EnableViewControl(ControllerHolder_1.ControllerHolder.FlowController.CheckViewControlBeginForC()), ControllerHolder_1.ControllerHolder.PlotController.HideSummonedEntity()
    }
    aRC(t)
    {
        this.CameraMode = 1;
        this.CanInteractive = !1;
        this.CanSkip = !1;
        this.DisableInput = !1;
        this.CanPause = !1;
        this.AutoPlayState = 2;
        this.ShouldSwitchMainRole = !1;
        this.PlotLevel = "LevelD";
        this.PauseTime = !1;
        this.SkipTalkWhenFighting = t.Interruptible;
        this.SkipHiddenBlackScreenAtEnd = !0, ControllerHolder_1.ControllerHolder.PlotController.EnableViewControl(!1)
    }
    hRC(t)
    {
        this.CameraMode = 1;
        this.CanInteractive = !1;
        this.CanSkip = !1;
        this.DisableInput = !1;
        this.CanPause = !1;
        this.AutoPlayState = this.AutoPlayStateCache;
        this.PlotLevel = "Prompt";
        this.PauseTime = !1;
        this.SkipTalkWhenFighting = t.Interruptible;
        this.SkipHiddenBlackScreenAtEnd = !0, ControllerHolder_1.ControllerHolder.PlotController.EnableViewControl(!1)
    }
    r10(t)
    {
        this.fRS(t);
        this.CanInteractive = !1;
        this.CanSkip = !1;
        this.CanPause = !1;
        this.AutoPlayState = 2;
        this.ShouldSwitchMainRole = !1;
        this.PlotLevel = "ControlEntity";
        this.PauseTime = !1;
        this.SkipTalkWhenFighting = !1, ControllerHolder_1.ControllerHolder.PlotController.EnableViewControl(!1)
    }
    fRS(t)
    {
        t = new EntityControlRuntimeOptions(!0, t.EntityControlConfig?.CameraMode, t.EntityControlConfig?.IsControlPlayer ?? !1, t.EntityControlConfig?.HideSkipButton ?? !1);
        this.EntityControlOptions = t;
        this.CameraMode = t.UseSequenceCamera ? 0 : 1;
        this.DisableInput = t.HandlePlayer
    }
}
exports.PlotConfig = PlotConfig;
class OptionReadNode
{
    constructor(t, e)
    {
        this.TalkItemId = t;
        this.OptionIndex = e;
        this.DependencyGroupIndices = []
    }
}
class OptionReadGroup
{
    constructor(t, e)
    {
        this.TalkItem = t;
        this.TalkItemIndex = e;
        this.OptionNodeIndices = []
    }
}
class OptionReadGraph
{
    constructor(t)
    {
        this._R0 = void 0;
        this.fJ = [];
        this.l20 = [];
        this.Y7v = new Map;
        this.z7v = new Map;
        this.J7v = new Map;
        this.Z7v = new Set;
        this._R0 = t
    }
    Init()
    {
        this.e9v();
        this.$K1()
    }
    IsOptionEntryFullyRead(t, e, i, s)
    {
        t = this.t9v(t, e);
        return void 0 !== t && this.i9v(t, i, s, new Set)
    }
    e9v()
    {
        var t = this._R0;
        if (t?.TalkItems)
            for (var [e, i] of t.TalkItems.entries())
                if (this.J7v.set(i.Id, e), i.Options?.length)
                {
                    var s;
                    o = this.fJ.length;
                    r = new OptionReadGroup(i, e);
                    l = (this.fJ.push(r); this.Y7v.set(i.Id, o), new Map);
                    this.z7v.set(i.Id, l);
                    for ([s] of i.Options.entries())
                    {
                        var n = new OptionReadNode(i.Id, s);
                        h = this.l20.length;
                        this.l20.push(n), r.OptionNodeIndices.push(h), l.set(s, h)
                    }
                }
    }
    $K1()
    {
        if (this._R0?.TalkItems.length)
        {
            for (const t of this.r9v([0], new Set)) this.o9v(t, new Set);
            for (let t = 0; t < this.fJ.length; t++) this.o9v(t, new Set)
        }
    }
    o9v(t, e)
    {
        if (!e.has(t) && !this.Z7v.has(t))
        {
            var i = this.fJ[t];
            if (i)
            {
                e.add(t);
                for (const s of i.OptionNodeIndices) this.n9v(s, i, e);
                e.delete(t);
                this.Z7v.add(t)
            }
        }
    }
    n9v(t, e, i)
    {
        var s = this.l20[t];
        t = e.TalkItem.Options?.[s.OptionIndex];
        if (t)
        {
            e = this.PNv(e.TalkItemIndex, t.Actions);
            for (const o of this.r9v(e, i)) s.DependencyGroupIndices.includes(o) || s.DependencyGroupIndices.push(o);
            this.o9v(o, i)
        }
    }
    r9v(t, e)
    {
        for (var i = new Array; s = new Set; o = [...t]; 0 < o.length;)
        {
            var r, l;
            n = o.shift();
            !this._R0 || n < 0 || n >= this._R0.TalkItems.length || s.has(n) || (s.add(n); r = this._R0.TalkItems[n], void 0 !== (l = this.Y7v.get(r.Id)) ? e.has(l) || i.includes(l) || i.push(l) : (l = this.UNv(r.Actions), o.push(...l || this.ANv(n))))
        }
        return i
    }
    PNv(t, e)
    {
        return this.UNv(e) ?? this.ANv(t)
    }
    UNv(t)
    {
        for (const i of t ?? [])
            if (!i.Disabled && !i.EdLocalDisabled) switch (i.Name)
            {
                case "JumpTalk":
                    var e = i.Params.TalkId;
                    e = this.J7v.get(e);
                    return void 0 !== e ? [e] : [];
                case "FinishTalk":
                case "FinishState":
                case "ChangeState":
                    return []
            }
    }
    ANv(t)
    {
        return this._R0 && (t = t + 1) < this._R0.TalkItems.length ? [t] : []
    }
    i9v(t, e, i, s)
    {
        if (!s.has(t))
        {
            var o = this.l20[t];
            if (!o) return !1;
            s.add(t);
            for (const r of o.DependencyGroupIndices)
                if (!this.s9v(r, e, i, s)) return s.delete(t), !1;
            s.delete(t)
        }
        return !0
    }
    s9v(t, e, i, s)
    {
        var o = this.fJ[t];
        if (o)
            for (const n of o.OptionNodeIndices)
            {
                var r = this.l20[n];
                l = o.TalkItem.Options?.[r.OptionIndex];
                if (this.jjv(l, r.OptionIndex, o.TalkItem, i))
                {
                    if (!e.get(r.TalkItemId)?.has(r.OptionIndex)) return !1;
                    if (!this.i9v(n, e, i, s)) return !1
                }
            }
        return !0
    }
    jjv(t, e, i, s)
    {
        return !(!t || t.HiddenOption) && (s(t, e, i) || !!t.OptionLockTip)
    }
    t9v(t, e)
    {
        return this.z7v.get(t)?.get(e)
    }
}
class PlotModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.IsInPlot = !1;
        this.IsInInteraction = !1;
        this.IsBackInteractionAfterFlow = !1;
        this.CurrentInteractEntity = void 0;
        this.PlotStartFrame = 0;
        this.FlowListName = "";
        this.IsServerNotify = !1;
        this.IsAsync = !1;
        this.PlotConfig = new PlotConfig;
        this.PlotResult = new PlotData_1.PlotResultInfo;
        this.TmpPlotResult = new PlotData_1.PlotResultInfo;
        this.qYi = void 0;
        this.PlotPendingList = new Array;
        this.GrayOptionMap = new Map;
        this.a9v = void 0;
        this.CurContext = void 0;
        this.GYi = !1;
        this.NYi = void 0;
        this.jZ = void 0;
        this.WZ = void 0;
        this.bmu = void 0;
        this.OYi = void 0;
        this.PlotTemplate = new PlotTemplate_1.PlotTemplate;
        this.KeepBgAudio = !1;
        this.kYi = !1;
        this.CenterText = new PlotData_1.PlotCenterText;
        this.FYi = !1;
        this.PlotGlobalConfig = new PlotGlobalConfig_1.PlotGlobalConfig;
        this.PlotTextReplacer = new PlotTextReplacer_1.PlotTextReplacer;
        this.PlotWeather = new PlotWeather_1.PlotWeather;
        this.PlotTimeOfDay = new PlotTimeOfDay_1.PlotTimeOfDay;
        this.PlotCleanRange = new PlotCleanRange_1.PlotCleanRange;
        this.PlotProgressSequence = new PlotProgressSequencePlayer_1.PlotProgressSequencePlayer;
        this.PlotAvg = new PlotAvg_1.PlotAvg;
        this.InteractController = void 0;
        this.IsGmCanSkip = !1;
        this.IsMuteAllPlot = !1;
        this.IsBlendProcessing = !1;
        this.IsChangeLevelCToLevelB = !1;
        this.IsFadeIn = !1;
        this.BlackScreenType = void 0;
        this.IsShowingHeadIcon = !1;
        this.PlayFlow = void 0;
        this.HangViewHud = !1;
        this.TranslucentHud = !1;
        this.HasSetRender = !1;
        this.HasSetGameBudget = !1;
        this.CurTalkItem = void 0;
        this.InOptions = !1;
        this.TimeLimitedOptionTag = !1;
        this.EntitySequenceInteractTag = !1;
        this.CurShowTalk = void 0;
        this.GoBattleMaterial = void 0;
        this.InSeamlessFormation = !1;
        this.IsFormationMemoryOptimized = !1;
        this.IsFormationMemoryShrunk = !1;
        this.FormationMemoryNeedMask = !1;
        this.IsTipsViewShowed = !1;
        this.OptionEnable = !0;
        this.InDigitalScreen = !1;
        this.CanClick = !1;
        this.CanControlView = !1;
        this.rHu = !1;
        this.LastPlotColor = exports.INVALID_NUM;
        this.LastPlotAspect = exports.INVALID_NUM;
        this.BlackScreenNowAspect = exports.INVALID_NUM;
        this.BlackScreenLastAspect = exports.INVALID_NUM;
        this.MapPlotLevelSort = new Map([["LevelA", 1], ["LevelB", 2], ["LevelC", 3], ["LevelD", 4], ["Prompt", 5]]);
        this.PlotAspectTransformView = void 0;
        this.HasEnterMovieMode = !1;
        this.HasLoadEventType = !1;
        this.o$C = !0;
        this.SeamlessLockState = !1;
        this.AnsPreloadMark = !1;
        this.IsTeleportTransitionSeq = !1;
        this.OnShowCenterTextFinished = () =>
        {
            this.PlayFlow = void 0, ModelManager_1.ModelManager.TeleportModel.TeleportContext?.CgTeleportCompleted && (ModelManager_1.ModelManager.TeleportModel.TeleportContext.CgTeleportCompleted.SetResult(!0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Teleport", 46, "ModelManager.TeleportModel!.CgTeleportCompleted!.SetResult(true)")
        }
    }
    get ShouldShowDebugInfoOnView()
    {
        return this.o$C && !Info_1.Info.IsBuildShipping
    }
    set ShouldShowDebugInfoOnView(t)
    {
        this.o$C = t
    }
    OnInit()
    {
        return this.PlotConfig.AutoPlayState = 2;
        this.IsInPlot = !1;
        this.IsInInteraction = !1;
        this.IsBackInteractionAfterFlow = !1;
        this.kYi = !1;
        this.SeamlessLockState = !1;
        this.AnsPreloadMark = !1;
        this.PlotGlobalConfig.Init();
        this.PlotWeather.Init();
        this.ResetAudioState();
        this.ShouldShowDebugInfoOnView = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.ShowPlotDebugInfo, !1) ?? !1, !0
    }
    OnClear()
    {
        return this.PlotTextReplacer.Clear();
        this.PlotWeather.Clear();
        this.PlotProgressSequence.Stop();
        this.SeamlessLockState = !1;
        this.AnsPreloadMark = !1, !(this.IsTeleportTransitionSeq = !1)
    }
    CheckCanPlayNow(t)
    {
        if (t.StateActions)
        {
            if (!this.IsInPlot) return !0;
            ("Prompt" === this.PlotConfig.PlotLevel || "Prompt" !== t.PlotLevel) && this.PendingPlot(t) ? "LevelD" !== this.PlotConfig.PlotLevel && "Prompt" !== this.PlotConfig.PlotLevel || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "打断当前DE级剧情", ["Level";
this.PlotConfig.PlotLevel], ["FlowIncId";
this.PlotResult.FlowIncId], ["FlowListName";
this.PlotResult.FlowListName], ["FlowId";
this.PlotResult.FlowId], ["PlotState";
this.PlotResult.StateId]); this.IsServerNotify ? ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("被别的剧情打断当前的D级剧情", !1) : ControllerHolder_1.ControllerHolder.FlowController.FinishFlow("客户端剧情被新的剧情中断")) : this.c3d(t)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[PlotModel.PlotSetupHandle] 无法找到对应剧情状态", ["PlotStateId", t.StateId]);
        return !1
    }
    c3d(t)
    {
        var e, i;
        t.BlockAudio && (t = PlotAudioById_1.configPlotAudioById.GetConfig(t.BlockAudio); e = ExternalSourceSettingById_1.configExternalSourceSettingById.GetConfig(t.ExternalSourceSetting); t = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(t); i = (0, AudioSystem_1.parseAudioEventPath)(e.SubtitleEvent), AudioSystem_1.AudioSystem.PostEvent(i, void 0,
        {
            ExternalSourceName: e.SubtitleSrc,
            ExternalSourceMediaName: t
        }))
    }
    IsInHighLevelPlot()
    {
        return this.IsInPlot && "LevelD" !== this.PlotConfig.PlotLevel && "Prompt" !== this.PlotConfig.PlotLevel
    }
    IsInOverLevel(t)
    {
        var e = this.MapPlotLevelSort.get(this.PlotConfig.PlotLevel);
        t = this.MapPlotLevelSort.get(t);
        return void 0 !== e && void 0 !== t && e < t
    }
    IsInSequencePlot()
    {
        return this.IsInPlot && ("LevelA" === this.PlotConfig.PlotLevel || "LevelB" === this.PlotConfig.PlotLevel)
    }
    IsUseNewSubtitleOption()
    {
        return 0 < GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.SubTitleOption)
    }
    IsUsingNewLevelBStyle()
    {
        return this.IsUseNewSubtitleOption()
    }
    IsNewSubtitleStyleActive()
    {
        var t = this.PlotConfig.PlotViewName;
        return !("PlotView" !== t && "PlotSubtitleView" !== t || "LevelB" !== (t = this.PlotConfig.SubtitleLevel) && "LevelC" !== t) && this.IsUsingNewLevelBStyle()
    }
    PendingPlot(e)
    {
        for (let t = this.PlotPendingList.length - 1; 0 <= t; t--)
        {
            var i = this.PlotPendingList[t];
            if ("Prompt" !== i.PlotLevel && "Prompt" === e.PlotLevel) return !1;
            if ("LevelD" !== i.PlotLevel && "Prompt" !== i.PlotLevel) break;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "缓存队列中的D级剧情被中断/后台播放", ["FlowIncId", i.FlowIncId], ["FlowListName", i.FlowListName], ["FlowId", i.FlowId], ["PlotState", i.StateId], ["IsServer", i.IsServerNotify]), i.IsServerNotify ? (i.IsBackground = !0; i.IsBreakdown = !0) : this.PlotPendingList.pop()
        }
        return this.PlotPendingList.push(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "剧情被缓存", ["FlowIncId", e.FlowIncId], ["FlowListName", e.FlowListName], ["FlowId", e.FlowId], ["PlotState", e.StateId]), !0
    }
    SetPendingPlotState(t, e, i, s)
    {
        for (const o of this.PlotPendingList)
            if (o.FlowIncId === t) return o.IsBackground = i;
        o.IsBreakdown = e;
        o.IsServerEnd = s, !0;
        return !1
    }
    CenterTextTransition(t, e)
    {
        this.FYi === t ? e && e() : (this.FYi = t) ? LevelLoadingController_1.LevelLoadingController.OpenLoading(10, 3, "Plot_CenterTextTransition", () =>
        {
            ControllerHolder_1.ControllerHolder.PlotController.ClearUi(), UiManager_1.UiManager.OpenViewByPlot("PlotTransitionView", void 0, e)
        }, .5) : UiManager_1.UiManager.CloseView("PlotTransitionView", () =>
        {
            LevelLoadingController_1.LevelLoadingController.CloseLoading(10, "Plot_CenterTextTransition", e, .5)
        })
    }
    ShowTalkCenterText(t, e)
    {
        t ? (this.CenterText.Text = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TidTalk); this.CenterText.AudioId = t.PlayVoice ? t.TidTalk : ""; this.CenterText.Config = t.CenterTextConfig; this.CenterText.AutoClose = !0; this.CenterText.TalkAkEvent = t.TalkAkEvent; this.CenterText.TalkEndAkEvent = t.TalkEndAkEvent; this.CenterText.UniversalTone = t.UniversalTone; this.CenterText.Callback = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdatePlotCenterText)) : e()
    }
    ShowCenterText(t, e)
    {
        t && (this.CenterText.Text = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TidCenterText); this.CenterText.AudioId = ""; this.CenterText.Config = t; this.CenterText.AutoClose = !0; this.CenterText.Callback = e, ControllerHolder_1.ControllerHolder.PlotController.HandleShowCenterText(!1))
    }
    ShowCenterTextForTeleport()
    {
        var t;
        this.PlayFlow && (t = ControllerHolder_1.ControllerHolder.PlotController.GetTalkItemsOfCenterTextForTeleport()) && t.TidCenterText && (this.CenterText.Text = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t.TidCenterText); this.CenterText.Config = t; this.CenterText.Callback = this.OnShowCenterTextFinished, ControllerHolder_1.ControllerHolder.PlotController.HandleShowCenterText(!1))
    }
    ApplyPlotConfig(t = !1)
    {
        this.HYi();
        this.jYi();
        this.WYi(t);
        this.KYi();
        this.QYi(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotConfigChanged)
    }
    SetRender(t)
    {
        this.HasSetRender !== t && ((this.HasSetRender = t) ? GameSettingsDeviceRender_1.GameSettingsDeviceRender.SetSequenceFrameRateLimit() : GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancleSequenceFrameRateLimit())
    }
    SetInPlotGameBudget(t)
    {
        this.HasSetGameBudget !== t && (this.HasSetGameBudget = t, GameBudgetInterfaceController_1.GameBudgetInterfaceController.SetPlotMode(t))
    }
    jYi()
    {
        this.PlotTimeOfDay.OnPlotStart(this.PlotConfig.PauseTime)
    }
    IsInTemplate()
    {
        return this.PlotTemplate.IsInTemplate
    }
    FinishTemplate()
    {
        this.PlotTemplate.IsInTemplate && (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "没有配置关闭模板，已做保底处理，请策划修改", ["FlowListName";
this.PlotResult.FlowListName], ["FlowId";
this.PlotResult.FlowId], ["PlotState";
this.PlotResult.StateId]); this.PlotTemplate.EndTemplateNew())
    }
    SetTemplatePlayerTransform(t)
    {
        this.PlotTemplate.IsInTemplate && this.PlotTemplate.SetTemplatePlayerTransform(t)
    }
    StartPlotTemplate(t, e, i)
    {
        this.PlotTemplate.StartTemplateNew(t, e, i)
    }
    SetPlotTemplate(t, e)
    {
        this.PlotTemplate.SetTemplateNew(t).finally(e)
    }
    EndPlotTemplate(t, e)
    {
        this.PlotTemplate.EndTemplateNew(t).finally(e)
    }
    SetActorName(t)
    {
        this.PlotTemplate.IsInTemplate && this.PlotTemplate.SetActorName(t)
    }
    PlayCameraAnim(t)
    {
        this.PlotTemplate.IsInTemplate && 3 === this.PlotConfig.CameraMode && this.PlotTemplate.PlayCameraAnimCompatible(t)
    }
    HYi()
    {
        var t, e;
        "LevelD" !== this.PlotConfig.PlotLevel && "Prompt" !== this.PlotConfig.PlotLevel && Global_1.Global.BaseCharacter && (t = Global_1.Global.BaseCharacter.CharacterActorComponent?.Entity.GetComponent(45), (e = Global_1.Global.BaseCharacter.CharacterActorComponent?.Entity.GetComponent(337)) && (e.CanSkillInterrupt = !1), t?.Valid && t.StopAllSkills("PlotModel.StopMainCharacterSkill"), e) && (e.CanSkillInterrupt = !0)
    }
    KYi()
    {
        InputDistributeController_1.InputDistributeController.RefreshInputTag()
    }
    SwitchCameraMode(t)
    {
        this.PlotConfig.CameraMode = t;
        this.WYi()
    }
    WYi(t = !1)
    {
        if (GlobalData_1.GlobalData.World) switch (this.PlotConfig.CameraMode)
        {
            case 0:
                var e = CameraController_1.CameraController.MainModel.SequenceCamera.GetComponent(10);
                e?.GetIsInCinematic() && !e?.GetIfNeedWaitInPlot() && e.StopSequence();
                break;
            case 1:
                CameraController_1.CameraController.ExitDialogMode(), "LevelD" !== this.PlotConfig.PlotLevel && "Prompt" !== this.PlotConfig.PlotLevel && CameraController_1.CameraController.ExitCameraMode(1, 0, 0, 0);
                break;
            case 2:
                e = ControllerHolder_1.ControllerHolder.FlowController.GetCameraOffsetConfig();
                CameraController_1.CameraController.EnterDialogueMode(ControllerHolder_1.ControllerHolder.FlowController.GetInteractPoint(), t, e?.CenterOffsetPercent, e?.OffsetZ), CameraController_1.CameraController.ExitCameraMode(1, 0, 0, 0);
                break;
            case 3:
                CameraController_1.CameraController.MainModel.SequenceCamera.PlayerComponent.GetIsInCinematic() && CameraController_1.CameraController.MainModel.SequenceCamera.PlayerComponent.StopSequence(), CameraController_1.CameraController.MainModel.SequenceCamera.DisplayComponent.CineCamera.ResetSeqCineCamSetting(), CameraController_1.CameraController.ExitDialogMode(), CameraController_1.CameraController.EnterCameraMode(1, 0, 0, PlotTemplate_1.BEGIN_WAIT_TIME)
        }
    }
    QYi()
    {
        "LevelD" === this.PlotConfig.PlotLevel || "Prompt" === this.PlotConfig.PlotLevel ? this.ResetAudioState() : this.kYi = !0;
        this.PlotConfig.OverrideAudioLevel ? AudioSystem_1.AudioSystem.SetState(AUDIO_STATE_PLOT_LEVEL_GROUP, audioStateOverrideAudioLevel[this.PlotConfig.OverrideAudioLevel]) : this.PlotConfig.PlotLevel && AudioSystem_1.AudioSystem.SetState(AUDIO_STATE_PLOT_LEVEL_GROUP, audioStatePlotLevel[this.PlotConfig.PlotLevel])
    }
    ResetAudioState()
    {
        this.kYi && (this.kYi = !1), AudioSystem_1.AudioSystem.SetState(AUDIO_STATE_PLOT_LEVEL_GROUP, AUDIO_STATE_NOT_PLOT), AudioSystem_1.AudioSystem.PostEvent(PLOT_END_AUDIO_EVENT)
    }
    MarkGrayOption(t, e)
    {
        this.GrayOptionMap.has(t) || this.GrayOptionMap.set(t, new Set);
        t = this.GrayOptionMap.get(t);
        t.has(e) || t.add(e)
    }
    IsOptionGray(t, e)
    {
        return !!this.GrayOptionMap.has(t) && !!this.GrayOptionMap.get(t).has(e)
    }
    ClearOptionReadState()
    {
        this.GrayOptionMap.clear();
        this.a9v = void 0
    }
    ResetOptionReadState(t)
    {
        this.ClearOptionReadState();
        this.a9v = new OptionReadGraph(t);
        this.a9v.Init()
    }
    IsOptionEntryFullyRead(t, e)
    {
        return !!this.a9v?.IsOptionEntryFullyRead(t, e; this.GrayOptionMap, (t, e, i) => this.CheckOptionCondition(t, e, i))
    }
    CheckOptionCondition(t, e, i)
    {
        if (t.HiddenOption) return !1;
        if (!t.PreCondition) return !0;
        let s = !1;
        var o = 13 === this.CurContext?.Type ? this.CurContext.FinalContext : this.CurContext;
        switch (t.PreCondition.Type)
        {
            case "PreOption":
                s = this.YYi(t, i);
                break;
            case "Condition":
                s = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(t.PreCondition.Conditions, void 0, o);
                break;
            case "FirstAppear":
                var r = this.GrayOptionMap.get(i.Id);
                s = !r || !r.has(e)
        }
        return s
    }
    YYi(t, e)
    {
        let i = !0;
        for (const o of t.PreCondition.PreOptions)
        {
            var s = this.GrayOptionMap.get(e.Id);
            i = i && !!s && s.has(o)
        }
        return i
    }
    GetOptionIndex(t, e)
    {
        return (this.CurShowTalk?.TalkItems.find(t => t.Id === e))?.Options?.indexOf(t) ?? -1
    }
    SaveCharacterLockOn()
    {
        var t;
        this.JYi() && (t = Global_1.Global.BaseCharacter.GetEntityIdNoBlueprint(), (EntitySystem_1.EntitySystem.Get(t)?.GetComponent(225))?.HasTag(-1150819426)) && (this.GYi = !0)
    }
    RevertCharacterLockOn()
    {
        this.GYi && (this.GYi = !1; this.JYi()?.EnterLockDirection())
    }
    JYi()
    {
        var t = Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint();
        if (t)
        {
            t = EntitySystem_1.EntitySystem.Get(t)?.GetComponent(36);
            if (t?.Valid) return t
        }
    }
    ClearContext()
    {
        this.CurContext?.Release();
        this.CurContext = void 0
    }
    HandlePlayMontage(t)
    {
        this.qYi || (this.qYi = new PlotMontage_1.PlotMontage);
        this.qYi.StartPlayMontage(t)
    }
    FinishMontage()
    {
        this.qYi && this.qYi.StopAllMontage()
    }
    InitPlotTemplate()
    {
        this.NYi = new Map;
        let t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.FlowTemplateCameraConfigPath);
        PublicUtil_1.PublicUtil.IsUseTempData() || (t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.FlowTemplateCameraConfigPath));
        var e = (0, puerts_1.$ref)("");
        if (UE.KuroStaticLibrary.LoadFileToString(e, t); e = (0, puerts_1.$unref)(e))
            for (const i of JSON.parse(e).List) this.NYi.set(i.Id, i)
    }
    InitMontageConfig()
    {
        this.jZ = new Map;
        let t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.MontageConfigPath);
        PublicUtil_1.PublicUtil.IsUseTempData() || (t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.MontageConfigPath));
        var e = (0, puerts_1.$ref)("");
        if (UE.KuroStaticLibrary.LoadFileToString(e, t); e = (0, puerts_1.$unref)(e))
            for (const i of JSON.parse(e).Montages) this.jZ.set(i.Id, i)
    }
    GetMontageConfig(t; e = !1)
    {
        let i = t;
        if (e && 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() && (i += 1), PublicUtil_1.PublicUtil.UseDbConfig())
        {
            if (this.jZ || (this.jZ = new Map), !this.jZ.get(i))
            {
                t = ConfigManager_1.ConfigManager.PlotMontageConfig.GetPlotMontageConfig(i);
                if (!t) return;
                e = {
                    Id: t.Id,
                    ActionMontage: t.ActionMontage,
                    ExpressionMontage: t.ExpressionMontage,
                    MouthSequence: t.MouthSequence
                };
                this.jZ.set(i, e)
            }
        }
        else this.jZ || this.InitMontageConfig();
        return this.jZ.get(i)
    }
    QZ()
    {
        this.WZ = new Map;
        let t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.AbpMontageConfigPath);
        PublicUtil_1.PublicUtil.IsUseTempData() || (t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.AbpMontageConfigPath));
        var e = (0, puerts_1.$ref)("");
        if (UE.KuroStaticLibrary.LoadFileToString(e, t); e = (0, puerts_1.$unref)(e))
            for (const i of JSON.parse(e).Montages) this.WZ.set(i.Id, i)
    }
    GetAbpMontageConfig(t; e = !1)
    {
        e = e && 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender();
        if (!PublicUtil_1.PublicUtil.UseDbConfig())
        {
            this.WZ || this.QZ();
            const s = this.WZ.get(t);
            return s ?
            {
                ...s,
                ActionMontage: e && !StringUtils_1.StringUtils.IsEmpty(s.MaleVariant) ? s.MaleVariant : s.ActionMontage
            } : void 0
        }
        if (this.WZ || (this.WZ = new Map), !this.WZ.get(t))
        {
            var i = ConfigManager_1.ConfigManager.PlotMontageConfig.GetPlotAbpMontageConfig(t);
            if (!i) return;
            const s = {
                Id: i.Id,
                ActionMontage: i.Montage,
                ExpressionMontage: "",
                MouthSequence: "",
                InitState: i.InitState,
                EndState: i.EndState,
                DisableBlinkCurve: i.DisableBlinkCurve,
                MaleVariant: i.MaleVariant
            };
            this.WZ.set(t, s)
        }
        const s = this.WZ.get(t);
        return s ?
        {
            ...s,
            ActionMontage: e && !StringUtils_1.StringUtils.IsEmpty(s.MaleVariant) ? s.MaleVariant : s.ActionMontage
        } : void 0
    }
    Rmu()
    {
        this.bmu = new Map;
        let t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.AbpStateConfigPath);
        PublicUtil_1.PublicUtil.IsUseTempData() || (t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.AbpStateConfigPath));
        var e = (0, puerts_1.$ref)("");
        if (UE.KuroStaticLibrary.LoadFileToString(e, t); e = (0, puerts_1.$unref)(e))
            for (const i of JSON.parse(e)) this.bmu.set(i.Abp, i)
    }
    GetAbpStateConfig(t)
    {
        if (PublicUtil_1.PublicUtil.UseDbConfig())
        {
            if (this.bmu || (this.bmu = new Map), !this.bmu.get(t))
            {
                var e = ConfigManager_1.ConfigManager.PlotMontageConfig.GetAbpStateConfig(t);
                if (!e) return;
                e = {
                    Abp: e.Abp,
                    State1: e.State1,
                    State2: e.State2
                };
                this.bmu.set(t, e)
            }
        }
        else this.bmu || this.Rmu();
        return this.bmu.get(t)
    }
    zYi()
    {
        this.OYi = new Map;
        let t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.AbpOverlayMontageConfigPath);
        PublicUtil_1.PublicUtil.IsUseTempData() || (t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfigTemp.AbpOverlayMontageConfigPath));
        var e = (0, puerts_1.$ref)("");
        if (UE.KuroStaticLibrary.LoadFileToString(e, t); e = (0, puerts_1.$unref)(e))
            for (const i of JSON.parse(e).Montages) this.OYi.set(i.Id, i)
    }
    GetOverlayAbpMontageConfig(t; e = !1)
    {
        e = e && 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender();
        if (!PublicUtil_1.PublicUtil.UseDbConfig())
        {
            this.OYi || this.zYi();
            const s = this.OYi.get(t);
            return e && s ? ((i = {
                ...s
            }).ActionMontage = StringUtils_1.StringUtils.IsEmpty(s.MaleVariant) ? s.ActionMontage : s.MaleVariant, i) : s
        }
        if (this.OYi || (this.OYi = new Map), !this.OYi.get(t))
        {
            var i = ConfigManager_1.ConfigManager.PlotMontageConfig.GetOverlayAbpMontageConfig(t);
            if (!i) return;
            const s = {
                Id: i.Id,
                ActionMontage: i.Montage,
                ExpressionMontage: "",
                MouthSequence: "",
                MaleVariant: i.MaleVariant
            };
            this.OYi.set(t, s)
        }
        const s = this.OYi.get(t);
        return e && s ? ((i = {
            ...s
        }).ActionMontage = StringUtils_1.StringUtils.IsEmpty(s.MaleVariant) ? s.ActionMontage : s.MaleVariant, i) : s
    }
    GetPlotTemplateConfig(t)
    {
        if (PublicUtil_1.PublicUtil.UseDbConfig())
        {
            if (this.NYi || (this.NYi = new Map), !this.NYi.get(t))
            {
                var e = ConfigManager_1.ConfigManager.CameraTemplateConfig.GetCameraTemplateConfig(t);
                if (!e) return;
                e = {
                    Id: e.Id,
                    Name: e.Name,
                    Amount: e.Amount,
                    Enable: e.Enable,
                    Template: e.Template,
                    CameraType: e.CameraType,
                    ActorDataArray: JSON.parse(e.ActorDataArray),
                    CameraData: JSON.parse(e.CameraData)
                };
                this.NYi.set(t, e)
            }
        }
        else this.NYi || this.InitPlotTemplate();
        return this.NYi.get(t)
    }
    UpdateLastViewControl()
    {
        this.rHu = this.CanControlView
    }
    GetLastViewControl()
    {
        return this.rHu
    }
}
exports.PlotModel = PlotModel;
//# sourceMappingURL=PlotModel.js.map
