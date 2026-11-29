"use strict";
var _a;
__decorate = this && this.__decorate || function (e, t, n, r)
{
    var i;
    o = arguments.length;
    l = o < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, t, n, r);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (l = (o < 3 ? i(l) : 3 < o ? i(t, n, l) : i(t, n)) || l);
    return 3 < o && l && Object.defineProperty(t, n, l), l
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelGeneralController = void 0;
const UE = require("ue");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Stats_1 = require("../../Core/Common/Stats");
ConditionById_1 = require("../../Core/Define/ConfigQuery/ConditionById");
ConditionGroupById_1 = require("../../Core/Define/ConfigQuery/ConditionGroupById");
ControllerBase_1 = require("../../Core/Framework/ControllerBase");
TimerSystem_1 = require("../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../Core/Utils/FNameUtil");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GlobalData_1 = require("../GlobalData");
ControllerHolder_1 = require("../Manager/ControllerHolder");
RenderDataManager_1 = require("../Render/Data/RenderDataManager");
CodeDefineLevelConditionInfo_1 = require("./LevelConditions/CodeDefineLevelConditionInfo");
LevelConditionCenter_1 = require("./LevelConditions/LevelConditionCenter");
LevelConditionRegistry_1 = require("./LevelConditions/LevelConditionRegistry");
LevelEventCenter_1 = require("./LevelEvents/LevelEventCenter");
LevelGeneralBaseFrameScheduler_1 = require("./LevelGeneralBaseFrameScheduler");
LevelGeneralCommons_1 = require("./LevelGeneralCommons");
LevelGeneralNetworks_1 = require("./LevelGeneralNetworks");
class LevelGeneralController extends ControllerBase_1.ControllerBase
{
    static pie()
    {
        this.PUe = new Map;
        this.qDa = new Map;
        this.xUe = new Map;
        this.wUe = new Map;
        this.Cih = new Map;
        this.$ih = new Map;
        this.LevelEventLogOpen = !0, Info_1.Info.IsBuildDevelopmentOrDebug || (this.LevelEventLogOpen = !1)
    }
    static OnInit()
    {
        return LevelGeneralCommons_1.LevelGeneralCommons.Init(), LevelGeneralNetworks_1.LevelGeneralNetworks.Register(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddToTickList; this.BUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HandleNextAction; this.bUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.HandleActionFailure; this.qUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity; this.GUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SettingFrameRateChanged; this.zfi);
        this.pie();
        this.AddAttributeEvent(), !0
    }
    static OnClear()
    {
        return LevelGeneralCommons_1.LevelGeneralCommons.Clear(), LevelGeneralNetworks_1.LevelGeneralNetworks.UnRegister(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddToTickList; this.BUe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HandleNextAction; this.bUe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.HandleActionFailure; this.qUe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity; this.GUe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SettingFrameRateChanged; this.zfi);
        this.RemoveAttributeEvent(), !0
    }
    static AddAttributeEvent()
    {
        ControllerHolder_1.ControllerHolder.FormationAttributeController.AddValueListener(11; this.dCc), ControllerHolder_1.ControllerHolder.FormationAttributeController.AddMaxListener(11; this.mCc)
    }
    static RemoveAttributeEvent()
    {
        ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveValueListener(11; this.dCc), ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveMaxListener(11; this.mCc)
    }
    static fCc()
    {
        var e, t, n;
        r = RenderDataManager_1.RenderDataManager.Get().GetSceneInteractionMaterialParameterCollection();
        r?.IsValid() && (e = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetValue(11); t = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetMax(11); n = UE.KismetMaterialLibrary.GetScalarParameterValue(GlobalData_1.GlobalData.GameInstance.GetWorld(), r, FNameUtil_1.FNameUtil.GetDynamicFName("FlameRaceStrength")), UE.KuroMaterialParameterCollectionManager.SetScalarParameterValueTimeCurve(GlobalData_1.GlobalData.GameInstance.GetWorld(), r, FNameUtil_1.FNameUtil.GetDynamicFName("FlameRaceStrength"), e / t, n, .1, GlobalData_1.GlobalData.GameInstance.GetWorld(), !1))
    }
    static GetBehaviorTreeRunningActions()
    {
        if (this.PUe.size)
        {
            var e = new Array;
            for (const t of this.PUe.values())
                for (const n of t) 6 === n.Context.Type && e.push(n);
            return e
        }
    }
    static ExecuteActionsNew(n, r, i)
    {
        var e = --this.NUe;
        i = (i && this.xUe.set(e, i), n.length);
        if (1 === i)
        {
            var t = n[0];
            o = EventTempData.Create();
            o.EventType = t.Name || t.Params.constructor.name;
            o.EventParamsNew = t.Params;
            o.IsAsync = t.Async ?? !1;
            1 === r.Type && (o.EventEntityId = r.EntityId);
            o.Context = r;
            o.ActionIndex = 0;
            o.ActionId = t.ActionId ?? 0;
            o.ActionGuid = t.ActionGuid ?? "";
            this.kUe(e, o)
        }
        else
        {
            var l = new Array;
            this.PUe.set(e, l);
            let t = i;
            for (let e = i - 1; -
                1 < e; e--)
            {
                var s;
                a = n[e];
                a.Disabled ? --t : Info_1.Info.IsPlayInEditor && a.EdLocalDisabled ? --t : ((s = EventTempData.Create()).EventType = a.Name || a.Params.constructor.name; s.EventParamsNew = a.Params; s.IsAsync = a.Async ?? !1; 1 === r.Type && (s.EventEntityId = r.EntityId); s.Context = r; s.ActionIndex = --t; s.ActionId = a.ActionId ?? 0, l.push(s))
            }
            this.HandleNextAction(e)
        }
    }
    static ExecuteActionsByServerNotify(r, i, e, o, l, s, n, a)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 7, "开始执行行为组", ["PlayerId", e], ["SessionId", o], ["StartIndex", l], ["EndIndex", s]);
        var v = r.length;
        if (v <= l || v <= s) this.HandleFinishActions(e, o, l, `行为组开始节点超过数组上限  StartIndex：${l}，EndIndex：${s}，ActionsLen：` + v);
        else
        {
            if (this.LevelEventLogOpen)
            {
                let t = "";
                try
                {
                    t = JSON.stringify(i)
                }
                catch (e)
                {
                    t = "无法JSON序列化的Context"
                }
                let n = "";
                try
                {
                    n = JSON.stringify(r)
                }
                catch (e)
                {
                    n = "无法JSON序列化的Actions"
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 7, "开始执行行为组", ["PlayerId", e], ["SessionId", o], ["StartIndex", l], ["EndIndex", s], ["Context", t], ["Actions", n])
            }
            v = o;
            a && this.xUe.set(v, a);
            this.Cih.set(v, n), n && this.$ih.set(v, l);
            let t = this.PUe.get(v);
            if (t)
                for (let e = l; e <= s; e++)
                {
                    var _ = r[e];
                    h = EventTempData.Create();
                    h.EventType = _.Name || _.Params.constructor.name;
                    h.EventParamsNew = _.Params;
                    h.IsAsync = _.Async ?? !1;
                    1 === i.Type && (h.EventEntityId = i.EntityId);
                    h.Context = i;
                    h.ActionIndex = e;
                    h.ActionId = _.ActionId ?? 0;
                    h.SessionId = o, t[0]?.ActionIndex >= h.ActionIndex || t.unshift(h)
                }
            else
            {
                t = new Array;
                this.PUe.set(v, t);
                for (let e = s; e >= l; e--)
                {
                    var d = r[e];
                    C = EventTempData.Create();
                    C.EventType = d.Name || d.Params.constructor.name;
                    C.EventParamsNew = d.Params;
                    C.IsAsync = d.Async ?? !1;
                    1 === i.Type && (C.EventEntityId = i.EntityId);
                    C.Context = i;
                    C.ActionIndex = e;
                    C.ActionId = d.ActionId ?? 0;
                    C.SessionId = o, t.push(C)
                }
                a = new Array;
                a.push(e), a.push(o), a.push(l);
                this.wUe.set(v, a);
                this.HandleNextAction(v)
            }
        }
    }
    static HandleNextAction(e)
    {
        var t = this.PUe.get(e);
        this.LevelEventLogOpen && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, "执行下一个行为", ["行为组剩余个数", t?.length]), t && 0 < t.length ? (t = t.pop(); this.kUe(e, t)) : (this.qDa.delete(e); this.PUe.delete(e); this.VUe(e))
    }
    static VUe(e; t = "")
    {
        var n;
        r = this.wUe.get(e);
        if (this.LevelEventLogOpen)
        {
            let e = "";
            e = r ? `PlayerId：${r[0]} SessionId：${r[1]} StartIndex：` + r[2] : "空", Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, "行为组为空，准备删除", ["ContextArray", e])
        }
        r && this.Cih.get(e) && (this.wUe.delete(e); i = r[0]; n = r[1]; r = this.$ih.get(e) ?? r[2]; this.HandleFinishActions(i, n, r, t));
        var i = this.xUe.get(e);
        i && (i(1); this.xUe.delete(e))
    }
    static HandleActionsFailure(e, t, n, r)
    {
        var i = this.PUe.get(e);
        if (i)
        {
            for (; 0 < i.length;)
            {
                var o = i.pop();
                EventTempData.Release(o)
            }
            this.PUe.delete(e)
        }
        var l;
        s = this.wUe.get(e);
        a = (s && (a = `PlayerId：${s[0]} SessionId：${s[1]} StartIndex：` + s[2], Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, "行为组执行失败，准备删除", ["ContextArray", a]); this.wUe.delete(e); a = s[0]; l = s[1]; s = s[2]; this.HandleFinishActions(a, l, s, "行为:" + t + " 执行失败")); this.xUe.get(e));
        a && (a(n ? 3 : 2); this.xUe.delete(e)), LevelEventCenter_1.LevelEventCenter.RemoveEventGroup(e), Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7, "行为组执行失败（定位问题专用日志，不是报错信息）", ["Msg", t])
    }
    static HandleFinishActions(e, t, n, r)
    {
        this.LevelEventLogOpen && Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 7, "请求完成行为组", ["SessionId", t]), LevelGeneralNetworks_1.LevelGeneralNetworks.RequestActionsFinish(e, t, n, r; e =>
        {})
    }
    static StopActionsExecute(e)
    {
        var t = this.PUe?.get(e);
        t?.splice(0, t.length), (this.qDa?.get(e))?.Finish()
    }
    static CheckCondition(n, r; e = !0, ...i)
    {
        if ("None" === n) return !0;
        var o = ConditionGroupById_1.configConditionGroupById.GetConfig(Number(n));
        if (o)
        {
            let e = void 0;
            t = !1;
            if (o.Relation)
            {
                for (const l of o.GroupId)
                    if ((e = ConditionById_1.configConditionById.GetConfig(l)) && (t = this.HandleCondition(e, r, n, ...i))) return t
            }
            else
                for (const s of o.GroupId)
                    if ((e = ConditionById_1.configConditionById.GetConfig(s)) && !(t = this.HandleCondition(e, r, n, ...i))) return t;
            return t
        }
        return e
    }
    static CheckConditionNew(e, t, n, r)
    {
        if (!e || !e.Conditions || 0 === e.Conditions.length) return !0;
        let i = !1;
        if (0 === e.Type)
        {
            for (const o of e.Conditions)
                if (!(i = this.HUe(o, t, n, r))) return i
        }
        else
            for (const l of e.Conditions)
                if (i = this.HUe(l, t, n, r)) return i;
        return i
    }
    static kUe(e, t)
    {
        var n = t.EventType; -
        1 === t.SessionId || LevelEventCenter_1.LevelEventCenter.HasAction(n) ? this.jUe(e, t) : (this.LevelEventLogOpen && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, `服务端驱动执行一个纯服务端逻辑的行为(${t.EventType})`, ["PlayerId", t.PlayerId], ["SessionId", t.SessionId], ["ActionIndex", t.ActionIndex]), EventTempData.Release(t); this.HandleNextAction(e))
    }
    static jUe(e, t)
    {
        this.LevelEventLogOpen && Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 7, `执行行为组节点(${t.EventType})`, ["PlayerId", t.PlayerId], ["SessionId", t.SessionId], ["ActionIndex", t.ActionIndex]);
        var n = t.EventType;
        r = LevelEventCenter_1.LevelEventCenter.GetEvent(n);
        if (r)
        {
            r.GroupId = e;
            r.IsAsync = t.IsAsync;
            r.SessionId = t.SessionId;
            r.ActionIndex = t.ActionIndex, LevelEventCenter_1.LevelEventCenter.IsNeedTick(n) && r.OpenTick();
            try
            {
                this.qDa.set(e, r), t.EventParamsNew && r.ExecuteAction(t.EventParamsNew, t.Context, t.ActionId), r.IsWaitEnd || r.Finish()
            }
            catch (e)
            {
                r.Failure();
                r = "行为节点：" + n + "逻辑执行异常，请检查报错信息";
                ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenConfirmBoxByText(r), e instanceof Error && Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("LevelEvent", 7, r, e, ["Details", e.message])
            }
        }
        else this.HandleNextAction(e);
        EventTempData.Release(t)
    }
    static HandleCondition(e, t, n, ...r)
    {
        var i = LevelConditionCenter_1.LevelConditionCenter.GetCondition(e.Type);
        return i ? i.Check(e, t, ...r) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 16, `条件组使用场合不恰当!!!
            该组中包含的条件类型必须要有客户端实现，
            否则条件组的判定结果始终为false，可能会出现不合预期的情况`, ["有问题的条件组id", n], ["有问题的条件id", e.Id], ["缺乏客户端实现的条件类型", e.Type]), !1)
    }
    static HUe(e, t, n, r)
    {
        let i = void 0;
        return !!(i = e instanceof CodeDefineLevelConditionInfo_1.CodeCondition ? LevelConditionCenter_1.LevelConditionCenter.GetCodeCondition(e.CodeType) : LevelConditionCenter_1.LevelConditionCenter.GetCondition(e.Type)) && (!(void 0 === r || !i.ShouldSkip(r, e)) || i.CheckNew(e, t, n))
    }
    static OnTick(e)
    {
        LevelGeneralBaseFrameScheduler_1.LevelGeneralBaseFrameScheduler.UpdateActionFrameScheduler(), LevelEventCenter_1.LevelEventCenter.Tick(e)
    }
    static OnLeaveLevel()
    {
        return LevelGeneralBaseFrameScheduler_1.LevelGeneralBaseFrameScheduler.ClearActionFrameScheduler(), !0
    }
}(_a = LevelGeneralController).IsTickEvenPausedInternal = !0;
LevelGeneralController.qDa = void 0;
LevelGeneralController.NUe = 0;
LevelGeneralController.LevelEventLogOpen = !1;
LevelGeneralController.dCc = (e, t, n) =>
{
    _a.fCc()
};
LevelGeneralController.mCc = (e, t, n) =>
{
    _a.fCc()
};
LevelGeneralController.BUe = (e, t) =>
{
    e ? LevelEventCenter_1.LevelEventCenter.AddToTickList(!0, t) : LevelEventCenter_1.LevelEventCenter.AddToTickList(!1, t)
};
LevelGeneralController.bUe = e =>
{
    TimerSystem_1.TimerSystem.Next(() =>
    {
        LevelGeneralController.HandleNextAction(e)
    })
};
LevelGeneralController.qUe = (e, t, n, r) =>
{
    LevelGeneralController.HandleActionsFailure(e, t, n, r)
};
LevelGeneralController.GUe = (e, t, n) =>
{
    LevelConditionRegistry_1.LevelConditionRegistry.RegisterEntityPawnRange(t.Entity)
};
LevelGeneralController.zfi = e =>
{
    LevelGeneralBaseFrameScheduler_1.LevelGeneralBaseFrameScheduler.OnSettingFrameRateChanged(e)
}, __decorate([(0, Stats_1.statDecorator)("LevelGeneralController.HandleCondition")], LevelGeneralController, "HandleCondition", null);
exports.LevelGeneralController = LevelGeneralController;
class EventTempData
{
    constructor()
    {
        this.EventType = "";
        this.EventParams = void 0;
        this.EventParamsNew = void 0;
        this.EventEntityId = 0;
        this.Context = void 0;
        this.PlayerId = -1;
        this.SessionId = -1;
        this.ActionIndex = -1;
        this.ActionId = 0;
        this.ActionGuid = "";
        this.IsAsync = !1;
        this.EventTrigger = void 0
    }
    Reset()
    {
        this.EventType = "";
        this.EventParams = void 0;
        this.EventParamsNew = void 0;
        this.EventType = "";
        this.Context = void 0;
        this.PlayerId = -1;
        this.SessionId = -1;
        this.ActionIndex = -1;
        this.ActionId = 0;
        this.EventEntityId = 0;
        this.EventTrigger = void 0;
        this.IsAsync = !1
    }
    static Create()
    {
        return 0 < this.RUe.length ? this.RUe.pop() : new EventTempData
    }
    static Release(e)
    {
        e.Reset();
        this.RUe.push(e)
    }
}
EventTempData.RUe = new Array;
//# sourceMappingURL=LevelGeneralController.js.map
