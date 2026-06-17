"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterGroupEcologyController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    INTERVAL_TIME = 1e3;
class MonsterGroupEcologyController extends ControllerBase_1.ControllerBase {
        static OnClear() {
            return this.DH0.clear(), this.v20.clear(), !0
        }
        static OnTick(r) {
            if (this.mie += r, !(this.mie < INTERVAL_TIME)) {
                this.mie = 0, this.xH0();
                r = ModelManager_1.ModelManager.MonsterGroupEcologyModel?.EcologyGroups;
                if (r && 0 !== r.size) {
                    let o = void 0;
                    for (const n of r) {
                        var t = n[0],
                            e = n[1];
                        e.CheckMembersValid(), e.Tick(), e.ShouldRemove() && (o = o || [])
                            .push(t)
                    }
                    if (o)
                        for (const i of o) ModelManager_1.ModelManager.MonsterGroupEcologyModel?.RemoveEcologyGroup(
                            i)
                }
            }
        }
        static xH0() {
            if (0 !== this.DH0.size)
                for (const o of this.DH0) this.BH0(o[0])
        }
        static BH0(o) {
            var r = ModelManager_1.ModelManager.MonsterGroupEcologyModel;
            if (r) {
                var t = this.DH0.get(o);
                if (t) {
                    var e = r.GetEcologyGroup(o);
                    if (e) {
                        var n = [];
                        for (const a of t.RegisteredPbDataIds) e.HasMemberByPbDataId(a) || r
                            .TryAddMemberToEcologyGroup(o, a) || n.push(a);
                        0 === n.length ? this.DH0.delete(o) : t.RegisteredPbDataIds = new Set(n)
                    } else {
                        var i = t.GroupComp.Entities.length;
                        t.RegisteredPbDataIds.size < i || (r.GenerateAddEcologyGroup(o, t.GroupComp, [...t
                            .RegisteredPbDataIds
                        ]) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                            "[GroupAi.Ecology] 成功生成生态群组", ["GroupEntityId", o], ["MemberCount", t
                                .RegisteredPbDataIds.size
                            ]), this.DH0.delete(o)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                            "[GroupAi.Ecology] 当前已注册成员还不足以成功建组，等待下次Tick重试", ["GroupEntityId", o], [
                                "CurrentCount", t.RegisteredPbDataIds.size
                            ]))
                    }
                }
            }
        }
        static RegisterMonsterPbDataId(r, t, e, n) {
            if (ModelManager_1.ModelManager.MonsterGroupEcologyModel)
                if (n.Entities.includes(e)) {
                    this.v20.set(t.Id, r);
                    let o = this.DH0.get(r);
                    o || (o = {
                        GroupComp: n,
                        RegisteredPbDataIds: new Set
                    }, this.DH0.set(r, o)), o.RegisteredPbDataIds.has(e) || (o.RegisteredPbDataIds.add(e), this
                        .mie = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                            "[GroupAi.Ecology] 注册生态群组成员", ["GroupEntityId", r], ["PbDataId", e], [
                                "CurrentCount", o.RegisteredPbDataIds.size
                            ], ["ExpectedCount", n.Entities.length]))
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "[GroupAi.Ecology] 注册的PbDataId不在群组配置中", [
                    "GroupEntityId", r
                ], ["PbDataId", e])
        }
        static RemoveEntityFromMonsterGroup(o, r) {
            var t, e, n = MonsterGroupEcologyController.v20.get(o);
            void 0 !== n && (MonsterGroupEcologyController.v20.delete(o), t = !!(t = ModelManager_1.ModelManager
                    .MonsterGroupEcologyModel) && t.RemoveMemberOnEntityDestroyed(n, o), (e =
                    MonsterGroupEcologyController.DH0.get(n)) && (void 0 !== r && e.RegisteredPbDataIds.delete(
                    r), 0 === e.RegisteredPbDataIds.size) && MonsterGroupEcologyController.DH0.delete(n), Log_1
                .Log.CheckDebug()) && Log_1.Log.Debug("AI", 42,
                "[GroupAi.Ecology] 成员销毁，已同步清理 GroupInfo/反向索引/Pending", ["GroupEntityId", n], ["EntityId", o], [
                    "PbDataId", r
                ], ["RemovedFromGroup", t])
        }
        static CheckEntityInMonsterGroup(o) {
            var r = MonsterGroupEcologyController.v20.get(o);
            return (void 0 !== r && ModelManager_1.ModelManager.MonsterGroupEcologyModel?.EcologyGroups.get(r)
                ?.GroupInfo.has(o)) ?? !1
        }
        static GetMonsterInfoByEntityId(o) {
            var r = MonsterGroupEcologyController.v20.get(o);
            if (void 0 !== r) return ModelManager_1.ModelManager.MonsterGroupEcologyModel?.EcologyGroups.get(r)
                ?.GroupInfo.get(o)
        }
    }(exports.MonsterGroupEcologyController = MonsterGroupEcologyController)
    .mie = -0, MonsterGroupEcologyController.DH0 = new Map, MonsterGroupEcologyController.v20 = new Map;
//# sourceMappingURL=MonsterGroupEcologyController.js.map
