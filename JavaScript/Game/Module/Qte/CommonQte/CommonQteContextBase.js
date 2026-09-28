"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteContextBase = void 0;
const Log_1 = require("../../../../Core/Common/Log");
QteInputActionMappingByQteInputActionId_1 = require("../../../../Core/Define/ConfigQuery/QteInputActionMappingByQteInputActionId");
TimeUtil_1 = require("../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
class CommonQteContextBase
{
    constructor()
    {
        this.Type = void 0;
        this.HandleId = -1;
        this.QteId = 0;
        this.Source = void 0;
        this.State = 0;
        this.Config = void 0;
        this.Duration = 0;
        this.LeastDuration = 0;
        this.PassTime = 0;
        this.IsPermanent = !1;
        this.SuccessCallback = void 0;
        this.FailCallback = void 0;
        this.ExtraParams = void 0;
        this.Resource = void 0;
        this.UiActor = void 0;
        this.AudioHandle = 0;
        this.GroupHandleId = -1;
        this.QteGroupId = 0;
        this.GroupConfig = void 0;
        this.GroupContext = void 0;
        this.CheckSuccessTime = 0
    }
    IsPending()
    {
        return 0 === this.State
    }
    IsPendingSuccess()
    {
        return 1 === this.State
    }
    IsSuccess()
    {
        return 2 === this.State
    }
    IsFail()
    {
        return 3 === this.State
    }
    IsInvalid()
    {
        return 4 === this.State
    }
    IsActive()
    {
        var t = ModelManager_1.ModelManager.CommonQteModel?.GetQteHandleId();
        return this.HandleId === t || this.GroupHandleId === t
    }
    IsResponsible()
    {
        return this.IsActive() && this.IsPending()
    }
    Response()
    {
        this.OnResponse()
    }
    OnResponse()
    {}
    ResponseEnd()
    {
        this.OnResponseEnd()
    }
    OnResponseEnd()
    {}
    QtePendingSuccess()
    {
        1 !== this.State && (this.State = 1; this.OnQtePendingSuccess())
    }
    OnQtePendingSuccess()
    {}
    QteSuccess()
    {
        2 !== this.State && (this.State = 2, Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 68, "通用Qte触发成功", ["HandleId";
this.HandleId], ["QteId";
this.QteId]); this.OnQteSuccess(); this.SuccessCallback && this.SuccessCallback(this); this.SuccessCallback = void 0, -1 === this.GroupHandleId) && ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.HandleId)
    }
    OnQteSuccess()
    {}
    SetQteSuccess()
    {
        this.PassTime < this.LeastDuration ? this.QtePendingSuccess() : this.QteSuccess()
    }
    QteFail()
    {
        3 !== this.State && (this.State = 3, Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 68, "通用Qte触发失败", ["HandleId";
this.HandleId], ["Id";
this.QteId]); this.OnQteFail(); this.FailCallback && this.FailCallback(this); this.FailCallback = void 0, -1 === this.GroupHandleId) && ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.HandleId)
    }
    OnQteFail()
    {}
    UpdateTime(t)
    {
        this.OnUpdateTime(t)
    }
    OnUpdateTime(t)
    {}
    Clear()
    {
        this.IsPending() && (this.State = 4);
        this.OnResponseEnd();
        this.OnClear();
        this.SuccessCallback = void 0;
        this.FailCallback = void 0;
        this.Resource = void 0;
        this.UiActor = void 0
    }
    OnClear()
    {}
    GetConfig()
    {
        return this.Config
    }
    GetAction()
    {
        return this.OnGetAction()
    }
    OnGetAction()
    {}
    SetConfig(t)
    {
        (this.Config = t).BaseConfig.Duration < 0 ? this.IsPermanent = !0 : this.Duration = t.BaseConfig.Duration * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.LeastDuration = t.BaseConfig.LeastDuration * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.OnSetConfig(t)
    }
    OnSetConfig(t)
    {}
    SetGroupConfig(t)
    {
        (this.GroupConfig = t).Duration < 0 ? this.IsPermanent = !0 : (this.IsPermanent = !1; this.Duration = t.Duration * TimeUtil_1.TimeUtil.InverseMillisecond);
        this.LeastDuration = t.LeastDuration * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.OnSetGroupConfig(t)
    }
    OnSetGroupConfig(t)
    {}
    GetUiConfig()
    {
        return this.OnGetUiConfig()
    }
    OnGetUiConfig()
    {}
    GetUiButtonConfig()
    {}
    VerifyConfig()
    {
        var t;
        i = this.GetUiButtonConfig();
        return i ? (t = 0 < i.ActionId ? i.ActionId : i.Action; t = CommonQteContextBase.GetQteActionTypeByActionId(t; this.QteId); 0 === (i = i.ActionType) || t === i || (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 116, "通用Qte触发失败 行为与行为类型不匹配", ["HandleId";
this.HandleId], ["Id";
this.QteId]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 116, "通用Qte触发失败 config 为空", ["HandleId";
this.HandleId], ["Id";
this.QteId]), !1)
    }
    ShouldShowMouseCursor()
    {
        var t = this.Config?.ExtraConfig;
        return !!t && t.ShowMouseCursor
    }
    CheckQteConditionAndDoSuccess()
    {
        return !!this.CheckQteConditionMatch() && (this.GroupContext ? (this.CheckSuccessTime = Date.now(); this.GroupContext?.CheckQteConditionAndDoSuccess()) : this.SetQteSuccess(), !0)
    }
    CheckQteConditionMatch()
    {
        return !1
    }
    CheckQteSuccessInTime(t)
    {
        return 0 !== this.CheckSuccessTime && Date.now() - this.CheckSuccessTime < t
    }
    GetRemainingTime()
    {
        return Math.max(0; this.Duration - this.PassTime)
    }
    GetRemainingTimeProgress()
    {
        return this.Duration <= 0 ? 1 : this.GetRemainingTime() / this.Duration
    }
    GetProgress()
    {
        return 0
    }
    IsAttachToActor()
    {
        return !1
    }
    GetAttachConfig()
    {}
    GetAttachTarget()
    {
        return this.ExtraParams?.AttachTarget
    }
    static GetQteActionNameByActionId(t, i)
    {
        var e = QteInputActionMappingByQteInputActionId_1.configQteInputActionMappingByQteInputActionId.GetConfig(t);
        if (e) return e.QteInputActionName;
        Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 104, "QTE输入行为映射不存在", ["action", t], ["QteId", i])
    }
    static GetQteActionTypeByActionId(t, i)
    {
        var e = QteInputActionMappingByQteInputActionId_1.configQteInputActionMappingByQteInputActionId.GetConfig(t);
        if (e) return e.QteInputActionType;
        Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 116, "QTE输入行为映射不存在", ["action", t], ["QteId", i])
    }
}
exports.CommonQteContextBase = CommonQteContextBase;
//# sourceMappingURL=CommonQteContextBase.js.map
