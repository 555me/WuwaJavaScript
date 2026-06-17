"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ClimbCapability = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    WuWaGoGlobal_1 = require("../../../WuWaGoGlobal"),
    WuWaGoUtil_1 = require("../../../WuWaGoUtil"),
    CapabilityBase_1 = require("./CapabilityBase"),
    COORD_EPSILON = .001;
class ClimbCapability extends CapabilityBase_1.CapabilityBase {
        async GroundToWall(a) {
            var o, t = this.Nc0();
            t && "Horizontal" === t.GridShape ? "Vertical" !== a.GridShape ? Log_1.Log.CheckError() && Log_1.Log
                .Error("WuWaGo", 18, "GroundToWall:目标不是V格", ["gridId", a.Id]) : this.Role.IsActorValid() && (o = a
                    .Coordinate.Z <= t.Coordinate.Z, this.Hc0(a), o = o ? 2 : 1, (o = WuWaGoGlobal_1.WuWaGoGlobal
                        .GetRoleClimbMontage(this.Role.Type, o)) ? (this.EnterClimbIdle(), await WuWaGoUtil_1
                        .WuWaGoUtil.PlayMontageWithRootMotion(this.Role, o), this.Role.SetStandGrid(a, t)) : Log_1
                    .Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "GroundToWall:缺少montage", ["type", this.Role
                        .Type
                    ])) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "GroundToWall:当前不在H格", [
                    "standGridId", t?.Id
                ])
        }
        async WallToGround(a) {
            var o, t = this.Nc0();
            t && "Vertical" === t.GridShape ? "Horizontal" !== a.GridShape ? Log_1.Log.CheckError() && Log_1.Log
                .Error("WuWaGo", 18, "WallToGround:目标不是H格", ["gridId", a.Id]) : this.Role.IsActorValid() && (this
                    .ExitClimbIdle(), o = a.Coordinate.Z > t.Coordinate.Z ? 3 : 4, (o = WuWaGoGlobal_1.WuWaGoGlobal
                        .GetRoleClimbMontage(this.Role.Type, o)) ? (await WuWaGoUtil_1.WuWaGoUtil
                        .PlayMontageWithRootMotion(this.Role, o), (o = this.Role.CharacterMovement)
                        ?.IsValid() && o.SetMovementMode(1, 0), o = this.jc0(a.Coordinate, !0), this.Role
                        .SetActorWorldLocation(o), this.Role.SetStandGrid(a, t)) : Log_1.Log.CheckError() && Log_1
                    .Log.Error("WuWaGo", 18, "WallToGround:缺少montage", ["type", this.Role.Type])) : Log_1.Log
                .CheckError() && Log_1.Log.Error("WuWaGo", 18, "WallToGround:当前不在V格", ["standGridId", t?.Id])
        }
        async MoveOnWall(a) {
            var o, t, i = this.Nc0();
            i && "Vertical" === i.GridShape ? "Vertical" !== a.GridShape ? Log_1.Log.CheckError() && Log_1.Log
                .Error("WuWaGo", 18, "MoveOnWall:目标不是V格", ["gridId", a.Id]) : this.Role.IsActorValid() && (
                    void 0 === (o = this.$c0(i, a)) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18,
                        "MoveOnWall:不支持的相邻关系（如拐角V）", ["from", i.Coordinate.ToString()], ["to", a.Coordinate
                            .ToString()
                        ]) : (t = WuWaGoGlobal_1.WuWaGoGlobal.GetRoleClimbMontage(this.Role.Type, o)) ? (this
                        .EnterClimbIdle(), await WuWaGoUtil_1.WuWaGoUtil.PlayMontageWithRootMotion(this.Role, t),
                        this.Role.SetStandGrid(a, i)) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18,
                        "MoveOnWall:缺少montage", ["type", this.Role.Type], ["action", o])) : Log_1.Log
            .CheckError() && Log_1.Log.Error("WuWaGo", 18, "MoveOnWall:当前不在V格", ["standGridId", i?.Id])
        }
        EnterClimbIdle() {
            var a = WuWaGoUtil_1.WuWaGoUtil.GetActorAnimInstance(this.Role, "EnterClimbIdle");
            a && (a.bIdleThreeState = !0, (a = this.Role.CharacterMovement) && a.SetMovementMode(5), this.Role
                .SetIsClimbing(!0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("WuWaGo", 18, "EnterClimbIdle", [
                "type", this.Role.Type
            ])
        }
        ExitClimbIdle() {
            var a = WuWaGoUtil_1.WuWaGoUtil.GetActorAnimInstance(this.Role, "EnterClimbIdle");
            a && (a.bIdleThreeState = !1, (a = this.Role.CharacterMovement) && a.SetMovementMode(1), this.Role
                .SetIsClimbing(!1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("WuWaGo", 18, "ExitClimbIdle", [
                "type", this.Role.Type
            ])
        }
        Nc0() {
            return ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId)
        }
        Hc0(a) {
            var o, t, i, l, r = this.Role.GetWorldLocation();
            r && ((l = a.WallFrame) ? (o = ModelManager_1.ModelManager.WuWaGoModel.GameData.OriginTransform, i = l
                .WallNormalX * l.OwnerSign, l = l.WallNormalY * l.OwnerSign, t = WuWaGoUtil_1.WuWaGoUtil
                .GetWorldPositionByCoordinate(o, a.Coordinate), i = WuWaGoUtil_1.WuWaGoUtil
                .GetWorldPositionByCoordinate(o, Vector_1.Vector.Create(a.Coordinate.X + i, a.Coordinate.Y +
                    l, a.Coordinate.Z)), l = Vector_1.Vector.Create(r.X + (i.X - t.X), r.Y + (i.Y - t.Y), r
                    .Z), WuWaGoUtil_1.WuWaGoUtil.ComputeFaceTowardsRotations(this.Role, l, o,
                    ClimbCapability.nz0, ClimbCapability.sz0), this.Role.SetActorWorldRotation(
                    ClimbCapability.nz0), this.Role.SetRotator(ClimbCapability.sz0)) : Log_1.Log
            .CheckError() && Log_1.Log.Error("WuWaGo", 18, "FaceTowardsWallNormal:拿不到wallFrame", ["vGrid", a
                .Coordinate.ToString()
            ]))
        }
        jc0(a, o) {
            var t = ModelManager_1.ModelManager.WuWaGoModel.GameData,
                t = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t.OriginTransform, a);
            return o && (a = this.Role.Mesh?.RelativeLocation.Z ?? 0, t.Z -= a), t
        }
        $c0(a, o) {
            var t = o.Coordinate.X - a.Coordinate.X,
                i = o.Coordinate.Y - a.Coordinate.Y,
                o = o.Coordinate.Z - a.Coordinate.Z;
            return Math.abs(t) < COORD_EPSILON && Math.abs(i) < COORD_EPSILON && Math.abs(o) > COORD_EPSILON ? 0 <
                o ? 5 : 6 : Math.abs(o) < COORD_EPSILON && (o = a.WallFrame) ? (a = o.WallNormalX * o.OwnerSign, (
                        t = t * -(o.WallNormalY * o.OwnerSign) + i * a) > COORD_EPSILON ? 8 : t < -COORD_EPSILON ?
                    7 : void 0) : void 0
        }
    }(exports.ClimbCapability = ClimbCapability)
    .nz0 = Rotator_1.Rotator.Create(), ClimbCapability.sz0 = Rotator_1.Rotator.Create();
//# sourceMappingURL=ClimbCapability.js.map
