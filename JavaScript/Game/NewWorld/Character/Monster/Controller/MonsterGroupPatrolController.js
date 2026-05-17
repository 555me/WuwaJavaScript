"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterGroupPatrolController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    INTERVAL_TIME = 1e3;
class MonsterGroupPatrolController extends ControllerBase_1.ControllerBase {
    static OnTick(o) {
        if (this.mie += o, !(this.mie < INTERVAL_TIME)) {
            this.mie = 0, this.ajp();
            o = ModelManager_1.ModelManager.MonsterGroupPatrolModel?.MonsterGroups;
            if (o && 0 !== o.size) {
                let t = void 0;
                for (const e of o) {
                    var r = e[1];
                    r.CheckMonsterValid() ? (r.HasMonsterInState(1) && r.ReadyToStartPatrol(), 2 === r.GetAllMonsterInState() && (r.RefreshCaptainAfterRegroup(), r.CheckMonsterMoveSpeed()), r.ShouldRemove() && (t = t || []).push(e[0])) : (t = t || []).push(e[0])
                }
                if (t)
                    for (const a of t) ModelManager_1.ModelManager.MonsterGroupPatrolModel?.RemoveMonsterGroup(a)
            }
        }
    }
    static ajp() {
        if (0 !== this.hjp.size)
            for (const t of this.hjp) this.ljp(t[0])
    }
    static RegisterMonsterPbDataId(o, t, r, e, a = !0) {
        var i = ModelManager_1.ModelManager.MonsterGroupPatrolModel;
        if (i)
            if (e.Entities.includes(r))
                if (i.RecordMonsterPbDataId(r), a && this.ePl(t, !0), i.GetMonsterGroup(o)) a = i.TryAddMonsterToGroup(o, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 已有群组，尝试补充新成员", ["GroupEntityId", o], ["PbDataId", r], ["Success", a]);
                else {
                    let t = this.hjp.get(o);
                    t || (t = {
                        GroupComp: e,
                        RegisteredPbDataIds: new Set
                    }, this.hjp.set(o, t)), t.RegisteredPbDataIds.has(r) || (t.RegisteredPbDataIds.add(r), this.mie = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 注册群组巡逻成员", ["GroupEntityId", o], ["PbDataId", r], ["CurrentCount", t.RegisteredPbDataIds.size], ["ExpectedCount", e.Entities.length]))
                }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "[GroupAi.Patrol] 注册的PbDataId不在群组配置中", ["GroupEntityId", o], ["PbDataId", r])
    }
    static ljp(t) {
        var o, r = ModelManager_1.ModelManager.MonsterGroupPatrolModel;
        r && (r.GetMonsterGroup(t) ? this.hjp.delete(t) : !(o = this.hjp.get(t)) || o.RegisteredPbDataIds.size <= 1 || (r.GenerateAddMonsterGroup(t, o.GroupComp, [...o.RegisteredPbDataIds]) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 当前已注册成员已生成群组巡逻", ["GroupEntityId", t], ["MonsterCount", o.RegisteredPbDataIds.size]), this.hjp.delete(t)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Patrol] 当前已注册成员还不足以成功建组，等待下次Tick重试", ["GroupEntityId", t], ["CurrentCount", o.RegisteredPbDataIds.size])))
    }
    static ePl(t, o = !1) {
        t = t?.GetComponent(220);
        t && (o ? t.AddTag(-1250067672) : t.RemoveTag(-1250067672))
    }
    static OnClear() {
        return this.hjp.clear(), !0
    }
}(exports.MonsterGroupPatrolController = MonsterGroupPatrolController).mie = -0, MonsterGroupPatrolController.hjp = new Map;
//# sourceMappingURL=MonsterGroupPatrolController.js.map