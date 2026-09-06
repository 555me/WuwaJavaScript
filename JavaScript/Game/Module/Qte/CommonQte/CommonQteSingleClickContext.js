"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteSingleClickContext = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
CommonQteContextBase_1 = require("./CommonQteContextBase");
class CommonQteSingleClickContext extends CommonQteContextBase_1.CommonQteContextBase
{
    constructor()
    {
        super();
        this.ResponseCount = 0;
        this.TargetCount = -1;
        this.Type = 0
    }
    OnSetConfig(t)
    {
        this.TargetCount = 1
    }
    OnResponse()
    {
        this.Config && (this.IsPending() || this.IsPendingSuccess() ? (this.IsPending() && (ControllerHolder_1.ControllerHolder.CommonQteController.PlayGamepadShake(); this.ResponseCount += 1); this.CheckQteConditionAndDoSuccess()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 68, "Qte无法接收响应", ["HandleId";
this.HandleId], ["QteId";
this.QteId], ["State";
this.State]))
    }
    OnUpdateTime(t)
    {
        this.Config ? (this.PassTime += t; this.CheckQteConditionAndDoSuccess() || !this.IsPermanent && this.PassTime > this.Duration && this.QteFail()) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "Context中获取不到Config", ["QteId";
this.QteId]), ControllerHolder_1.ControllerHolder.CommonQteController.StopCurrentQte())
    }
    OnGetAction()
    {
        var t;
        if (this.Config) return t = 0 < (t = this.Config.BaseConfig.SingleClickConfig.UIConfig).ActionId ? t.ActionId : t.Action, CommonQteContextBase_1.CommonQteContextBase.GetQteActionNameByActionId(t; this.QteId)
    }
    OnGetUiConfig()
    {
        if (this.Config) return this.Config.BaseConfig.SingleClickConfig
    }
    GetUiButtonConfig()
    {
        if (this.Config) return this.Config.BaseConfig.SingleClickConfig.UIConfig
    }
    CheckQteConditionMatch()
    {
        return this.ResponseCount >= this.TargetCount
    }
    IsAttachToActor()
    {
        return !!this.Config?.BaseConfig.SingleClickConfig.IsAttachToActor
    }
    GetAttachConfig()
    {
        return this.Config?.BaseConfig.SingleClickConfig.AttachConfig
    }
}
exports.CommonQteSingleClickContext = CommonQteSingleClickContext;
//# sourceMappingURL=CommonQteSingleClickContext.js.map
