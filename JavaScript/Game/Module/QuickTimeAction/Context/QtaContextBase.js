"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QtaContextBase = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
InputDistributeDefine_1 = require("../../../../Game/Ui/InputDistribute/InputDistributeDefine");
UiProhibitFightInputCenter_1 = require("../../../../Game/Ui/InputDistribute/UiProhibit/UiProhibitFightInputCenter");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
LazyConditionQta_1 = require("../Condition/LazyConditionQta");
QtaDefine_1 = require("../QtaDefine");
QtaLog_1 = require("../QtaLog");
luoSeLaQtaIds = [11090011, 11090012, 11092011, 11092012];
class QtaContextBase
{

    constructor()
    {

        this.Type = void 0;
        this.HandleId = -1;
        this.QtaId = 0;
        this.QtaPriority = 0;
        this.Config = void 0;
        this.StateInner = 0;
        this.ResultTypeInner = 0;
        this.ExtraParams = void 0;
        this.ResultCallback = void 0;
        this.Source = void 0;
        this.Duration = 0;
        this.LeastDuration = 0;
        this.PassTime = 0;
        this.IsPermanent = !1;
        this.UOC = !1;
        this.Resource = void 0;
        this.UiActor = void 0;
        this.QtaViewName = "";
        this.Uu0 = !1;
        this.xOC = void 0;
        this.BOC = (t, i) =>
        {

            this.IsEnd() || t && 1 === i && this.SetQtaResult(4)
        };
        this.TXp = [];
        this.h10 = [];
        this.xMe = t =>
        {

            this.Au0() && this.bu0()
        }
    }
    get State()
    {

        return this.StateInner
    }
    get ResultType()
    {

        return this.IsEnd() ? this.ResultTypeInner : 0
    }
    get PendingResultType()
    {

        return this.ResultTypeInner
    }
    IsInvalid()
    {

        return 4 === this.StateInner
    }
    IsPending()
    {

        return 0 === this.StateInner
    }
    IsPendingSuccess()
    {

        return 2 === this.StateInner
    }
    IsEnd()
    {

        return 3 === this.StateInner
    }
    HasResult()
    {

        return 0 !== this.ResultTypeInner
    }
    IsSuccess()
    {

        return this.IsEnd() && 1 === this.ResultTypeInner
    }
    IsFail()
    {

        return this.IsEnd() && 1 !== this.ResultTypeInner
    }
    IsActive()
    {

        var t = ModelManager_1.ModelManager.QtaModel?.GetQtaHandleId();
        return this.HandleId === t
    }
    SetConfig(t)
    {

        this.Config = t;
        this.QtaPriority = t.Priority, t.BaseConfig.Duration < 0 ? this.IsPermanent = !0 : this.Duration = t.BaseConfig.Duration * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.LeastDuration = t.BaseConfig.LeastDuration * TimeUtil_1.TimeUtil.InverseMillisecond, 0 < t.DeactiveCondition.Contents.Num() && (this.xOC = new LazyConditionQta_1.LazyConditionQta(this.BOC); this.xOC.SetParamWithEntity(this.ExtraParams?.EntityHandle?.Entity); this.xOC.SetQtaCondition(t.DeactiveCondition, t, 1, !1));
        this.RXp(!0);
        this.Do0(!0), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag();
        this.OnSetConfig(t), luoSeLaQtaIds.includes(this.QtaId) && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputDistributeTagChanged; this.xMe)
    }
    RXp(t)
    {

        var i = this.ExtraParams?.EntityHandle?.Entity?.GetComponent(220);
        if (i)
        {

            if (0 < this.TXp.length)
            {

                for (let t = this.TXp.length - 1; 0 <= t;
                    --t) i.RemoveTag(this.TXp[t]);
                this.TXp.length = 0
            }
            if (t && this.Config)
            {

                var e = this.Config.BaseConfig.ActiveTags.GameplayTags;
                if (0 < e.Num())
                    for (let t = 0; t < e.Num();
                        ++t)
                    {

                        var s = e.Get(t);
                        this.TXp.push(s.TagId), i.AddTag(s.TagId)
                    }
            }
        }
    }
    OnSetConfig(t)
    {}
    OnResourceReady()
    {}
    OnQtaReady()
    {

        this.xOC?.ForceCheckOnce(), !this.IsEnd() && luoSeLaQtaIds.includes(this.QtaId) && this.Au0() && this.bu0()
    }
    GetConfig()
    {

        return this.Config
    }
    IsNoUi()
    {

        var t = this.Config?.BaseConfig;
        return !(!t || 0 !== t.QtaType || 0 !== t.CustomizationConfig.ViewType)
    }
    IsQtaView()
    {

        var t = this.Config?.BaseConfig;
        return !(!t || 0 !== t.QtaType || 2 !== t.CustomizationConfig.ViewType && 3 !== t.CustomizationConfig.ViewType)
    }
    GetActions()
    {

        return this.OnGetActions()
    }
    OnGetActions()
    {}
    GetPromptResource(t)
    {

        return ModelManager_1.ModelManager.QtaModel?.GetQtaPromptResource(this.QtaId, t)
    }
    GetResultActions(i)
    {

        if (this.Config)
            for (let t = 0; t < this.Config.ResultAction.Num(); t++)
            {

                var e = this.Config.ResultAction.Get(t);
                if (Number(e.ResultType) === i) return e.Actions
            }
    }
    UpdateTime(t)
    {

        2 === this.StateInner ? this.PassTime > this.LeastDuration && this.SetQtaResult(1) : this.OnUpdateTime(t)
    }
    OnUpdateTime(t)
    {}
    QtaResponse(t)
    {

        this.OnQtaResponse(t)
    }
    OnQtaResponse(t)
    {}
    SetQtaResult(t)
    {

        if (!this.IsEnd())
        {

            if (this.Uu0) this.StateInner = 3;
            this.ResultTypeInner = t;
            else
            {

                if (this.UOC) return 1 === this.StateInner ? void 0 : (this.StateInner = 1, void(this.ResultTypeInner = t));
                if (1 === t && this.PassTime < this.LeastDuration) return this.StateInner = 2;
                this.ResultTypeInner = t, void this.OnQtaPendingSuccess()
            }
            this.StateInner = 3;
            this.ResultTypeInner = t;
            this.OnQtaResult(t);
            this.ResultCallback && this.ResultCallback(this, t);
            this.ResultCallback = void 0, ControllerHolder_1.ControllerHolder.QtaController.StopQta(this.HandleId)
        }
    }
    ForceEnd()
    {

        this.StateInner = 3;
        this.ResultTypeInner = 2
    }
    OnQtaPendingSuccess()
    {}
    OnQtaResult(t)
    {}
    CheckQtaCanEnd()
    {

        return !1
    }
    EnableExternalConditionMet(t)
    {

        QtaLog_1.QtaLog.Info(this, "启用等待外部条件达成", ["reason", QtaDefine_1.descQtaExternalReason.get(t) ?? t]);
        this.UOC = !0
    }
    OnExternalConditionMet(t)
    {

        QtaLog_1.QtaLog.Info(this, "外部条件已达成", ["reason", QtaDefine_1.descQtaExternalReason.get(t) ?? t]);
        this.UOC = !1, 0 !== this.PendingResultType && this.SetQtaResult(this.PendingResultType)
    }
    OnPreEndQta()
    {}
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
    Do0(t)
    {

        var i;
        !1 !== this.Config?.BaseConfig.EnableInputDistributeFilter && (0 === this.h10.length && ((i = this.Config.BaseConfig.InputDistributeFilterConfig).FightInputRoot && this.h10.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRootTag), i.FightActionInput && this.h10.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInputTag), i.FightAxisInput && this.h10.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInputTag), i.InteractionRoot && this.h10.push(InputDistributeDefine_1.inputDistributeTagDefine.InteractionRootTag), i.UiInputRoot) && this.h10.push(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag), t ? UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.RegisterExtraRefreshData("QtaView", this) : UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.UnRegisterExtraRefreshData("QtaView"))
    }
    CheckCondition()
    {

        return !0
    }
    GetDistributeTags()
    {

        return this.h10
    }
    Clear()
    {

        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnInputDistributeTagChanged; this.xMe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputDistributeTagChanged; this.xMe);
        this.Do0(!1), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag();
        this.IsPending() && (this.StateInner = 4);
        this.RXp(!1);
        this.xOC?.Clear();
        this.ResultCallback = void 0;
        this.Resource = void 0;
        this.UiActor = void 0;
        this.h10.length = 0;
        this.OnClear()
    }
    OnClear()
    {}
    Au0()
    {

        var t = ModelManager_1.ModelManager.InputDistributeModel.GetNotAllowFightInputViewNameSet();
        if (t.has("QtaView"))
        {

            if (1 < t.size) return !0
        }
        else if (0 < t.size) return !0;
        return !1
    }
    bu0()
    {

        this.Uu0 || (this.Uu0 = !0, TimerSystem_1.GameplayTimerSystem.Next(() =>
        {

            this.IsActive() && this.SetQtaResult(2)
        }))
    }
}
exports.QtaContextBase = QtaContextBase;
//# sourceMappingURL=QtaContextBase.js.map
