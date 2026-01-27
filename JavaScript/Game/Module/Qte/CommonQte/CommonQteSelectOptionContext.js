"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteSelectOptionContext = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    QteDefine_1 = require("../QteDefine"),
    CommonQteContextBase_1 = require("./CommonQteContextBase");
class CommonQteSelectOptionContext extends CommonQteContextBase_1.CommonQteContextBase {
    constructor() {
        super(), this.ResponseCount = 0, this.TargetCount = -1, this.SelectOption = -1, this.DefaultOption = -1, this.Type = 4
    }
    OnSetConfig(t) {
        this.TargetCount = 1, this.DefaultOption = t.BaseConfig.SelectOptionConfig.DefaultOption
    }
    OnResponse() {
        this.Config && (this.IsPending() || this.IsPendingSuccess() ? (this.IsPending() && (this.ResponseCount += 1), this.CheckQteConditionMatch() && (this.PassTime < this.LeastDuration ? this.QtePendingSuccess() : this.QteSuccess())) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte无法接收响应", ["HandleId", this.HandleId], ["QteId", this.QteId], ["State", this.State]))
    }
    OnQteFail() {
        this.SelectOption = this.DefaultOption
    }
    OnUpdateTime(t) {
        this.Config ? (this.PassTime += t, this.CheckQteConditionMatch() ? this.PassTime < this.LeastDuration ? this.QtePendingSuccess() : this.QteSuccess() : !this.IsPermanent && this.PassTime > this.Duration && this.QteFail()) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 67, "Context中获取不到Config", ["QteId", this.QteId]), ControllerHolder_1.ControllerHolder.CommonQteController.StopCurrentQte())
    }
    GetAction(t) {
        return this.OnGetAction(t)
    }
    OnGetAction(t) {
        return this.Config && 0 < (t = this.Config.BaseConfig.SelectOptionConfig.UIConfigList.Get(t ?? 0).Action) && t < QteDefine_1.qteInputActions.length ? QteDefine_1.qteInputActions[t] : void 0
    }
    OnGetUiConfig() {
        if (this.Config) return this.Config.BaseConfig.SelectOptionConfig
    }
    CheckQteConditionMatch() {
        return this.ResponseCount >= this.TargetCount
    }
    IsAttachToActor() {
        return !!this.Config?.BaseConfig.SelectOptionConfig.IsAttachToActor
    }
    GetAttachConfig() {
        return this.Config?.BaseConfig.SelectOptionConfig.AttachConfig
    }
}
exports.CommonQteSelectOptionContext = CommonQteSelectOptionContext;
//# sourceMappingURL=CommonQteSelectOptionContext.js.map