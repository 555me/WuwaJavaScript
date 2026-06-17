"use strict";
var __decorate = this && this.__decorate || function (e, t, o, r) {
    var a, l = arguments.length,
        s = l < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, r);
    else
        for (var i = e.length - 1; 0 <= i; i--)(a = e[i]) && (s = (l < 3 ? a(s) : 3 < l ? a(t, o, s) : a(t, o)) ||
            s);
    return 3 < l && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSceneInteractController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CombatMessage_1 = require("./CombatMessage");
class RoleSceneInteractController extends ControllerBase_1.ControllerBase {
    static OnHookMoveNotify(e, t) {
        var o = e?.GetComponent(110);
        if (o?.Valid) {
            if ("CIl" === t.j6n) o.SimulateHookTargetEntity = void 0, o.SimulateHookTargetLocation || (o
                    .SimulateHookTargetLocation = Vector_1.Vector.Create()), o.SimulateHookTargetLocation.X = t
                .CIl.X, o.SimulateHookTargetLocation.Y = t.CIl.Y, o.SimulateHookTargetLocation.Z = t.CIl.Z;
            else if ("TVn" === t.j6n) {
                o.SimulateHookTargetLocation = void 0;
                const e = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils
                    .LongToNumber(t.TVn));
                o.SimulateHookTargetEntity = e
            }
        } else {
            o = e?.GetComponent(59);
            if (o?.Valid)
                if ("CIl" === t.j6n) o.SimulateInteractingTarget = void 0, o
                    .SimulateInteractingTargetLocation || (o.SimulateInteractingTargetLocation = Vector_1.Vector
                        .Create()), o.SimulateInteractingTargetLocation.X = t.CIl.X, o
                    .SimulateInteractingTargetLocation.Y = t.CIl.Y, o.SimulateInteractingTargetLocation.Z = t
                    .CIl.Z;
                else if ("TVn" === t.j6n)
                if (t.zBg === Protocol_1.Aki.Protocol.ZBg.Proto_Pull) {
                    var r = o;
                    const e = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils
                        .LongToNumber(t.TVn));
                    r.SimulatePullingTarget = e?.Entity?.GetComponent(92)
                } else {
                    o.SimulateInteractingTargetLocation = void 0;
                    const e = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils
                        .LongToNumber(t.TVn));
                    o.SimulateInteractingTarget = e?.Entity?.GetComponent(92)
                }
        }
    }
    static SendHookMovePush(e, t) {
        var o;
        e?.GetComponent(1)
            ?.IsAutonomousProxy && ((o = Protocol_1.Aki.Protocol.Ae_.create())
                .F4n = MathUtils_1.MathUtils.NumberToLong(e.GetComponent(0)
                    .GetCreatureDataId()), t.IsMovable() ? (o.j6n = "TVn", o.TVn = MathUtils_1.MathUtils
                    .NumberToLong(t.Entity.GetComponent(0)
                        .GetCreatureDataId())) : (o.j6n = "CIl", o.CIl = Protocol_1.Aki.Protocol.Gks.create(), o
                    .CIl.X = t.HookLocation.X, o.CIl.Y = t.HookLocation.Y, o.CIl.Z = t.HookLocation.Z),
                CombatMessage_1.CombatNet.Send(26826, e, o))
    }
    static SendPullCollectionPush(e, t) {
        var o;
        e?.GetComponent(1)
            ?.IsAutonomousProxy && ((o = Protocol_1.Aki.Protocol.Ae_.create())
                .F4n = MathUtils_1.MathUtils.NumberToLong(e.GetComponent(0)
                    .GetCreatureDataId()), o.zBg = Protocol_1.Aki.Protocol.ZBg.Proto_Pull, o.j6n = "TVn", o
                .TVn = MathUtils_1.MathUtils.NumberToLong(t.Entity.GetComponent(0)
                    .GetCreatureDataId()), CombatMessage_1.CombatNet.Send(26826, e, o))
    }
}
__decorate([CombatMessage_1.CombatNet.Listen("ZFn", !1)], RoleSceneInteractController, "OnHookMoveNotify", null),
    exports.RoleSceneInteractController = RoleSceneInteractController;
//# sourceMappingURL=RoleSceneInteractController.js.map
