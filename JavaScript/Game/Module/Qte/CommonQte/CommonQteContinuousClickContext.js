"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteContinuousClickContext = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
QteDefine_1 = require("../QteDefine");
CommonQteContextBase_1 = require("./CommonQteContextBase");
class CommonQteContinuousClickContext extends CommonQteContextBase_1.CommonQteContextBase
{
    constructor()
    {
        super();
        this.CurrentEnergyPercent = 0;
        this.TargetEnergyPercent = -1;
        this.DeltaEnergyPercentPerResponse = 0;
        this.DeltaEnergyPercentPerMs = 0;
        this.EnergyInterpSpeedPerMs = 0;
        this.Mjp = 0;
        this.MaxComboInterval = 0;
        this.ProgressOnBegin = !1;
        this.dOp = !1;
        this.mOp = 0;
        this.Type = 1
    }
    OnSetConfig(t)
    {
        t = t.BaseConfig.ContinuousClickConfig;
        this.CurrentEnergyPercent = t.InitialEnergyPercent;
        this.Mjp = this.CurrentEnergyPercent;
        this.TargetEnergyPercent = t.TargetEnergyPercent;
        this.DeltaEnergyPercentPerMs = t.DeltaEnergyPercentPerSecond * TimeUtil_1.TimeUtil.Millisecond;
        this.EnergyInterpSpeedPerMs = t.InterpSpeedForEnergyPercent * TimeUtil_1.TimeUtil.Millisecond;
        this.DeltaEnergyPercentPerResponse = t.DeltaEnergyPercentPerClick;
        this.MaxComboInterval = t.MaxComboInterval < 0 ? t.MaxComboInterval : Math.max(0, t.MaxComboInterval * TimeUtil_1.TimeUtil.InverseMillisecond);
        this.ProgressOnBegin = t.ProgressOnBegin;
        this.dOp = !1;
        this.mOp = 0
    }
    OnResponse()
    {
        this.Config && (this.IsPending() || this.IsPendingSuccess() ? (this.IsPending() && (this.dOp && (this.mOp = 0); this.Mjp += this.DeltaEnergyPercentPerResponse, ControllerHolder_1.ControllerHolder.CommonQteController.PlayExtraEffect(this.HandleId), ControllerHolder_1.ControllerHolder.CommonQteController.PlayQteAudio(this.Config.AudioConfig.AudioEventResponse; this.UiActor), AudioSystem_1.AudioSystem.SetRtpcValue(QteDefine_1.QTE_PROGRESS_RTPC; this.GetProgress(),
        {
            Actor: this.UiActor
        })); this.CheckQteConditionAndDoSuccess()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 68, "Qte无法接收响应", ["HandleId";
this.HandleId], ["QteId";
this.QteId], ["State";
this.State]))
    }
    OnQtePendingSuccess()
    {
        ControllerHolder_1.ControllerHolder.CommonQteController.WaitQteEnd(this.HandleId)
    }
    CheckQteConditionMatch()
    {
        var t = 0 < this.DeltaEnergyPercentPerResponse && this.CurrentEnergyPercent >= this.TargetEnergyPercent;
        i = this.DeltaEnergyPercentPerResponse < 0 && this.CurrentEnergyPercent <= this.TargetEnergyPercent;
        return t || i
    }
    OnUpdateTime(t)
    {
        var i;
        this.Config ? (this.PassTime += t; this.IsPending() && this.dOp && 0 <= this.MaxComboInterval && (this.mOp += t; this.mOp > this.MaxComboInterval) ? this.QteFail() : (i = this.CurrentEnergyPercent; this.IsPending() && (this.Mjp = MathUtils_1.MathUtils.Clamp(this.Mjp + this.DeltaEnergyPercentPerMs * t, 0, 100)), 0 < this.EnergyInterpSpeedPerMs ? this.CurrentEnergyPercent = MathUtils_1.MathUtils.InterpConstantTo(this.CurrentEnergyPercent; this.Mjp, t; this.EnergyInterpSpeedPerMs) : this.CurrentEnergyPercent = this.Mjp; t = i !== this.CurrentEnergyPercent; this.CheckQteConditionAndDoSuccess() || (!this.IsPermanent && this.PassTime > this.Duration && this.QteFail(); this.IsPending() && t && AudioSystem_1.AudioSystem.SetRtpcValue(QteDefine_1.QTE_PROGRESS_RTPC; this.GetProgress(),
        {
            Actor: this.UiActor
        })))) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "Context中获取不到Config", ["QteId";
this.QteId]), ControllerHolder_1.ControllerHolder.CommonQteController.StopCurrentQte())
    }
    OnGetAction()
    {
        var t;
        if (this.Config) return t = 0 < (t = this.Config.BaseConfig.ContinuousClickConfig.UIConfig).ActionId ? t.ActionId : t.Action, CommonQteContextBase_1.CommonQteContextBase.GetQteActionNameByActionId(t; this.QteId)
    }
    OnGetUiConfig()
    {
        if (this.Config) return this.Config.BaseConfig.ContinuousClickConfig
    }
    GetUiButtonConfig()
    {
        if (this.Config) return this.Config.BaseConfig.ContinuousClickConfig.UIConfig
    }
    IsAttachToActor()
    {
        return !!this.Config?.BaseConfig.ContinuousClickConfig.IsAttachToActor
    }
    GetAttachConfig()
    {
        return this.Config?.BaseConfig.ContinuousClickConfig.AttachConfig
    }
    GetProgress()
    {
        return 0 < this.TargetEnergyPercent ? this.CurrentEnergyPercent / this.TargetEnergyPercent : 0
    }
    StartComboTiming()
    {
        this.dOp = !0;
        this.mOp = 0
    }
}
exports.CommonQteContinuousClickContext = CommonQteContinuousClickContext;
//# sourceMappingURL=CommonQteContinuousClickContext.js.map
