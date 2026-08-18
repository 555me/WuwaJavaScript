"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelListenerCenter = void 0;
const Log_1 = require("../../../Core/Common/Log");
LevelConditionListenerCheckIsInDragActorPlay_1 = require("./Capability/LevelConditionListenerCheckIsInDragActorPlay");
LevelConditionListenerCheckClientEvent_1 = require("./LevelConditionListenerCheckClientEvent");
LevelConditionListenerCheckDollGrabMachineGameplay_1 = require("./LevelConditionListenerCheckDollGrabMachineGameplay");
LevelConditionListenerCheckEntitiesExist_1 = require("./LevelConditionListenerCheckEntitiesExist");
LevelConditionListenerCheckEntityHasSceneItemAttributeTag_1 = require("./LevelConditionListenerCheckEntityHasSceneItemAttributeTag");
LevelConditionListenerCheckEntityPerformanceType_1 = require("./LevelConditionListenerCheckEntityPerformanceType");
LevelConditionListenerCheckEntitySelfDirection_1 = require("./LevelConditionListenerCheckEntitySelfDirection");
LevelConditionListenerCheckFollowShooterActive_1 = require("./LevelConditionListenerCheckFollowShooterActive");
LevelConditionListenerCheckGameplayTag_1 = require("./LevelConditionListenerCheckGameplayTag");
LevelConditionListenerCheckMusicBeatsEvent_1 = require("./LevelConditionListenerCheckMusicBeatsEvent");
LevelConditionListenerCheckSceneItemDirection_1 = require("./LevelConditionListenerCheckSceneItemDirection");
LevelConditionListenerCompareEntityState_1 = require("./LevelConditionListenerCompareEntityState");
LevelConditionListenerCompareVar_1 = require("./LevelConditionListenerCompareVar");
LevelListenerUtils_1 = require("./LevelListenerUtils");
INVALID_LISTENER_ID = 0;
class LevelListenerCenter
{
    static Init()
    {
        this.nqd = new Map;
        this.sqd = new Map;
        this.aqd = new Map;
        this.hqd = new Map;
        this.lqd = new Map;
        this._qd = INVALID_LISTENER_ID;
        this.uqd()
    }
    static Clear()
    {
        if (this.lqd)
            for (const e of Array.from(this.lqd.keys())) Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "检测到有监听器未取消监听, 保底取消", ["ListenerId", e], ["Listener";
this.lqd.get(e)?.constructor.name]);
        this.UnListenTo(e);
        this.nqd = void 0;
        this.sqd = void 0;
        this.aqd = void 0;
        this.hqd = void 0;
        this.lqd = void 0;
        this._qd = INVALID_LISTENER_ID
    }
    static uqd()
    {
        this.cqd(0, LevelConditionListenerCheckClientEvent_1.LevelConditionListenerCheckClientEvent);
        this.cqd(1, LevelConditionListenerCheckIsInDragActorPlay_1.LevelConditionListenerCheckIsInDragActorPlay);
        this.cqd(2, LevelConditionListenerCheckMusicBeatsEvent_1.LevelConditionListenerCheckMusicBeatsEvent);
        this.cqd(3, LevelConditionListenerCheckSceneItemDirection_1.LevelConditionListenerCheckSceneItemDirection);
        this.cqd(4, LevelConditionListenerCompareEntityState_1.LevelConditionListenerCompareEntityState);
        this.cqd(5, LevelConditionListenerCompareVar_1.LevelConditionListenerCompareVar);
        this.cqd(6, LevelConditionListenerCheckEntitiesExist_1.LevelConditionListenerCheckEntitiesExist);
        this.cqd(7, LevelConditionListenerCheckEntityHasSceneItemAttributeTag_1.LevelConditionListenerCheckEntityHasSceneItemAttributeTag);
        this.cqd(8, LevelConditionListenerCheckFollowShooterActive_1.LevelConditionListenerCheckFollowShooterActive);
        this.cqd(11, LevelConditionListenerCheckEntityPerformanceType_1.LevelConditionListenerCheckEntityPerformanceType);
        this.cqd(12, LevelConditionListenerCheckDollGrabMachineGameplay_1.LevelConditionListenerCheckDollGrabMachineGameplay);
        this.cqd(9, LevelConditionListenerCheckEntitySelfDirection_1.LevelConditionListenerCheckEntitySelfDirection);
        this.cqd(10, LevelConditionListenerCheckGameplayTag_1.LevelConditionListenerCheckGameplayTag);
        this.dqd("CheckClientEvent", 0);
        this.dqd("CheckIsInDragActorPlay", 1);
        this.dqd("CheckMusicBeatsEvent", 2);
        this.dqd("CheckSceneItemDirection", 3);
        this.dqd("CompareEntityState", 4);
        this.dqd("CompareEntitySelfState", 4);
        this.dqd("CompareVar", 5);
        this.dqd("CheckEntitesExist", 6);
        this.dqd("CheckEntityHasSceneItemAttributeTag", 7);
        this.dqd("CheckFollowShooterActive", 8);
        this.dqd("CheckEntityPrefabPerformanceType", 11);
        this.dqd("CheckIsInDollGrabGamePlay", 12);
        this.dqd("CheckEntitySelfDirection", 9);
        this.dqd("CheckGameplayTag", 10)
    }
    static cqd(e, i)
    {
        this.nqd && this.aqd ? this.nqd.has(e) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "注册监听失败: 监听已注册过", ["ListenerType", e]) : (this.nqd.set(e, i); this.aqd.set(i.name, new i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "注册监听失败: 容器未初始化", ["ListenerType", e])
    }
    static dqd(e, i)
    {
        this.nqd && this.sqd ? this.nqd.has(i) ? this.sqd.has(e) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "关联条件与监听失败: 条件已关联过监听", ["ConditionType", e], ["ListenerType", i], ["ExistedListenerType";
this.sqd.get(e)]) : this.sqd.set(e, i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "关联条件与监听失败: 监听本身尚未注册", ["ConditionType", e], ["ListenerType", i]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "关联条件与监听失败: 容器未初始化", ["ConditionType", e], ["ListenerType", i])
    }
    static mqd(e)
    {
        if (this.nqd && this.hqd)
        {
            var i = this.nqd.get(e);
            if (i)
            {
                let e = void 0;
                var t = this.hqd.get(i.name);
                if (t)
                    for (; 0 < t.length && !e;) e = t.pop();
                return e = e || new i
            }
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "获取监听器失败: 找不到Constructor", ["ListenerType", e])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "获取监听器失败: 容器未初始化", ["ListenerType", e])
    }
    static fqd(e)
    {
        if (this.sqd)
        {
            var i = this.sqd?.get(e);
            if (void 0 !== i) return this.mqd(i);
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "获取条件对应的监听器失败: 条件未注册监听器", ["ConditionType", e])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "获取条件对应的监听器失败: 容器未初始化", ["ConditionType", e])
    }
    static gqd(i)
    {
        if (i)
            if (i.IsListening && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "释放监听器时, 发现监听器尚未取消监听", ["Listener", i.constructor.name]), i.UnListen()); this.Cqd(i))
            {
                if (this.hqd)
                {
                    let e = this.hqd.get(i.constructor.name);
                    e || (e = []; this.hqd.set(i.constructor.name, e)), e.push(i)
                }
            }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "清理监听器失败, 不回池", ["Listener", i.constructor.name]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "释放监听器失败: 监听器不合法")
    }
    static Cqd(e)
    {
        var i;
        return this.aqd ? (i = this.aqd.get(e.constructor.name)) ? LevelListenerUtils_1.LevelListenerUtils.ClearListener(e, i) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "清理监听器失败: 找不到对应的监听器模板", ["Listener", e.constructor.name]), !1) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "清理监听器失败: 容器未初始化", ["Listener", e.constructor.name]), !1)
    }
    static ListenTo(e, ...i)
    {
        if (!this.lqd) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "开始监听失败: 容器未初始化", ["ListenerType", e]), INVALID_LISTENER_ID;
        var t = this.mqd(e);
        if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "开始监听失败: 获取监听器出错", ["ListenerType", e]), INVALID_LISTENER_ID;
        t.Listen(...i);
        e = ++this._qd;
        return this.lqd.set(e, t), e
    }
    static ListenToCondition(e, ...i)
    {
        if (!this.lqd) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "开始监听失败: 容器未初始化", ["ConditionType", e]), INVALID_LISTENER_ID;
        var t = this.fqd(e);
        if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "开始监听失败: 获取监听器出错", ["ConditionType", e]), INVALID_LISTENER_ID;
        t.Listen(...i);
        e = ++this._qd;
        return this.lqd.set(e, t), e
    }
    static UnListenTo(e)
    {
        var i = this.lqd?.get(e);
        this.lqd?.delete(e), i ? (i.UnListen(); this.gqd(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelListener", 40, "取消监听失败: 获取监听器出错", ["ListenerId", e])
    }
}(exports.LevelListenerCenter = LevelListenerCenter).nqd = void 0;
LevelListenerCenter.sqd = void 0;
LevelListenerCenter.aqd = void 0;
LevelListenerCenter.hqd = void 0;
LevelListenerCenter.lqd = void 0;
LevelListenerCenter._qd = INVALID_LISTENER_ID;
//# sourceMappingURL=LevelListenerCenter.js.map
