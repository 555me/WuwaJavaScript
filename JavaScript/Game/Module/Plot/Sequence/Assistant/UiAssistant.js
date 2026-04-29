"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiAssistant = exports.ESequenceEventName = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Queue_1 = require("../../../../../Core/Container/Queue"),
    Event_1 = require("../../../../../Core/Event/Event"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    PlotSubtitleView_1 = require("../../../Sequence/Subtitle/PlotSubtitleView"),
    PlotController_1 = require("../../PlotController"),
    SequenceQteManager_1 = require("../Qte/SequenceQteManager"),
    SequenceController_1 = require("../SequenceController"),
    SequenceDefine_1 = require("../SequenceDefine"),
    SeqBaseAssistant_1 = require("./SeqBaseAssistant"),
    EVENT_SUCCESS = "plot_seq_qte_success",
    EVENT_FAIL = "plot_seq_qte_timeout",
    SUBTITLE_ACTION_PAUSE = "Action",
    OPTION_ACTION_PAUSE = "Option";
var ESequenceEventName;
! function(e) {
    e[e.UpdateSeqSubtitle = 0] = "UpdateSeqSubtitle", e[e.HandlePlotOptionSelected = 1] = "HandlePlotOptionSelected", e[e.HandleSeqSubtitleEnd = 2] = "HandleSeqSubtitleEnd", e[e.HandleSubSequenceStop = 3] = "HandleSubSequenceStop", e[e.HandleIndependentSeqAudio = 4] = "HandleIndependentSeqAudio"
}(ESequenceEventName = exports.ESequenceEventName || (exports.ESequenceEventName = {}));
class CacheDialogueData {
    constructor(e, t, o, r, i, l, n, s) {
        this.Show = e, this.DialogueId = t, this.GuardTime = o, this.AudioDelay = r, this.AudioTransitionDuration = i, this.LanguageAudio = l, this.AutoPlayDelay = n, this.UnisonIdList = s
    }
}
class QteManger {
    constructor() {
        this.fkl = new Map, this.$El = e => {
            ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnQteExecute(this.fkl.get(e.HandleId), !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[FlowSequence][PlotQte] Sequence Qte 结束：成功", ["handleId", e.HandleId]), AudioSystem_1.AudioSystem.PostEvent(EVENT_SUCCESS), this.Ut1(e)
        }, this.XEl = e => {
            ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnQteExecute(this.fkl.get(e.HandleId), !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[FlowSequence][PlotQte] Sequence Qte 结束：失败", ["handleId", e.HandleId]), AudioSystem_1.AudioSystem.PostEvent(EVENT_FAIL), this.Ut1(e)
        }
    }
    HandlePlotQte(e) {
        if (0 < this.fkl.size) {
            for (const i of this.fkl.keys()) ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[FlowSequence][PlotQte] sequence qte 重叠", ["fail handle id", i]);
            this.fkl.clear()
        }
        var t, o, r = ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnQteStart(e.Id);
        ModelManager_1.ModelManager.SequenceModel.IsMuteAllQte || ModelManager_1.ModelManager.SequenceModel.MuteQteList.has(r) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[FlowSequence][PlotQte] GM跳过QTE", ["QteId", r]), ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnQteExecute(e.Id, !0)) : (t = ControllerHolder_1.ControllerHolder.CommonQteController.StartQte(r, this.$El, this.XEl, 2)) ? (o = t.Config?.BaseConfig.TimeDilation ?? 1, ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.SequencePlayer?.SetPlayRate(o), ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.EnableInteractPlot, !1, !0, QteManger.N0p), this.fkl.set(t.HandleId, e.Id), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "[FlowSequence][PlotQte] Sequence Qte 开始", ["talkId", e.Id], ["QteId", r], ["handleId", t.HandleId])) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, "[FlowSequence][PlotQte] Sequence Qte 失败", ["QteId", r])
    }
    HandlePlotQteEnd(e) {
        ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnQteEnd(e)
    }
    StopQte() {
        for (const e of this.fkl.keys()) ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(e);
        this.fkl.clear()
    }
    Ut1(e) {
        ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.SequencePlayer?.SetPlayRate(1), AudioSystem_1.AudioSystem.SetRtpcValue("plot_seq_qte_time_scale", 1), ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.EnableInteractPlot, !0, !0, QteManger.N0p), this.fkl.delete(e.HandleId)
    }
}
QteManger.N0p = "PlotQte";
class UiAssistant extends SeqBaseAssistant_1.SeqBaseAssistant {
    constructor() {
        super(...arguments), this.Event = new Event_1.Event(ESequenceEventName, 8), this.qio = new Queue_1.Queue, this.Gio = !1, this.vkl = new QteManger, this.itd = new SequenceQteManager_1.SequenceQteManager, this.bZe = e => {
            this.Promise?.SetResult(e), this.Promise = void 0
        }, this.OnQteStart = e => {
            this.itd.StartSequenceQte(e)
        }, this.OnQteAnimEnd = e => {
            this.itd.OnSequenceAnimFinished(e)
        }, this.OnShowDialogue = (e, t, o, r, i, l, n, s) => {
            3 === this.Model.State && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "字幕事件触发", ["bShow", e], ["id", t], ["language", l]), o = o / SequenceDefine_1.FRAME_PER_MILLISECOND, this.qio.Push(new CacheDialogueData(e, t, o, r, i, l, n, s)))
        }
    }
    get std() {
        return this.itd.PendingOptionResult
    }
    async LoadPromise() {
        return ModelManager_1.ModelManager.SequenceModel.SkipUiWaiting ? (ControllerHolder_1.ControllerHolder.PlotController.CreateAspectTransformView(), !0) : (this.Promise = new CustomPromise_1.CustomPromise, ControllerHolder_1.ControllerHolder.PlotController.WaitViewCallback(this.bZe), this.Promise && await this.Promise.Promise, this.Model.IsSeamless && await ControllerHolder_1.ControllerHolder.PlotController.CreateAspectTransformView(), UiManager_1.UiManager.IsViewShow("PlotSubtitleView"))
    }
    PreAllPlay() {
        if (this.Model.IsSubtitleUiUse && this.Nio(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlotDoingTextShow, this.Model.SequenceData.标识为演出制作中), 0 === this.Model.GetType()) switch (LanguageSystem_1.LanguageSystem.PackageAudio) {
            case "zh":
                this.Model.CurLanguageAudio = 1;
                break;
            case "ja":
                this.Model.CurLanguageAudio = 3;
                break;
            case "ko":
                this.Model.CurLanguageAudio = 4;
                break;
            case "en":
                this.Model.CurLanguageAudio = 2;
                break;
            default:
                this.Model.CurLanguageAudio = 0
        } else this.Model.CurLanguageAudio = 0;
        this.itd.Init()
    }
    EachStop() {
        this.Event.Emit(ESequenceEventName.HandleSubSequenceStop)
    }
    AllStop() {
        this.Model.GetLastFadeEnd() && (ModelManager_1.ModelManager.PlotModel.IsFadeIn = !0, ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "Plot_LastFadeEnd", void 0, 0, ControllerHolder_1.ControllerHolder.LevelLoadingController.CameraFade.ColorSearch()))
    }
    End() {
        this.Model.IsSubtitleUiUse && this.Oio(), ControllerHolder_1.ControllerHolder.PlotController.RemoveViewCallback(this.bZe), this.vkl.StopQte(), this.itd.Clear(), this.Promise && (this.Promise.SetResult(!1), this.Promise = void 0), ControllerHolder_1.ControllerHolder.CommonQteController.ClearPreloadQteRes(), this.Model.IsSeamless || ControllerHolder_1.ControllerHolder.PlotController.RemoveAspectTransformView()
    }
    Nio() {
        var e, t;
        this.Gio || (this.Gio = !0, t = (e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.MovieSceneDialogueSubsystem.StaticClass())).GetQteManager(), e.OnShowDialogueWithUnison.Add(this.OnShowDialogue), t.OnQteStart.Add(this.OnQteStart), t.OnQteAnimEnd.Add(this.OnQteAnimEnd))
    }
    Oio() {
        var e, t;
        this.Gio && (this.Gio = !1, t = (e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.MovieSceneDialogueSubsystem.StaticClass())).GetQteManager(), e.OnShowDialogueWithUnison.Remove(this.OnShowDialogue), t.OnQteStart.Remove(this.OnQteStart), t.OnQteAnimEnd.Remove(this.OnQteAnimEnd))
    }
    TriggerAllSubtitle() {
        if (!this.Model.IsPaused)
            for (; 0 < this.qio.Size;) {
                var e = this.qio.Pop();
                e && this.kio(e?.Show, e?.DialogueId, e?.GuardTime, e?.AudioDelay, e?.AudioTransitionDuration, e?.LanguageAudio, e?.AutoPlayDelay, e?.UnisonIdList)
            }
    }
    kio(e, t, o, r, i, l, n, s) {
        0 !== l && l !== this.Model.CurLanguageAudio || (e ? this.Fio(t, o, r, i, n, s) : this.Vio(t))
    }
    Fio(e, t, o, r, i, l) {
        if ("None" !== e) {
            var e = parseInt(e),
                n = ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.CreateSubtitleFromTalkItem(e);
            if (n)
                if (this.std.has(n.Id)) ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnSubtitleStart(n.Id);
                else switch (n.Type) {
                    case "QTE":
                        this.vkl.HandlePlotQte(n);
                        break;
                    case "NoTextItem":
                        this.Skl(n);
                        break;
                    default:
                        this.HandlePlotSubtitle(n, t, o, r, i, l)
                }
        }
    }
    Vio(e) {
        if ("None" !== e) {
            var t, o = parseInt(e),
                e = ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.CreateSubtitleFromTalkItem(o);
            if (e)
                if (this.std.has(e.Id)) t = this.std.get(e.Id), ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnSubtitleEnd(e.Id), ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnSelectOption(t);
                else switch (e.Type) {
                    case "QTE":
                        this.vkl.HandlePlotQteEnd(o);
                        break;
                    case "NoTextItem":
                        this.Mkl(o);
                        break;
                    default:
                        this.HandlePlotSubtitleEnd(o)
                }
        }
    }
    Hio() {
        this.Model.DefaultGuardTime = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.GuardTime, this.Model.DefaultAudioDelay = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.AudioDelay, this.Model.DefaultAudioTransitionDuration = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.AudioTransitionDuration, this.Model.IsSubtitleConfigInit = !0
    }
    HandlePlotSubtitle(e, t, o, r, i, l) {
        this.Model.IsSubtitleConfigInit || this.Hio(), this.Model.CurSubtitle.Subtitles = e, this.Model.CurSubtitle.GuardTime = t < 0 ? 0 : 0 === t ? this.Model.DefaultGuardTime * TimeUtil_1.TimeUtil.InverseMillisecond : t, this.Model.CurSubtitle.AudioDelay = o < 0 ? 0 : 0 === o ? this.Model.DefaultAudioDelay * TimeUtil_1.TimeUtil.InverseMillisecond : o, this.Model.CurSubtitle.AudioTransitionDuration = r < 0 ? 0 : 0 === r ? this.Model.DefaultAudioTransitionDuration * TimeUtil_1.TimeUtil.InverseMillisecond : r, this.Model.CurSubtitle.AutoPlayDelay = i <= 0 ? 0 : i * TimeUtil_1.TimeUtil.InverseMillisecond;
        var n = this.Model.CurSubtitle;
        if (ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.OnUpdateSubtitle(n.Subtitles), ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnSubtitleStart(n.Subtitles.Id), this.Event.Emit(ESequenceEventName.UpdateSeqSubtitle, n), n.Subtitles?.PlayVoice) {
            e = n.Subtitles;
            if ("InnerVoice" !== e.Style?.Type && !e.NoMouthAnim) {
                var s = [n.Subtitles.WhoId];
                if (l)
                    for (let e = 0; e < l.Num(); e++) l.Get(e) !== n.Subtitles.WhoId && s.push(l.Get(e));
                SequenceController_1.SequenceController.TryApplyMouthAnim(n.Subtitles.PlotLineKey, s)
            }
        }
    }
    async HandlePlotSubtitleEnd(e, t = !1) {
        var o;
        ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnSubtitleEnd(e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "结束字幕"), ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.OnSubmitSubtitle(), (o = ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.SubtitleActionPromise?.Promise) ? (ControllerHolder_1.ControllerHolder.SequenceController.PauseSequence(SUBTITLE_ACTION_PAUSE), this.Event.Emit(ESequenceEventName.HandleSeqSubtitleEnd, e, t), await o, this.Model.IsPlaying && ControllerHolder_1.ControllerHolder.SequenceController.ResumeSequence(SUBTITLE_ACTION_PAUSE)) : this.Event.Emit(ESequenceEventName.HandleSeqSubtitleEnd, e, t))
    }
    async HandleSelectedOption(e, t) {
        this.HandlePlotSubtitleEnd(t, !0), ControllerHolder_1.ControllerHolder.SequenceController.PauseSequence(OPTION_ACTION_PAUSE), this.Event.Emit(ESequenceEventName.HandlePlotOptionSelected, e);
        var t = ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.SubtitleActionPromise?.Promise;
        t && await t, this.Model.IsPlaying && (ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnSelectOption(e), (t = ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OptionActionPromise?.Promise) && await t, this.Model.IsPlaying) && ControllerHolder_1.ControllerHolder.SequenceController.ResumeSequence(OPTION_ACTION_PAUSE)
    }
    Skl(e) {
        ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnSubtitleStart(e.Id)
    }
    Mkl(e) {
        ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.OnSubtitleEnd(e)
    }
    async svc() {
        var t = ControllerHolder_1.ControllerHolder.FlowController.FlowSequence.GetAllQte(),
            o = this.Model.SequenceData?.GeneratedData?.QteId;
        if (o && 0 < o.Num())
            for (let e = 0; e < o.Num(); e++) {
                var r = o.Get(e);
                t.push(r)
            }
        ModelManager_1.ModelManager.PreloadModelNew.PlotUiAssetManager.HasPreloadQte(t) || await ControllerHolder_1.ControllerHolder.CommonQteController.PreloadQteRes(t)
    }
    PreloadUi(e) {
        var t, o = ModelManager_1.ModelManager.PlotModel.PlotResult.FormatId,
            r = () => {
                e.SetResult(!0)
            },
            i = PlotController_1.PlotController.GetCurrentViewName();
        !i || !this.Model.SequenceData?.GeneratedData?.PreloadUiArray || this.Model.SequenceData?.GeneratedData?.PreloadUiArray?.Num() <= 0 ? r() : (t = [], ModelManager_1.ModelManager.PreloadModelNew.PlotUiAssetManager.IsLoading(o) ? t.push(ModelManager_1.ModelManager.PreloadModelNew.PlotUiAssetManager.WaitForPlotUiAsset(o)) : (t.push(this.svc()), (o = UiManager_1.UiManager.GetViewByName(i)) && o instanceof PlotSubtitleView_1.PlotSubtitleView && t.push(o.PreloadOpenBackgroundUi(this.Model.SequenceData?.GeneratedData?.PreloadUiArray))), ModelManager_1.ModelManager.SequenceModel.SkipUiWaiting ? (Promise.all(t), r()) : Promise.all(t).then(r))
    }
}
exports.UiAssistant = UiAssistant;
//# sourceMappingURL=UiAssistant.js.map