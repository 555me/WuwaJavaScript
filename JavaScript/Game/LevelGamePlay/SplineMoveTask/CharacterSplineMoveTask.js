"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterSplineMoveTask = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterUnifiedStateTypes_1 = require(
        "../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    SplineMoveTaskBase_1 = require("./SplineMoveTaskBase"),
    CHARACTER_TRACE_DISTANCE = 50;
class CharacterSplineMoveTask extends SplineMoveTaskBase_1.SplineMoveTaskBase {
        constructor(e, t, i) {
            super(e), this.Spline = t, this.SplineData = i, this.gLe = void 0, this.RCl = !1, this.il = 0, this
                .wXt = 0, this.B7 = void 0, this.xsa = (e, t) => {
                    this.EntityHandle?.Entity?.Valid && t !== CharacterUnifiedStateTypes_1.ECharPositionState
                        .Climb && (t = this.EntityHandle.Entity.GetComponent(50)) && t.IsMovingToLocation() && (
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "MoveWithSpline打断墙上移动"), t
                            .StopMoveWithCallback(2, "CharacterSplineMoveTask.MoveAlongPath"))
                }
        }
        static Create(e, t) {
            e = new CharacterSplineMoveTask(e, t.Spline, t.SplineData);
            return e.gLe = t.EventParam, e.RCl = t.NoSyncPoint, e.B7 = t.Callback, e
        }
        OnStartTask() {
            switch (super.OnStartTask(), this.SplineData.Type) {
                case IComponent_1.ESplineType.Patrol:
                    this.r1p();
                    break;
                case IComponent_1.ESplineType.ContinuesVariableSpeedMovement:
                    this.o1p()
            }
        }
        OnEndTask(e) {
            switch (super.OnEndTask(e), this.SplineData.Type) {
                case IComponent_1.ESplineType.Patrol:
                    this.n1p();
                    break;
                case IComponent_1.ESplineType.ContinuesVariableSpeedMovement:
                    this.s1p()
            }
            this.B7?.(e)
        }
        r1p() {
            var e, t = this.EntityHandle.Entity.GetComponent(52);
            t?.IsAiDriver && (e = this.EntityHandle.Entity.GetComponent(1), Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "LevelEvent", 7, "当前实体正在由AI行为树驱动，请检查需求设计是否合理（沿着样条移动）", ["PbDataId", this.EntityHandle
                        .PbDataId
                    ], ["Name", e.Owner.GetName()]), t.DisableAi("LevelEventMoveWithSpline")), this.EntityHandle
                .Entity.GetComponent(0)
                ?.IsNpc() && this.gLe?.NpcFollow ? (this.EntityHandle.Entity.GetComponent(203)
                    ?.PauseAi("StartMoveWithSpline"), EventSystem_1.EventSystem.EmitWithTarget(this.EntityHandle
                        .Entity, EventDefine_1.EEventName.StartMoveWithSpline, this.gLe, this.RCl, e => {
                            this.EndTask(e)
                        })) : this.gLe?.MoveOnWallConfig ? (e = this.EntityHandle.Entity.GetComponent(337)) ? ((t =
                        Vector_1.Vector.Create())
                    .FromConfigVector(this.gLe?.MoveOnWallConfig.WallDetectDir), Rotator_1.Rotator.Create(t.Y, t.Z,
                        t.X)
                    .Vector(t), e.EnterSplineClimb(this.Spline, t, e => {
                        this.EndTask(e)
                    })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 82,
                    "[CharacterSplineMoveTask] 样条跑墙失败，无SplineClimbComponent"), this.EndTask(!1)) : (this.LCl(), this
                    .ODe())
        }
        n1p() {
            var e, t, i = this.EntityHandle.Entity.GetComponent(3);
            i?.Actor.CapsuleComponent.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel
                    .PawnPlayer, 2), this.gLe?.CheckClimb && this.EntityHandle?.Entity?.Valid && EventSystem_1
                .EventSystem.HasWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName
                    .CharOnPositionStateChanged, this.xsa) && EventSystem_1.EventSystem.RemoveWithTarget(this
                    .EntityHandle.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.xsa), i
                ?.ClearInput(), "Player" === this.gLe?.MoveTarget.Type && (i = this.EntityHandle.Entity
                    .GetComponent(50), e = this.EntityHandle.Entity.GetComponent(114), i && (i.StopMove(!1,
                            "CharacterSplineMoveTask.EndPatrolSplineMoveTask"), t = e?.MoveState, i.ResetMaxSpeed(
                        t)), this.gLe?.CheckClimb && (i = this.EntityHandle.Entity.GetComponent(38)) && e && e
                    .PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb && i.KickWallExit(), (
                        t = this.EntityHandle.Entity.GetComponent(69))
                    ?.ClearMoveVectorCache(), t?.SetActive(!0)), this.EntityHandle.Entity.GetComponent(50)
                .IsSpecialMove = !1, this.EntityHandle.Entity.GetComponent(0)
                ?.IsNpc() && this.gLe?.NpcFollow && this.EntityHandle.Entity.GetComponent(203)
                ?.ResumeAi("StartMoveWithSpline"), this.EntityHandle.Entity.GetComponent(52)
                ?.EnableAi("LevelEventMoveWithSpline")
        }
        nKl(e, t) {
            var i = ModelManager_1.ModelManager.TraceElementModel.CommonStartLocation,
                r = (i.Set(e.X, e.Y, e.Z), this.gLe.CheckClimb.Direction),
                s = CharacterSplineMoveTask.Gco,
                a = CharacterSplineMoveTask.jye,
                r = (s.Set(r.Y ?? 0, r.Z ?? 0, r.X ?? 0), s.Vector(a), a.Normalize(), a.MultiplyEqual(this.gLe
                    .CheckClimb.Distance), ModelManager_1.ModelManager.TraceElementModel.CommonEndLocation),
                s = (r.Set(e.X + a.X, e.Y + a.Y, e.Z + a.Z), ModelManager_1.ModelManager.TraceElementModel
                    .GetLineTrace()),
                e = (s.WorldContextObject = t.Owner, s.ActorsToIgnore.Empty(), s.ActorsToIgnore.Add(t.Owner),
                    TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, i), TraceElementCommon_1
                    .TraceElementCommon.SetEndLocation(s, r), TraceElementCommon_1.TraceElementCommon.LineTrace(s,
                        "MoveWithSplineDetectClimb")),
                a = s.HitResult;
            return s.ClearCacheData(), [e, a]
        }
        sKl(e) {
            var t, i, r, s = this.EntityHandle.Entity.GetComponent(1),
                a = this.nKl(e, s.Owner);
            return a[0] ? (a = a[1], t = CharacterSplineMoveTask.jye, TraceElementCommon_1.TraceElementCommon
                .GetImpactNormal(a, 0, t), t.MultiplyEqual(CHARACTER_TRACE_DISTANCE), i =
                CharacterSplineMoveTask.RTe, TraceElementCommon_1.TraceElementCommon.GetImpactPoint(a, 0, i), i
                .AdditionEqual(t), r = (a = this.EntityHandle.Entity.GetComponent(191))
                .GetMeshTransform(), s.SetActorLocation(i.ToUeVector(), "MoveWithSplineDetectClimb", !0), a
                .SetModelBuffer(r, 10), (s = t)
                .UnaryNegation(s), this.EntityHandle.Entity.GetComponent(114)
                ?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb || (this.EntityHandle
                    .Entity.GetComponent(38)
                    ?.DetectClimbWithDirect(!1, s.ToUeVector(), !0) ?? !1)) : (Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("AI", 42, "MoveWithSpline上墙失败,射线检测不到墙面", ["loc", e]), !1)
        }
        ODe() {
            if (this.SplineData.Type !== IComponent_1.ESplineType.Patrol) this.EndTask(!1);
            else {
                if (this.gLe?.CheckClimb) {
                    var t = this.EntityHandle.Entity.GetComponent(1);
                    let e = this.sKl(t.ActorLocationProxy);
                    if (e || (n = this.gLe.CheckClimb.FallBackClimbPointId) && (n = ModelManager_1.ModelManager
                            .CreatureModel.GetCompleteEntityData(n))
                        ?.Transform && (n = {
                            X: n.Transform.Pos.X ?? 0,
                            Y: n.Transform.Pos.Y ?? 0,
                            Z: n.Transform.Pos.Z ?? 0
                        }, Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "MoveWithSpline当前位置上墙失败，启用保底检测", [
                            "CurrentLoc", t.ActorLocationProxy
                        ], ["DefaultLoc", n]), e = this.sKl(n)), !e) return Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                        "AI", 42, "MoveWithSpline上墙失败"), void this.EndTask(!1)
                }
                var i = this.SplineData && this.SplineData.Points.length,
                    r = [];
                for (let e = this.il; e <= this.wXt; ++e) r.push(Vector_1.Vector.Create(this.Spline
                    .D_GetLocationAtSplinePoint(e, 1)));
                var s = [];
                for (let e = this.il; e <= this.wXt; ++e) {
                    var a, o = e - this.il,
                        o = {
                            Index: o,
                            Position: r[o]
                        };
                    i && ((a = this.SplineData.Points[e])
                        ?.MoveSpeed && (o.MoveSpeed = a.MoveSpeed), a?.MoveState && (o.MoveState = a.MoveState),
                        a?.CharPositionState) && (o.PosState = this.Yia(a.CharPositionState)), s.push(o)
                }
                var t = {
                        Points: s,
                        Navigation: this.SplineData?.IsNavigation ?? !1,
                        IsFly: this.gLe?.IsFollowStrictly ?? this.SplineData?.IsFloating ?? !1,
                        DebugMode: !0,
                        Loop: !1,
                        UseNearestPoint: !0,
                        Callback: e => {
                            1 === e ? this.EndTask(!0) : this.EndTask(!1)
                        },
                        ReturnFalseWhenNavigationFailed: !1,
                        NoAsyncPoint: this.RCl,
                        StartIndex: this.gLe?.CheckClimb && 1 < s.length ? 1 : 0
                    },
                    n = (this.SplineData?.CycleOption && this.SplineData.CycleOption.Type === IComponent_1
                        .EPatrolCycleMode.Loop && (t.Loop = !0, t.CircleMove = this.SplineData.CycleOption
                        .IsCircle), this.SplineData?.TurnSpeed && (t.TurnSpeed = this.SplineData.TurnSpeed), this
                        .EntityHandle.Entity.GetComponent(50));
                n.IsMovingToLocation() && n.StopMoveWithCallback(1, "CharacterSplineMoveTask.MoveAlongPath"), this
                    .EntityHandle.Entity.GetComponent(3)
                    ?.Actor.CapsuleComponent.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel
                        .PawnPlayer, 0), n.MoveAlongPath(t, "CharacterSplineMoveTask.MoveAlongPath"), this.gLe
                    ?.CheckClimb && this.EntityHandle.Entity?.Valid && !EventSystem_1.EventSystem.HasWithTarget(this
                        .EntityHandle.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.xsa) &&
                    EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName
                        .CharOnPositionStateChanged, this.xsa)
            }
        }
        LCl() {
            var e = this.Spline.GetNumberOfSplinePoints();
            this.il = this.gLe.StartPointIndex ? MathUtils_1.MathUtils.Clamp(this.gLe.StartPointIndex, 0, e - 1) :
                0, this.wXt = this.gLe.EndPointIndex ? MathUtils_1.MathUtils.Clamp(this.gLe.EndPointIndex, 0, e -
                1) : e - 1
        }
        Yia(e) {
            switch (e) {
                case 0:
                    return CharacterUnifiedStateTypes_1.ECharPositionState.Ground;
                case 2:
                    return CharacterUnifiedStateTypes_1.ECharPositionState.Air;
                default:
                    return CharacterUnifiedStateTypes_1.ECharPositionState.Ground
            }
        }
        o1p() {
            "Entity" !== this.gLe?.MoveTarget.Type || this.gLe?.MoveTarget.MoveDriveMode?.Type !== IAction_1
                .ESplineMoveDriveMode.PositionDriven ? this.EndTask(!1) : this.a1p(this.EntityHandle.Entity, {
                    SplineId: this.gLe.SplineEntityId,
                    ForceToFirstPoint: !!this.gLe?.IsForceToFirstPoint,
                    StartFromNearest: !0,
                    FixedPitch: !!this.gLe.MoveTarget.MoveDriveMode.IsFixedPitch,
                    OnMoveEndHandle: e => {
                        this.EndTask(e)
                    }
                })
        }
        a1p(e, t) {
            const i = ControllerHolder_1.ControllerHolder.VehiclePathMoveController.CreateMoveTaskFromSplineId(e, t
                .SplineId);
            var r;
            i?.IsValid() && (i.NeedSync = t.NeedSync ?? !0, i.SimulateRotation = t.SimulateRotation ?? !0, i
                .FixedPitch = t.FixedPitch ?? !1, i.KeepForward = t.KeepForward ?? !1, i.EnableDynamicGravity(!!
                    t.DynamicGravity), i.OnMoveEndHandle = t.OnMoveEndHandle, r = t.StartFromNearest ?
                ControllerHolder_1.ControllerHolder.VehiclePathMoveController.FindNearestNextPoint(e, i
                    .CurveInfo.SplineCurve) : 0, i.JumpToPoint(r), !t.ForceToFirstPoint && (i
                    .GetTransformAtSplineIndex(r, CharacterSplineMoveTask.Lih), r = i.CurveInfo.SplineConfig
                    ?.TransitionSpeed || i.CurveInfo.SplineCurve.GetSplineLength() / i.CurveInfo.TotalTime, (e =
                        ControllerHolder_1.ControllerHolder.VehiclePathMoveController.CreateMoveToTask(e,
                            CharacterSplineMoveTask.Lih, r))
                    ?.IsValid()) ? (e.CurveInfo.SplineId = -t.SplineId, e.NeedSync = t.NeedSync ?? !0, e
                    .SimulateRotation &&= t.SimulateRotation ?? !0, e.OnMoveEndHandle = e => {
                        e ? (ControllerHolder_1.ControllerHolder.VehiclePathMoveController.AddSplineMoveTask(i),
                            t.OnArriveStartPointHandle?.(e)) : t.OnMoveEndHandle?.(!1)
                    }, ControllerHolder_1.ControllerHolder.VehiclePathMoveController.AddSplineMoveTask(e)) :
                ControllerHolder_1.ControllerHolder.VehiclePathMoveController.AddSplineMoveTask(i))
        }
        s1p() {}
    }(exports.CharacterSplineMoveTask = CharacterSplineMoveTask)
    .Gco = Rotator_1.Rotator.Create(), CharacterSplineMoveTask.jye = Vector_1.Vector.Create(), CharacterSplineMoveTask
    .RTe = Vector_1.Vector.Create(), CharacterSplineMoveTask.Lih = Transform_1.Transform.Create();
//# sourceMappingURL=CharacterSplineMoveTask.js.map
