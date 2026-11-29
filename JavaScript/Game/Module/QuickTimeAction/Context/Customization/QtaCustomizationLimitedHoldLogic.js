"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QtaCustomizationLimitedHoldLogic = void 0;
const UE = require("ue");
Time_1 = require("../../../../../Core/Common/Time");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
InputController_1 = require("../../../../Input/InputController");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
QtaDefine_1 = require("../../QtaDefine");
QtaLog_1 = require("../../QtaLog");
QtaCustomizationBaseLogic_1 = require("./QtaCustomizationBaseLogic");
QtaCustomizationTypes_1 = require("./QtaCustomizationTypes");
class QtaCustomizationLimitedHoldLogic extends QtaCustomizationBaseLogic_1.QtaCustomizationBaseLogic
{
    constructor()
    {
        super(...arguments);
        this.sdm = void 0;
        this.jmC = new QtaCustomizationTypes_1.QtaCzProgress;
        this.IOC = [];
        this.WmC = 0;
        this.KmC = 0;
        this.QmC = 0;
        this.XmC = 0;
        this.YmC = 0;
        this.TOC = new QtaCustomizationTypes_1.QtaCzBgAnchor;
        this._Tr = [];
        this.VXu = !1;
        this.efC = new Map;
        this.tfC = t =>
        {
            t = this.efC.get(t.TagId);
            t && this.ln1(t[0], t[1])
        };
        this.ifC = !1;
        this.rfC = !1
    }
    OnSetConfig(t, i, e)
    {
        if (i && e)
            if (e.IsA(UE.BP_QtaCustomization_LimitedHold_C.StaticClass()))
            {
                var s = e.Config;
                if (s)
                    if (s.ProgressList.Num() < 1) QtaLog_1.QtaLog.Error(t, "限次长按Qta初始化：缺少副(背景)进度条配置"), ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta();
                    else
                    {
                        this.QtaConfig = i;
                        this.sdm = s;
                        this.QtaContext = t;
                        this.jmC.InitByConfig(s.MainProgress, s.MainProgressResetType);
                        for (let t = 0; t < s.ProgressList.Num(); t++)
                        {
                            var r = new QtaCustomizationTypes_1.QtaCzBgBar;
                            r.InitByConfig(s.ProgressList.Get(t));
                            this.IOC.push(r)
                        }
                        this.KmC = s.TimesLimit;
                        this.QmC = s.TimeoutOnPress * TimeUtil_1.TimeUtil.InverseMillisecond;
                        this.XmC = s.TimeoutOnIdle * TimeUtil_1.TimeUtil.InverseMillisecond;
                        for (let t = this._Tr.length = 0; t < i.BaseConfig.InputConfig.Num(); t++)
                        {
                            var o = i.BaseConfig.InputConfig.Get(t).Action;
                            QtaDefine_1.QtaActionNames.Has(o) && this._Tr.push(QtaDefine_1.QtaActionNames.Get(o))
                        }
                        for (const n of this._Tr)
                        {
                            var h = ModelManager_1.ModelManager.InputModel?.GetCurrentInputData();
                            if (h)
                            {
                                h = h.GetAction(n);
                                if (h && InputController_1.InputController.IsKeyDown(h))
                                {
                                    this.VXu = !0;
                                    break
                                }
                            }
                        }
                    }
                else QtaLog_1.QtaLog.Error(t, "限次长按Qta初始化：配置不正确"), ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta()
            }
        else QtaLog_1.QtaLog.Error(t, "限次长按Qta初始化：配置的DA类型不正确"), ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta();
        else QtaLog_1.QtaLog.Error(t, "限次长按Qta初始化：缺少配置"), ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta()
    }
    OnQtaStart()
    {
        var t;
        this.sdm && this.QtaContext && (t = this.QtaContext.QtaCustomizationLogic; this.TOC.InitParam(t.GetBgValue()); this.Ore())
    }
    Ore()
    {
        var i = this.sdm;
        e = i?.SpeedTriggerList.Num() ?? 0;
        if (0 < e)
        {
            this.efC.clear();
            for (let t = 0; t < e; t++)
            {
                var s = i.SpeedTriggerList.Get(t);
                0 === s.EventTag.TagId ? QtaLog_1.QtaLog.Error(this.QtaContext, "限次长按Qta初始化：事件触发配置缺少tag") : this.efC.set(s.EventTag.TagId, [s.Param1, s.Param2])
            }
            0 < this.efC.size && !EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CheckClientEvent; this.tfC) && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CheckClientEvent; this.tfC)
        }
        QtaLog_1.QtaLog.Debug(this.QtaContext, "限次长按Qta初始化", ["speedEventNum";
this.efC.size])
    }
    kre()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CheckClientEvent; this.tfC) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CheckClientEvent; this.tfC)
    }
    OnGetActions()
    {
        return this._Tr
    }
    ln1(t, i)
    {
        this.jmC.SetSpeed(t);
        for (const e of this.IOC) e.CzProgress.SetSpeed(i)
    }
    OnQtaResponse(t = !0)
    {
        t ? this.ROC() : this.ofC()
    }
    ROC()
    {
        this.sdm && this.QtaConfig && this.QtaContext && (this.QtaContext.IsPending() || this.QtaContext.IsPendingSuccess() ? (this.QtaContext.IsPending() && (this.VXu = !0, ControllerHolder_1.ControllerHolder.QtaController.PlayEffect(3; this.QtaContext.HandleId)); this.LOC()) : QtaLog_1.QtaLog.Debug(this.QtaContext, "限次长按Qta：无法接收响应"))
    }
    ofC()
    {
        this.VXu = !1;
        this.WmC += 1;
        this.QtaContext && (ControllerHolder_1.ControllerHolder.QtaController.PlayEffect(4; this.QtaContext.HandleId); this.LOC())
    }
    OnUpdateTime(t)
    {
        if (this.sdm)
        {
            if (this.QtaContext)
            {
                this.PassTime += t;
                this.YmC += t * Time_1.Time.TimeDilation * Time_1.Time.FlowTimeDilation;
                this.jmC.Update(t; this.VXu);
                for (const i of this.IOC) i.CzProgress.Update(t);
                this.LOC() || (this.sfC(), !this.QtaContext.IsPermanent && this.PassTime > this.QtaContext.Duration && this.QtaContext.SetQtaResult(3))
            }
        }
        else QtaLog_1.QtaLog.Error(this.QtaContext, "Context中获取不到Config"), ControllerHolder_1.ControllerHolder.QtaController.StopCurrentQta()
    }
    GetProgress()
    {
        return this.jmC.Progress
    }
    GetBgProgress(t = 0)
    {
        return 0 <= t && t < this.IOC.length ? this.IOC[t].CzProgress.Progress : 0
    }
    GetBgValue(t = 0)
    {
        var i = new QtaCustomizationTypes_1.QtaCzBgBarValue;
        return 0 <= t && t < this.IOC.length && (i.Anchor = this.IOC[t].Anchor; i.Angle = this.IOC[t].Angle; i.Progress = this.IOC[t].CzProgress.Progress), i
    }
    sfC()
    {
        var t = this.CheckIsValid();
        this.rfC !== t && (t ? this.ifC || (this.ifC = !0, ControllerHolder_1.ControllerHolder.QtaController.PlayEffect(1; this.QtaContext.HandleId), ControllerHolder_1.ControllerHolder.QtaController.OnQtaMoment(this.QtaContext.HandleId, 1)) : this.ifC && (this.ifC = !1, ControllerHolder_1.ControllerHolder.QtaController.PlayEffect(2; this.QtaContext.HandleId), ControllerHolder_1.ControllerHolder.QtaController.OnQtaMoment(this.QtaContext.HandleId, 2)); this.rfC = t)
    }
    IsWithinRange()
    {
        return this.CheckIsValid()
    }
    CheckIsValid()
    {
        var t = 1 - this.GetProgress();
        i = this.GetBgProgress();
        return this.TOC.CheckIsValid(t, i)
    }
    LOC()
    {
        return 0 !== this.QtaContext.State || !!this.wOC() && (this.QtaContext.SetQtaResult(this.CheckIsValid() ? 1 : 2), !0)
    }
    wOC()
    {
        return this.WmC >= this.KmC || this.VXu && 0 < this.QmC && this.YmC > this.QmC || !this.VXu && 0 < this.XmC && this.YmC > this.XmC || this.jmC.IsFinish
    }
    OnQtaEnd(t = 0)
    {
        this.kre(), QtaLog_1.QtaLog.Info(this.QtaContext, "OnQtaEnd:定制型-限次长按型")
    }
}
exports.QtaCustomizationLimitedHoldLogic = QtaCustomizationLimitedHoldLogic;
//# sourceMappingURL=QtaCustomizationLimitedHoldLogic.js.map
