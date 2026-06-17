"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MonsterGroupPatrolController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
INTERVAL_TIME = 1e3;
class MonsterGroupPatrolController extends ControllerBase_1.ControllerBase
{

    static OnInit()
    {

        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, MonsterGroupPatrolController.GUe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, MonsterGroupPatrolController.zpe), !0
    }
    static OnClear()
    {

        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, MonsterGroupPatrolController.GUe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, MonsterGroupPatrolController.zpe);
        this.hjp.clear();
        this.cs0.clear(), !0
    }
    static OnTick(r)
    {

        if (this.mie += r, !(this.mie < INTERVAL_TIME))
        {

            this.mie = 0;
            this.ajp();
            r = ModelManager_1.ModelManager.MonsterGroupPatrolModel?.MonsterGroups;
            if (r && 0 !== r.size)
            {

                let o = void 0;
                var t = TimerSystem_1.FlowTimeTimerSystem.Now;
                for (const n of r)
                {

                    var e = n[1];
                    e.CheckMonsterValid() ? (e.HasMonsterInState(1) && e.ReadyToStartPatrol(); 2 === e.GetAllMonsterInState() && (e.RefreshCaptainAfterRegroup(), e.CheckMonsterMoveSpeed()), e.TickWatchdog(t), e.ShouldRemove() && (o = o || []).push(n[0])) : (o = o || []).push(n[0])
                }
                if (o)
                    for (const i of o) ModelManager_1.ModelManager.MonsterGroupPatrolModel?.RemoveMonsterGroup(i)
            }
        }
    }
    static ajp()
    {

        if (0 !== this.hjp.size)
            for (const o of this.hjp) this.ljp(o[0])
    }
    static IsEntityInGroupPatrol(o)
    {

        o = o.GetComponent(0);
        if (o)
        {

            var r = o.GetOwnerIncId();
            if (!(r <= 0) && o.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n)
            {

                r = ModelManager_1.ModelManager.CreatureModel.GetEntityOwner(ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId; o.GetPbDataId());
                if (r && "Entity" === r.Type)
                {

                    o = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(r.EntityId);
                    if (o)
                    {

                        o = (0, IComponent_1.getComponent)(o.ComponentsData, "GroupAiComponent");
                        if (o?.Option.Type === IComponent_1.EGroupAiMode.Patrol) return {

                            GroupEntityId: r.EntityId,
                            GroupComp: o
                        }
                    }
                }
            }
        }
    }
    static RegisterMonsterPbDataId(r, o, t, e; n = !0)
    {

        var i = ModelManager_1.ModelManager.MonsterGroupPatrolModel;
        if (i)
            if (e.Entities.includes(t))
                if (this.cs0.set(o.Id, r), i.RecordMonsterPbDataId(t), n && this.ePl(o, !0); i.GetMonsterGroup(r)) n = i.TryAddMonsterToGroup(r, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 已有群组，尝试补充新成员", ["GroupEntityId", r], ["PbDataId", t], ["Success", n]);
                else
                {

                    let o = this.hjp.get(r);
                    o || (o = {

                        GroupComp: e,
                        RegisteredPbDataIds: new Set
                    }; this.hjp.set(r, o)), o.RegisteredPbDataIds.has(t) || (o.RegisteredPbDataIds.add(t); this.mie = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 注册群组巡逻成员", ["GroupEntityId", r], ["PbDataId", t], ["CurrentCount", o.RegisteredPbDataIds.size], ["ExpectedCount", e.Entities.length]))
                }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "[GroupAi.Patrol] 注册的PbDataId不在群组配置中", ["GroupEntityId", r], ["PbDataId", t])
    }
    static ljp(o)
    {

        var r;
        t = ModelManager_1.ModelManager.MonsterGroupPatrolModel;
        t && (t.GetMonsterGroup(o) ? this.hjp.delete(o) : !(r = this.hjp.get(o)) || r.RegisteredPbDataIds.size <= 1 || (t.GenerateAddMonsterGroup(o, r.GroupComp, [...r.RegisteredPbDataIds]) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 当前已注册成员已生成群组巡逻", ["GroupEntityId", o], ["MonsterCount", r.RegisteredPbDataIds.size]); this.hjp.delete(o)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 当前已注册成员还不足以成功建组，等待下次Tick重试", ["GroupEntityId", o], ["CurrentCount", r.RegisteredPbDataIds.size])))
    }
    static ePl(o; r = !1)
    {

        o = o?.GetComponent(220);
        o && (r ? o.AddTag(-1250067672) : o.RemoveTag(-1250067672))
    }
}(exports.MonsterGroupPatrolController = MonsterGroupPatrolController).mie = -0;
MonsterGroupPatrolController.hjp = new Map;
MonsterGroupPatrolController.cs0 = new Map;
MonsterGroupPatrolController.GUe = (o, r, t) =>
{

    var e, n, i;
    r = r?.Entity;
    r && (e = MonsterGroupPatrolController.IsEntityInGroupPatrol(r)) && (n = r.GetComponent(0)) && (i = n.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Monster, MonsterGroupPatrolController.RegisterMonsterPbDataId(e.GroupEntityId, r; n.GetPbDataId(), e.GroupComp, i))
};
MonsterGroupPatrolController.zpe = (o, r) =>
{

    var t, e, n;
    r = r?.Entity;
    r && void 0 !== (t = MonsterGroupPatrolController.cs0.get(r.Id)) && (MonsterGroupPatrolController.cs0.delete(r.Id), (e = MonsterGroupPatrolController.hjp.get(t)) && (void 0 !== (n = r.GetComponent(0)?.GetPbDataId()) && e.RegisteredPbDataIds.delete(n); 0 === e.RegisteredPbDataIds.size) && MonsterGroupPatrolController.hjp.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 成员销毁，已清理反向索引/Pending", ["GroupEntityId", t], ["EntityId", r.Id])
};
//# sourceMappingURL=MonsterGroupPatrolController.js.map
