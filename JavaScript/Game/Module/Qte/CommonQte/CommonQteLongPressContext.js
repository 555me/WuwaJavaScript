"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteLongPressContext = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    QteDefine_1 = require("../QteDefine"),
    CommonQteContextBase_1 = require("./CommonQteContextBase");
class CommonQteLongPressContext extends CommonQteContextBase_1.CommonQteContextBase {
    constructor() {
        super(), this.InitProgress = 0, this.MaxProgress = 0, this.TargetProgress = 0, this.IncreaseSpeed = 0,
            this.DecreaseSpeed = 0, this.CurrentProgress = 0, this.ProgressAudioHandle = AudioSystem_1
            .INVALID_AUDIO_EVENT_VALUE, this.RegressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this
            .VXu = !1, this.V80 = !1, this.H80 = !1, this.Type = 2
    }
    OnSetConfig(t) {
        t = t.BaseConfig.LongPressConfig;
        this.InitProgress = t.InitProgress, this.MaxProgress = t.MaxProgress, this.TargetProgress = t
            .TargetProgress, this.IncreaseSpeed = t.IncreaseSpeed * TimeUtil_1.TimeUtil.Millisecond, this
            .DecreaseSpeed = t.DecreaseSpeed * TimeUtil_1.TimeUtil.Millisecond, this.V80 = t.IsCheckOnRelease,
            this.CurrentProgress = this.InitProgress
    }
    OnResponse() {
        this.Config && (this.IsPending() || this.IsPendingSuccess() ? (this.IsPending() && (this.VXu = !0,
                ControllerHolder_1.ControllerHolder.CommonQteController.PlayExtraEffect(this.HandleId),
                this.AudioHandle = ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(
                    this.Config.AudioConfig.AudioEventResponse, this.UiActor)), this
            .CheckQteConditionAndDoSuccess()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte",
            67, "Qte无法接收响应", ["HandleId", this.HandleId], ["QteId", this.QteId], ["State", this.State]))
    }
    OnResponseEnd() {
        this.VXu = !1, ControllerHolder_1.ControllerHolder.CommonQteController.StopExtraEffect(this.HandleId),
            this.AudioHandle && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this
                .AudioHandle), this.AudioHandle = 0), this.V80 && (this.H80 = !0, this
                .CheckQteConditionAndDoSuccess(), this.H80 = !1)
    }
    OnUpdateTime(t) {
        var i;
        this.Config ? (this.PassTime += t, i = this.CurrentProgress, this.VXu ? this.CurrentProgress = Math.min(
                this.MaxProgress, this.CurrentProgress + this.IncreaseSpeed * t) : this.CurrentProgress =
            Math.max(0, this.CurrentProgress - this.DecreaseSpeed * t), t = i !== this.CurrentProgress, this
            .CheckQteConditionAndDoSuccess() || (!this.IsPermanent && this.PassTime > this.Duration && this
                .QteFail(), this.IsPending() && t && (AudioSystem_1.AudioSystem.SetRtpcValue(QteDefine_1
                    .QTE_PROGRESS_RTPC, this.GetProgress(), {
                        Actor: this.UiActor
                    }), this.CurrentProgress > i ? (this.RegressAudioHandle !== AudioSystem_1
                    .INVALID_AUDIO_EVENT_VALUE && (ControllerHolder_1.ControllerHolder
                        .CommonQteController.StopQteAudio(this.RegressAudioHandle), this
                        .RegressAudioHandle = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE), this
                    .ProgressAudioHandle === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && this.Config
                    .AudioConfig.AudioEventProgress && (this.ProgressAudioHandle = ControllerHolder_1
                        .ControllerHolder.CommonQteController.PlayQteAudio(this.Config.AudioConfig
                            .AudioEventProgress, this.UiActor), ControllerHolder_1.ControllerHolder
                        .CommonQteController.SeekAudio((this.CurrentProgress - this.InitProgress) / this
                            .IncreaseSpeed, this.Config.AudioConfig.AudioEventProgress, this.UiActor,
                            this.ProgressAudioHandle))) : this.CurrentProgress < i && (this
                    .ProgressAudioHandle !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (
                        ControllerHolder_1.ControllerHolder.CommonQteController.StopQteAudio(this
                            .ProgressAudioHandle), this.ProgressAudioHandle = AudioSystem_1
                        .INVALID_AUDIO_EVENT_VALUE), this.RegressAudioHandle === AudioSystem_1
                    .INVALID_AUDIO_EVENT_VALUE) && this.Config.AudioConfig.AudioEventRegress && (this
                    .RegressAudioHandle = ControllerHolder_1.ControllerHolder.CommonQteController
                    .PlayQteAudio(this.Config.AudioConfig.AudioEventRegress, this.UiActor),
                    ControllerHolder_1.ControllerHolder.CommonQteController.SeekAudio((this
                            .TargetProgress - this.CurrentProgress) / this.DecreaseSpeed, this.Config
                        .AudioConfig.AudioEventRegress, this.UiActor, this.RegressAudioHandle))))) : (Log_1
            .Log.CheckError() && Log_1.Log.Error("CommonQte", 67, "Context中获取不到Config", ["QteId", this
                .QteId]), ControllerHolder_1.ControllerHolder.CommonQteController.StopCurrentQte())
    }
    OnQteFail() {
        this.StopQteAudio()
    }
    OnQteSuccess() {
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
    OnGetAction() {
        var t;
        if (this.Config) return t = 0 < (t = this.Config.BaseConfig.LongPressConfig.UIConfig)
            .ActionId ? t.ActionId : t.Action, CommonQteContextBase_1.CommonQteContextBase
            .GetQteActionNameByActionId(t, this.QteId)
    }
    OnGetUiConfig() {
        if (this.Config) return this.Config.BaseConfig.LongPressConfig
    }
    CheckQteConditionMatch() {
        return (!this.V80 || !!this.H80) && this.j80()
    }
    j80() {
        return this.CurrentProgress >= this.TargetProgress
    }
    GetProgress() {
        return .01 * this.CurrentProgress
    }
    IsAttachToActor() {
        return !!this.Config?.BaseConfig.LongPressConfig.IsAttachToActor
    }
    GetAttachConfig() {
        return this.Config?.BaseConfig.LongPressConfig.AttachConfig
    }
}
exports.CommonQteLongPressContext = CommonQteLongPressContext;
//# sourceMappingURL=CommonQteLongPressContext.js.map
