"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventStopSceneItemMove = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    SceneItemMoveComponent_1 = require("../../NewWorld/SceneItem/Common/Component/SceneItemMoveComponent"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventStopSceneItemMove extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.OPt = void 0
    }
    ExecuteNew(e, o) {
        e ? (this.OPt = e, e = this.OPt.EntityIds, this.CreateWaitEntityTask(e)) : (Log_1.Log.CheckError() &&
            Log_1.Log.Error("Event", 31, "参数配置错误"), this.FinishExecute(!1))
    }
    ExecuteWhenEntitiesReady() {
        if (this.OPt) {
            var e = this.OPt.EntityIds,
                o = [],
                t = Protocol_1.Aki.Protocol.hta.create(),
                r = (t.uta = [], this.OPt.StopType === IAction_1.EStopSceneItemMoveType.StopAtNextPos);
            for (const v of e) {
                var n = Protocol_1.Aki.Protocol.Sta.create(),
                    i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(v);
                if (i?.Valid) {
                    var l = i.Entity.GetComponent(142);
                    if (l?.Valid) {
                        let e = void 0;
                        r && (e = l.GetNextTarget());
                        var s = i.Entity.GetComponent(0),
                            c = i.Entity.GetComponent(1),
                            s = (n.F4n = MathUtils_1.MathUtils.NumberToLong(s.GetCreatureDataId()), n.P5n = c
                                .ActorLocationProxy, {
                                    Entity: i.Entity,
                                    Location: Vector_1.Vector.Create(c.ActorLocationProxy),
                                    Velocity: e?.HasTarget ? e?.Velocity : void 0
                                });
                        r && e.HasTarget && (n.P5n = e.Target, s.Location = Vector_1.Vector.Create(e.Target), s
                            .Velocity = e.Velocity), l.IsMoving && t.uta.push(n), o.push(s)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 31,
                        "Entity找不到SceneItemMoveComponent", ["entityId", v])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 31, "实体不合法", ["entityId", v])
            }
            Net_1.Net.Call(23742, t, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16562)
            });
            for (const M of o) {
                var _ = M.Entity.GetComponent(142),
                    a = (_.StopMove(), Vector_1.Vector.Create(M.Entity.GetComponent(1)
                        ?.ActorLocationProxy));
                M.Velocity && (a = Vector_1.Vector.Distance(a, M.Location) / M.Velocity.Size(), _.AddMoveTarget(
                    new SceneItemMoveComponent_1.MoveTarget(M.Location, a)))
            }
        }
    }
    OnReset() {
        this.OPt = void 0
    }
}
exports.LevelEventStopSceneItemMove = LevelEventStopSceneItemMove;
//# sourceMappingURL=LevelEventStopSceneItemMove.js.map
