"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteDragContext = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
QteDefine_1 = require("../QteDefine");
CommonQteContextBase_1 = require("./CommonQteContextBase");
DEGREE_90_RAD = .5 * Math.PI;
DEGREE_270_RAD = -.5 * Math.PI;
SUISUI_LEFT_PROGRESS = 0;
SUISUI_CENTER_PROGRESS = .5;
SUISUI_RIGHT_PROGRESS = 1;
class CommonQteDragContext extends CommonQteContextBase_1.CommonQteContextBase
{
    constructor()
    {
        super();
        this.s7 = 0;
        this.wco = 0;
        this.fgt = 0;
        this.UZu = 0;
        this.ISm = 0;
        this.PreResult = void 0;
        this.IsCheckByRealInput = !1;
        this.LerpSpeedInProgress = -1;
        this.ProgressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.RegressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.Type = 3
    }
    OnSetConfig(t)
    {
        var e = t.BaseConfig.DragConfig;
        this.IsCheckByRealInput = t.BaseConfig.DragConfig.CheckByRealTimeInput;
        this.fgt = e.Direction * MathUtils_1.MathUtils.DegToRad;
        this.UZu = e.ToleranceAngle * MathUtils_1.MathUtils.DegToRad + MathUtils_1.MathUtils.SmallNumber;
        let i = 0;
        this.ISm = 0;
        5 === e.ViewType ? i = e.DragLength : this.oVS(e.ViewType) ? i = e.SlideLength : 6 === e.ViewType && (this.s7 = SUISUI_CENTER_PROGRESS; this.ISm = SUISUI_CENTER_PROGRESS; i = e.IsLeftSuccess ? e.LeftSlideLength : e.RightSlideLength), 0 < i && 0 < e.LerpSpeed ? (t = 6 === e.ViewType ? SUISUI_CENTER_PROGRESS : 1; this.LerpSpeedInProgress = e.LerpSpeed * t / i / CommonDefine_1.MILLIONSECOND_PER_SECOND) : this.LerpSpeedInProgress = -1
    }
    oVS(t)
    {
        return 2 === t || 3 === t || 7 === t || 8 === t || 9 === t
    }
    OnGetAction()
    {
        var t;
        if (this.Config) return 0 === this.Config.BaseConfig.DragConfig.ViewType ? "Ui右摇杆" : (t = 0 < (t = this.Config.BaseConfig.DragConfig.UIConfig).ActionId ? t.ActionId : t.Action, CommonQteContextBase_1.CommonQteContextBase.GetQteActionNameByActionId(t; this.QteId))
    }
    OnGetUiConfig()
    {
        if (this.Config) return this.Config.BaseConfig.DragConfig
    }
    GetUiButtonConfig()
    {
        if (this.Config) return this.Config.BaseConfig.DragConfig.UIConfig
    }
    OnResponse()
    {
        this.Config && this.IsPending() && (ControllerHolder_1.ControllerHolder.CommonQteController.PlayExtraEffect(this.HandleId); this.AudioHandle && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this.AudioHandle); this.AudioHandle = 0); this.AudioHandle = ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(this.Config.AudioConfig.AudioEventResponse; this.UiActor))
    }
    OnResponseEnd()
    {
        this.Config && (ControllerHolder_1.ControllerHolder.CommonQteController.StopExtraEffect(this.HandleId); this.AudioHandle && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this.AudioHandle); this.AudioHandle = 0); this.IsPending()) && (this.AudioHandle = ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(this.Config.AudioConfig.AudioEventResponseEnd; this.UiActor))
    }
    OnUpdateTime(t)
    {
        this.Config ? (this.PassTime += t; t = this.GetProgress(); this.IsPending() && (AudioSystem_1.AudioSystem.SetRtpcValue(QteDefine_1.QTE_PROGRESS_RTPC; this.GetProgress(),
        {
            Actor: this.UiActor
        }), t > this.ISm ? (this.RegressAudioHandle !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this.RegressAudioHandle); this.RegressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE); this.ProgressAudioHandle === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && this.Config.AudioConfig.AudioEventProgress && (this.ProgressAudioHandle = ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(this.Config.AudioConfig.AudioEventProgress; this.UiActor), ControllerHolder_1.ControllerHolder.CommonQteController.SeekAudio(t; this.Config.AudioConfig.AudioEventProgress; this.UiActor; this.ProgressAudioHandle))) : t < this.ISm && (this.ProgressAudioHandle !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this.ProgressAudioHandle); this.ProgressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE); this.RegressAudioHandle === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && this.Config.AudioConfig.AudioEventRegress && (this.RegressAudioHandle = ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(this.Config.AudioConfig.AudioEventRegress; this.UiActor), ControllerHolder_1.ControllerHolder.CommonQteController.SeekAudio(t; this.Config.AudioConfig.AudioEventRegress; this.UiActor; this.RegressAudioHandle)); 0 === t) && ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(this.Config.AudioConfig.AudioEventReset; this.UiActor)); this.ISm = t, !this.IsPermanent && this.PassTime > this.Duration && this.QteFail()) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "Context中获取不到Config", ["QteId";
this.QteId]), ControllerHolder_1.ControllerHolder.CommonQteController.StopCurrentQte())
    }
    CheckQteConditionMatch()
    {
        return !0 === this.PreResult || this.CheckDragComplete(this.s7; this.wco)
    }
    SetPreResult(t)
    {
        this.PreResult = t
    }
    OnQteSuccess()
    {
        this.StopQteAudio()
    }
    OnQteFail()
    {
        this.StopQteAudio()
    }
    StopMoveAudioAndSyncProgress()
    {
        this.StopQteAudio();
        this.ISm = this.GetProgress()
    }
    StopQteAudio()
    {
        this.ProgressAudioHandle !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this.ProgressAudioHandle; this.Config.AudioConfig.AudioEventProgressFadeOutTime); this.ProgressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE);
        this.RegressAudioHandle !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this.RegressAudioHandle; this.Config.AudioConfig.AudioEventRegressFadeOutTime); this.RegressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE)
    }
    CheckDragComplete(t, e)
    {
        var i = this.Config?.BaseConfig.DragConfig;
        if (i)
            if (9 === i.ViewType)
            {
                if (t >= i.SlideLength) return !0
            }
        else if (0 === i.ViewType)
        {
            if (t >= i.SlideLength && this.nVS(e; this.fgt) <= this.UZu) return !0
        }
        else if (2 === i.ViewType)
        {
            if (t >= i.SlideLength && Math.abs(e - DEGREE_90_RAD) <= this.UZu) return !0
        }
        else if (3 === i.ViewType || 8 === i.ViewType)
        {
            if (t >= i.SlideLength && Math.abs(e - DEGREE_270_RAD) <= this.UZu) return !0
        }
        else if (7 === i.ViewType)
        {
            if (t >= i.SlideLength && Math.abs(e) <= this.UZu) return !0
        }
        else if (4 === i.ViewType)
        {
            if (Math.abs(e - DEGREE_90_RAD) <= this.UZu) return !0
        }
        else if (5 === i.ViewType)
        {
            if (1 <= t) return !0
        }
        else if (6 === i.ViewType) return i.IsLeftSuccess ? 0 < i.LeftSlideLength && t <= SUISUI_LEFT_PROGRESS : 0 < i.RightSlideLength && t >= SUISUI_RIGHT_PROGRESS;
        return !1
    }
    nVS(t, e)
    {
        t -= e;
        return Math.abs(Math.atan2(Math.sin(t), Math.cos(t)))
    }
    CheckDragFail(t)
    {
        var e = this.Config?.BaseConfig.DragConfig;
        return !(!e || 6 !== e.ViewType) && (e.IsLeftSuccess ? 0 < e.RightSlideLength && t >= SUISUI_RIGHT_PROGRESS : 0 < e.LeftSlideLength && t <= SUISUI_LEFT_PROGRESS)
    }
    GetSequenceResultProgress(t)
    {
        var e = this.Config?.BaseConfig.DragConfig;
        return 6 === e?.ViewType ? (t ? e.IsLeftSuccess : !e.IsLeftSuccess) ? SUISUI_LEFT_PROGRESS : SUISUI_RIGHT_PROGRESS : 1
    }
    GetSequenceResultLerpSpeedInProgress(t)
    {
        var e = this.Config?.BaseConfig.DragConfig;
        return 6 !== e?.ViewType ? this.LerpSpeedInProgress : 0 < (t = (t ? e.IsLeftSuccess : !e.IsLeftSuccess) ? e.LeftSlideLength : e.RightSlideLength) && 0 < e.LerpSpeed ? e.LerpSpeed * SUISUI_CENTER_PROGRESS / t / CommonDefine_1.MILLIONSECOND_PER_SECOND : -1
    }
    GetProgress()
    {
        var t = this.Config?.BaseConfig.DragConfig;
        return t ? this.oVS(t.ViewType) ? this.s7 / t.SlideLength : 4 === t.ViewType ? this.wco / DEGREE_90_RAD : 5 === t.ViewType || 6 === t.ViewType ? this.s7 : 0 : 0
    }
    SetDraggingInfo(t, e)
    {
        this.s7 = t;
        this.wco = e;
        this.CheckQteConditionAndDoSuccess()
    }
    IsAttachToActor()
    {
        return !!this.Config?.BaseConfig.DragConfig.IsAttachToActor
    }
    GetAttachConfig()
    {
        return this.Config?.BaseConfig.DragConfig.AttachConfig
    }
}
exports.CommonQteDragContext = CommonQteDragContext;
//# sourceMappingURL=CommonQteDragContext.js.map
