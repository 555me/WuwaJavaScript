"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteDragContext = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    QteDefine_1 = require("../QteDefine"),
    CommonQteContextBase_1 = require("./CommonQteContextBase"),
    DEGREE_90_RAD = .5 * Math.PI,
    DEGREE_270_RAD = -.5 * Math.PI;
class CommonQteDragContext extends CommonQteContextBase_1.CommonQteContextBase {
    constructor() {
        super(), this.s7 = 0, this.wco = 0, this.fgt = 0, this.UZu = 0, this.ISm = 0, this.IsPreSuccess = !1,
            this.LerpSpeedInProgress = -1, this.ProgressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE,
            this.RegressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.Type = 3
    }
    OnSetConfig(t) {
        var i = t.BaseConfig.DragConfig;
        this.fgt = i.Direction * MathUtils_1.MathUtils.DegToRad, this.UZu = i.ToleranceAngle * MathUtils_1
            .MathUtils.DegToRad + MathUtils_1.MathUtils.SmallNumber;
        let e = 0;
        5 === t.BaseConfig.DragConfig.ViewType ? e = i.DragLength : 2 !== t.BaseConfig.DragConfig.ViewType &&
            3 !== t.BaseConfig.DragConfig.ViewType || (e = i.SlideLength), 0 < e && 0 < i.LerpSpeed ? this
            .LerpSpeedInProgress = i.LerpSpeed / e / CommonDefine_1.MILLIONSECOND_PER_SECOND : this
            .LerpSpeedInProgress = -1
    }
    OnGetAction() {
        var t;
        if (this.Config) return 0 === this.Config.BaseConfig.DragConfig.ViewType ? "Ui右摇杆" : (t = 0 < (t = this
                .Config.BaseConfig.DragConfig.UIConfig)
            .ActionId ? t.ActionId : t.Action, CommonQteContextBase_1.CommonQteContextBase
            .GetQteActionNameByActionId(t, this.QteId))
    }
    OnGetUiConfig() {
        if (this.Config) return this.Config.BaseConfig.DragConfig
    }
    OnResponse() {
        this.Config && this.IsPending() && (ControllerHolder_1.ControllerHolder.CommonQteController
            .PlayExtraEffect(this.HandleId), this.AudioHandle && (ControllerHolder_1.ControllerHolder
                .CommonQteController.StopQteAudio(this.AudioHandle), this.AudioHandle = 0), this
            .AudioHandle = ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(this.Config
                .AudioConfig.AudioEventResponse, this.UiActor))
    }
    OnResponseEnd() {
        this.Config && (ControllerHolder_1.ControllerHolder.CommonQteController.StopExtraEffect(this.HandleId),
            this.AudioHandle && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this
                .AudioHandle), this.AudioHandle = 0), this.IsPending()) && (this.AudioHandle =
            ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(this.Config.AudioConfig
                .AudioEventResponseEnd, this.UiActor))
    }
    OnUpdateTime(t) {
        this.Config ? (this.PassTime += t, t = this.GetProgress(), this.IsPending() && (AudioSystem_1
                .AudioSystem.SetRtpcValue(QteDefine_1.QTE_PROGRESS_RTPC, this.GetProgress(), {
                    Actor: this.UiActor
                }), t > this.ISm ? (this.RegressAudioHandle !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (
                        ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this
                            .RegressAudioHandle), this.RegressAudioHandle = AudioSystem_1
                        .INVALID_AUDIO_EVENT_VALUE), this.ProgressAudioHandle === AudioSystem_1
                    .INVALID_AUDIO_EVENT_VALUE && this.Config.AudioConfig.AudioEventProgress && (this
                        .ProgressAudioHandle = ControllerHolder_1.ControllerHolder.CommonQteController
                        .PlayQteAudio(this.Config.AudioConfig.AudioEventProgress, this.UiActor),
                        ControllerHolder_1.ControllerHolder.CommonQteController.SeekAudio(t, this.Config
                            .AudioConfig.AudioEventProgress, this.UiActor, this.ProgressAudioHandle))) : t <
                this.ISm && (this.ProgressAudioHandle !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (
                        ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this
                            .ProgressAudioHandle), this.ProgressAudioHandle = AudioSystem_1
                        .INVALID_AUDIO_EVENT_VALUE), this.RegressAudioHandle === AudioSystem_1
                    .INVALID_AUDIO_EVENT_VALUE && this.Config.AudioConfig.AudioEventRegress && (this
                        .RegressAudioHandle = ControllerHolder_1.ControllerHolder.CommonQteController
                        .PlayQteAudio(this.Config.AudioConfig.AudioEventRegress, this.UiActor),
                        ControllerHolder_1.ControllerHolder.CommonQteController.SeekAudio(t, this.Config
                            .AudioConfig.AudioEventRegress, this.UiActor, this.RegressAudioHandle)), 0 === t
                    ) && ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(this.Config
                    .AudioConfig.AudioEventReset, this.UiActor)), this.ISm = t, !this.IsPermanent && this
            .PassTime > this.Duration && this.QteFail()) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "CommonQte", 67, "Context中获取不到Config", ["QteId", this.QteId]), ControllerHolder_1
            .ControllerHolder.CommonQteController.StopCurrentQte())
    }
    CheckQteConditionMatch() {
        return this.IsPreSuccess || this.CheckDragComplete(this.s7, this.wco)
    }
    OnQteSuccess() {
        this.StopQteAudio()
    }
    OnQteFail() {
        this.StopQteAudio()
    }
    StopQteAudio() {
        this.ProgressAudioHandle !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (ControllerHolder_1
                .ControllerHolder.CommonQteController.StopQteAudio(this.ProgressAudioHandle, this.Config
                    .AudioConfig.AudioEventProgressFadeOutTime), this.ProgressAudioHandle = AudioSystem_1
                .INVALID_AUDIO_EVENT_VALUE), this.RegressAudioHandle !== AudioSystem_1
            .INVALID_AUDIO_EVENT_VALUE && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(
                    this.RegressAudioHandle, this.Config.AudioConfig.AudioEventRegressFadeOutTime), this
                .RegressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE)
    }
    CheckDragComplete(t, i) {
        var e = this.Config?.BaseConfig.DragConfig;
        if (e)
            if (0 === e.ViewType) {
                if (t >= e.SlideLength && Math.abs(i - this.fgt) <= this.UZu) return !0
            } else if (2 === e.ViewType) {
            if (t >= e.SlideLength && Math.abs(i - DEGREE_90_RAD) <= this.UZu) return !0
        } else if (3 === e.ViewType) {
            if (t >= e.SlideLength && Math.abs(i - DEGREE_270_RAD) <= this.UZu) return !0
        } else if (4 === e.ViewType) {
            if (Math.abs(i - DEGREE_90_RAD) <= this.UZu) return !0
        } else if (5 === e.ViewType && 1 <= t) return !0;
        return !1
    }
    GetProgress() {
        var t = this.Config?.BaseConfig.DragConfig;
        return t ? 2 === t.ViewType || 3 === t.ViewType ? this.s7 / t.SlideLength : 4 === t.ViewType ? this
            .wco / DEGREE_90_RAD : 5 === t.ViewType ? this.s7 : 0 : 0
    }
    SetDraggingInfo(t, i) {
        this.s7 = t, this.wco = i, this.CheckQteConditionAndDoSuccess()
    }
    IsAttachToActor() {
        return !!this.Config?.BaseConfig.DragConfig.IsAttachToActor
    }
    GetAttachConfig() {
        return this.Config?.BaseConfig.DragConfig.AttachConfig
    }
}
exports.CommonQteDragContext = CommonQteDragContext;
//# sourceMappingURL=CommonQteDragContext.js.map
