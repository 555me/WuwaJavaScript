"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckEntityGravityDirection = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckEntityGravityDirection extends LevelGeneralBase_1.LevelConditionBase {
        Hj_(e) {
            switch (e) {
                case "PositiveX":
                    return Vector_1.Vector.Create(1, 0, 0);
                case "PositiveY":
                    return Vector_1.Vector.Create(0, 1, 0);
                case "PositiveZ":
                    return Vector_1.Vector.Create(0, 0, 1);
                case "NegativeX":
                    return Vector_1.Vector.Create(-1, 0, 0);
                case "NegativeY":
                    return Vector_1.Vector.Create(0, -1, 0);
                case "NegativeZ":
                    return Vector_1.Vector.Create(0, 0, -1)
            }
            return Vector_1.Vector.Create(0, 0, 0)
        }
        $j_(e) {
            var t, i = e.Entity.GetComponent(192);
            return (i = i || e.Entity.GetComponent(253)) ? MathUtils_1.MathUtils.RoundVector(i.GravityDirect,
                LevelConditionCheckEntityGravityDirection.L$C) : (i = e.Entity.GetComponent(1)) ? (t = Vector_1
                .Vector.Create(0, 0, 0), i.ActorQuatProxy.RotateVector(LevelConditionCheckEntityGravityDirection
                    .Wj_, t), MathUtils_1.MathUtils.RoundVector(t, LevelConditionCheckEntityGravityDirection
                    .L$C)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 72,
                "[CheckEntityGravityDirection] 实体获取BaseActorComponent失败", ["entityHandle", e]))
        }
        rLd(t, i, r) {
            var e = LevelGamePlayUtils_1.LevelGamePlayUtils.GetCheckTargetConditionEntityHandles(t.Target, i, r);
            if (0 === e.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelCondition", 72,
                "[CheckEntityGravityDirection] 没有符合条件的联机判断的玩家或者指定的实体", ["config", t], ["inTrigger", i], [
                    "context", r
                ]), !1;
            for (const a of e) {
                if (!a?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 72,
                    "[CheckEntityGravityDirection] 联机条件判断的玩家或者指定的实体无效", ["entityHandle", a]), !1;
                var o = this.$j_(a);
                if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 72,
                    "[CheckEntityGravityDirection] 联机条件判断的玩家或者指定的实体重力无效", ["entityHandle", a]), !1;
                let e = void 0;
                switch (t.GravityDirection.Type) {
                    case "SelfRotation":
                        var n = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(i, r);
                        if (n?.Valid) {
                            if (e = this.$j_(n)) break;
                            Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 72,
                                "[CheckEntityGravityDirection] 使用实体朝向计算，重力方向计算错误", ["selfHandle", n])
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 72,
                            "[CheckEntityGravityDirection] 使用实体朝向计算，实体无效", ["selfHandle", n]);
                        return !1;
                    case "VectorInfo":
                        e = Vector_1.Vector.Create(t.GravityDirection.Direction.X, t.GravityDirection.Direction.Y, t
                            .GravityDirection.Direction.Z);
                        break;
                    case "WorldAxis":
                        e = this.Hj_(t.GravityDirection.WorldAxis);
                        break;
                    case "EntityGravity":
                        n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.GravityDirection
                            .EntityId);
                        if (!n?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 72,
                            "[CheckEntityGravityDirection] 指定的实体无效", ["specificEntityHandle", n]), !1;
                        e = this.$j_(n);
                        break;
                    default:
                        return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 72,
                            "[CheckEntityGravityDirection] 未实现的重力方向配置"), !1
                }
                return void 0 === e ? !1 : e.Equals(o, LevelConditionCheckEntityGravityDirection.b$C)
            }
            return !0
        }
        CheckNew(e, t, i) {
            t = this.rLd(e, t, i);
            return e.IsNotInTargetDirection ? !t : t
        }
    }(exports.LevelConditionCheckEntityGravityDirection = LevelConditionCheckEntityGravityDirection)
    .Wj_ = Vector_1.Vector.DownVectorProxy, LevelConditionCheckEntityGravityDirection.L$C = 3,
    LevelConditionCheckEntityGravityDirection.b$C = .001;
//# sourceMappingURL=LevelConditionCheckEntityGravityDirection.js.map
