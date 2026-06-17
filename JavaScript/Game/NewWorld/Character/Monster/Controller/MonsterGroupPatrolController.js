"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterGroupPatrolController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    INTERVAL_TIME = 1e3;
class MonsterGroupPatrolController extends ControllerBase_1.ControllerBase {
        static OnClear() {
            return this.Azp.clear(), this.v20.clear(), !0
        }
        static OnTick(r) {
            if (this.mie += r, !(this.mie < INTERVAL_TIME)) {
                this.mie = 0, this.Uzp();
                r = ModelManager_1.ModelManager.MonsterGroupPatrolModel?.MonsterGroups;
                if (r && 0 !== r.size) {
                    let o = void 0;
                    var t = TimerSystem_1.FlowTimeTimerSystem.Now;
                    for (const n of r) {
                        var e = n[1];
                        e.HasMonsterInState(1) && e.ReadyToStartPatrol(), 2 === e.GetAllMonsterInState() && e
                            .CheckMonsterMoveSpeed(), e.TickWatchdog(t), e.ShouldRemove() && (o = o || [])
                            .push(n[0])
                    }
                    if (o)
                        for (const a of o) ModelManager_1.ModelManager.MonsterGroupPatrolModel?.RemoveMonsterGroup(
                            a)
                }
            }
        }
        static Uzp() {
            if (0 !== this.Azp.size)
                for (const o of this.Azp) this.Dzp(o[0])
        }
        static IsEntityInGroupPatrol(o) {
            var o = o.GetComponent(0);
            return !!o && !(o.GetOwnerIncId() <= 0 || o.GetEntityConfigType() !== Protocol_1.Aki.Protocol.rLs.F6n ||
                !(o = ModelManager_1.ModelManager.CreatureModel.GetEntityOwner(ModelManager_1.ModelManager
                    .GameModeModel.MapConfig.MapId, o.GetPbDataId())) || "Entity" !== o.Type || !(o =
                    ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(o.EntityId)) || (0,
                    IComponent_1.getComponent)(o.ComponentsData, "GroupAiComponent")
                ?.Option.Type !== IComponent_1.EGroupAiMode.Patrol)
        }
        static RegisterMonsterPbDataId(r, o, t, e, n = !0) {
            var a = ModelManager_1.ModelManager.MonsterGroupPatrolModel;
            if (a)
                if (e.Entities.includes(t))
                    if (this.v20.set(o.Id, r), n && this.ePl(o), a.GetMonsterGroup(r)) n = a.TryAddMonsterToGroup(r,
                        t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 已有群组，尝试补充新成员",
                        ["GroupEntityId", r], ["PbDataId", t], ["Success", n]);
                    else {
                        let o = this.Azp.get(r);
                        o || (o = {
                            GroupComp: e,
                            RegisteredPbDataIds: new Set
                        }, this.Azp.set(r, o)), o.RegisteredPbDataIds.has(t) || (o.RegisteredPbDataIds.add(t),
                            this.mie = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                                "[GroupAi.Patrol] 注册群组巡逻成员", ["GroupEntityId", r], ["PbDataId", t], [
                                    "CurrentCount", o.RegisteredPbDataIds.size
                                ], ["ExpectedCount", e.Entities.length]))
                    }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "[GroupAi.Patrol] 注册的PbDataId不在群组配置中", [
                "GroupEntityId", r
            ], ["PbDataId", t])
        }
        static Dzp(o) {
            var r, t = ModelManager_1.ModelManager.MonsterGroupPatrolModel;
            t && (t.GetMonsterGroup(o) ? this.Azp.delete(o) : !(r = this.Azp.get(o)) || r.RegisteredPbDataIds
                .size <= 1 || (t.CreateGroup(o, r.GroupComp, [...r.RegisteredPbDataIds]) ? (Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 当前已注册成员已生成群组巡逻", [
                            "GroupEntityId", o
                        ], ["MonsterCount", r.RegisteredPbDataIds.size]), this.Azp.delete(o)) : Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 当前已注册成员还不足以成功建组，等待下次Tick重试", [
                        "GroupEntityId", o
                    ], ["CurrentCount", r.RegisteredPbDataIds.size])))
        }
        static ePl(o) {
            (o?.GetComponent(221))
            ?.AddTag(-1250067672)
        }
        static RemoveEntityFromMonsterGroup(o, r) {
            var t, e, n = MonsterGroupPatrolController.v20.get(o);
            void 0 !== n && (t = !!(t = ModelManager_1.ModelManager.MonsterGroupPatrolModel) && t
                .RemoveMemberOnEntityDestroyed(n, o), MonsterGroupPatrolController.v20.delete(o), (e =
                    MonsterGroupPatrolController.Azp.get(n)) && (e.RegisteredPbDataIds.delete(r), 0 === e
                    .RegisteredPbDataIds.size) && MonsterGroupPatrolController.Azp.delete(n), Log_1.Log
                .CheckDebug()) && Log_1.Log.Debug("AI", 42,
                "[GroupAi.Patrol] 成员销毁，已同步清理 GroupInfo/反向索引/Pending", ["GroupEntityId", n], ["EntityId", o], [
                    "PbDataId", r
                ], ["RemovedFromGroup", t])
        }
    }(exports.MonsterGroupPatrolController = MonsterGroupPatrolController)
    .mie = -0, MonsterGroupPatrolController.Azp = new Map, MonsterGroupPatrolController.v20 = new Map;
//# sourceMappingURL=MonsterGroupPatrolController.js.map
