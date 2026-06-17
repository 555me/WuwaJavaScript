"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteContinuousClickContext = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    QteDefine_1 = require("../QteDefine"),
    CommonQteContextBase_1 = require("./CommonQteContextBase");
class CommonQteContinuousClickContext extends CommonQteContextBase_1.CommonQteContextBase {
    constructor() {
        super(), this.CurrentEnergyPercent = 0, this.TargetEnergyPercent = -1, this
            .DeltaEnergyPercentPerResponse = 0, this.DeltaEnergyPercentPerMs = 0, this.EnergyInterpSpeedPerMs =
            0, this.Cjp = 0, this.MaxComboInterval = 0, this.ProgressOnBegin = !1, this.sOp = !1, this.aOp = 0,
            this.Type = 1
    }
    OnSetConfig(t) {
        t = t.BaseConfig.ContinuousClickConfig;
        this.CurrentEnergyPercent = t.InitialEnergyPercent, this.Cjp = this.CurrentEnergyPercent, this
            .TargetEnergyPercent = t.TargetEnergyPercent, this.DeltaEnergyPercentPerMs = t
            .DeltaEnergyPercentPerSecond * TimeUtil_1.TimeUtil.Millisecond, this.EnergyInterpSpeedPerMs = t
            .InterpSpeedForEnergyPercent * TimeUtil_1.TimeUtil.Millisecond, this.DeltaEnergyPercentPerResponse =
            t.DeltaEnergyPercentPerClick, this.MaxComboInterval = t.MaxComboInterval < 0 ? t.MaxComboInterval :
            Math.max(0, t.MaxComboInterval * TimeUtil_1.TimeUtil.InverseMillisecond), this.ProgressOnBegin = t
            .ProgressOnBegin, this.sOp = !1, this.aOp = 0
    }
    OnResponse() {
        this.Config && (this.IsPending() || this.IsPendingSuccess() ? (this.IsPending() && (this.sOp && (this
                .aOp = 0), this.Cjp += this.DeltaEnergyPercentPerResponse, ControllerHolder_1
            .ControllerHolder.CommonQteController.PlayExtraEffect(this.HandleId), ControllerHolder_1
            .ControllerHolder.CommonQteController.PlayQteAudio(this.Config.AudioConfig
                .AudioEventResponse, this.UiActor), AudioSystem_1.AudioSystem.SetRtpcValue(
                QteDefine_1.QTE_PROGRESS_RTPC, this.GetProgress(), {
                    Actor: this.UiActor
                })), this.CheckQteConditionAndDoSuccess()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "CommonQte", 67, "Qte无法接收响应", ["HandleId", this.HandleId], ["QteId", this.QteId], ["State",
                this.State
            ]))
    }
    OnQtePendingSuccess() {
        ControllerHolder_1.ControllerHolder.CommonQteController.WaitQteEnd(this.HandleId)
    }
    CheckQteConditionMatch() {
        var t = 0 < this.DeltaEnergyPercentPerResponse && this.CurrentEnergyPercent >= this.TargetEnergyPercent,
            i = this.DeltaEnergyPercentPerResponse < 0 && this.CurrentEnergyPercent <= this.TargetEnergyPercent;
        return t || i
    }
    OnUpdateTime(t) {
        var i;
        this.Config ? (this.PassTime += t, this.IsPending() && this.sOp && 0 <= this.MaxComboInterval && (this
            .aOp += t, this.aOp > this.MaxComboInterval) ? this.QteFail() : (i = this
            .CurrentEnergyPercent, this.IsPending() && (this.Cjp = MathUtils_1.MathUtils.Clamp(this
                .Cjp + this.DeltaEnergyPercentPerMs * t, 0, 100)), 0 < this.EnergyInterpSpeedPerMs ?
            this.CurrentEnergyPercent = MathUtils_1.MathUtils.InterpConstantTo(this
                .CurrentEnergyPercent, this.Cjp, t, this.EnergyInterpSpeedPerMs) : this
            .CurrentEnergyPercent = this.Cjp, t = i !== this.CurrentEnergyPercent, this
            .CheckQteConditionAndDoSuccess() || (!this.IsPermanent && this.PassTime > this.Duration &&
                this.QteFail(), this.IsPending() && t && AudioSystem_1.AudioSystem.SetRtpcValue(
                    QteDefine_1.QTE_PROGRESS_RTPC, this.GetProgress(), {
                        Actor: this.UiActor
                    })))) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 67,
                "Context中获取不到Config", ["QteId", this.QteId]), ControllerHolder_1.ControllerHolder
            .CommonQteController.StopCurrentQte())
    }
    OnGetAction() {
        var t;
        if (this.Config) return t = 0 < (t = this.Config.BaseConfig.ContinuousClickConfig.UIConfig)
            .ActionId ? t.ActionId : t.Action, CommonQteContextBase_1.CommonQteContextBase
            .GetQteActionNameByActionId(t, this.QteId)
    }
    OnGetUiConfig() {
        if (this.Config) return this.Config.BaseConfig.ContinuousClickConfig
    }
    IsAttachToActor() {
        return !!this.Config?.BaseConfig.ContinuousClickConfig.IsAttachToActor
    }
    GetAttachConfig() {
        return this.Config?.BaseConfig.ContinuousClickConfig.AttachConfig
    }
    GetProgress() {
        return 0 < this.TargetEnergyPercent ? this.CurrentEnergyPercent / this.TargetEnergyPercent : 0
    }
    StartComboTiming() {
        this.sOp = !0, this.aOp = 0
    }
}
exports.CommonQteContinuousClickContext = CommonQteContinuousClickContext;
//# sourceMappingURL=CommonQteContinuousClickContext.js.map
