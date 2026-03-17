"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterSplineMoveTask = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterUnifiedStateTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    SplineMoveTaskBase_1 = require("./SplineMoveTaskBase"),
    CHARACTER_TRACE_DISTANCE = 50;
class CharacterSplineMoveTask extends SplineMoveTaskBase_1.SplineMoveTaskBase {
    constructor(e, t, i) {
        super(e), this.Spline = t, this.SplineData = i, this.gLe = void 0, this.RCl = !1, this.il = 0, this.wXt = 0, this.B7 = void 0, this.xsa = (e, t) => {
            this.EntityHandle?.Entity?.Valid && t !== CharacterUnifiedStateTypes_1.ECharPositionState.Climb && (t = this.EntityHandle.Entity.GetComponent(48)) && t.IsMovingToLocation() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "MoveWithSpline打断墙上移动"), t.MoveToLocationEnd(2))
        }
    }
    static Create(e, t) {
        e = new CharacterSplineMoveTask(e, t.Spline, t.SplineData);
        return e.gLe = t.EventParam, e.RCl = t.NoSyncPoint, e.B7 = t.Callback, e
    }
    OnStartTask() {
        super.OnStartTask();
        var e, t = this.EntityHandle.Entity.GetComponent(50);
        t?.IsAiDriver && (e = this.EntityHandle.Entity.GetComponent(1), Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 7, "当前实体正在由AI行为树驱动，请检查需求设计是否合理（沿着样条移动）", ["PbDataId", this.EntityHandle.PbDataId], ["Name", e.Owner.GetName()]), t.DisableAi("LevelEventMoveWithSpline")), this.EntityHandle.Entity.GetComponent(0)?.IsNpc() && this.gLe?.NpcFollow ? (this.EntityHandle.Entity.GetComponent(200)?.PauseAi("StartMoveWithSpline"), EventSystem_1.EventSystem.EmitWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.StartMoveWithSpline, this.gLe, this.RCl, e => {
            this.EndTask(e)
        })) : this.gLe?.MoveOnWallConfig ? (e = this.EntityHandle.Entity.GetComponent(330)) ? ((t = Vector_1.Vector.Create()).FromConfigVector(this.gLe?.MoveOnWallConfig.WallDetectDir), Rotator_1.Rotator.Create(t.Y, t.Z, t.X).Vector(t), e.EnterSplineClimb(this.Spline, t, e => {
            this.EndTask(e)
        })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 82, "[CharacterSplineMoveTask] 样条跑墙失败，无SplineClimbComponent"), this.EndTask(!1)) : (this.LCl(), this.ODe())
    }
    OnEndTask(e) {
        super.OnEndTask(e);
        var t, i, s = this.EntityHandle.Entity.GetComponent(3);
        s?.Actor.CapsuleComponent.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer, 2), this.gLe?.CheckClimb && this.EntityHandle?.Entity?.Valid && EventSystem_1.EventSystem.HasWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.xsa) && EventSystem_1.EventSystem.RemoveWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.xsa), s?.ClearInput(), "Player" === this.gLe?.MoveTarget.Type && (s = this.EntityHandle.Entity.GetComponent(48), t = this.EntityHandle.Entity.GetComponent(111), s && (s.StopMove(!1), i = t?.MoveState, s.ResetMaxSpeed(i)), this.gLe?.CheckClimb && (s = this.EntityHandle.Entity.GetComponent(36)) && t && t.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb && s.KickWallExit(), (i = this.EntityHandle.Entity.GetComponent(67))?.ClearMoveVectorCache(), i?.SetActive(!0)), this.EntityHandle.Entity.GetComponent(48).IsSpecialMove = !1, this.EntityHandle.Entity.GetComponent(0)?.IsNpc() && this.gLe?.NpcFollow && this.EntityHandle.Entity.GetComponent(200)?.ResumeAi("StartMoveWithSpline"), this.EntityHandle.Entity.GetComponent(50)?.EnableAi("LevelEventMoveWithSpline"), this.B7?.(e)
    }
    nKl(e, t) {
        var i = ModelManager_1.ModelManager.TraceElementModel.CommonStartLocation,
            s = (i.Set(e.X, e.Y, e.Z), this.gLe.CheckClimb.Direction),
            r = CharacterSplineMoveTask.Gco,
            h = CharacterSplineMoveTask.jye,
            s = (r.Set(s.Y ?? 0, s.Z ?? 0, s.X ?? 0), r.Vector(h), h.Normalize(), h.MultiplyEqual(this.gLe.CheckClimb.Distance), ModelManager_1.ModelManager.TraceElementModel.CommonEndLocation),
            r = (s.Set(e.X + h.X, e.Y + h.Y, e.Z + h.Z), ModelManager_1.ModelManager.TraceElementModel.GetLineTrace()),
            e = (r.WorldContextObject = t.Owner, r.ActorsToIgnore.Empty(), r.ActorsToIgnore.Add(t.Owner), TraceElementCommon_1.TraceElementCommon.SetStartLocation(r, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(r, s), TraceElementCommon_1.TraceElementCommon.LineTrace(r, "MoveWithSplineDetectClimb")),
            h = r.HitResult;
        return r.ClearCacheData(), [e, h]
    }
    sKl(e) {
        var t, i, s, r = this.EntityHandle.Entity.GetComponent(1),
            h = this.nKl(e, r.Owner);
        return h[0] ? (h = h[1], t = CharacterSplineMoveTask.jye, TraceElementCommon_1.TraceElementCommon.GetImpactNormal(h, 0, t), t.MultiplyEqual(CHARACTER_TRACE_DISTANCE), i = CharacterSplineMoveTask.RTe, TraceElementCommon_1.TraceElementCommon.GetImpactPoint(h, 0, i), i.AdditionEqual(t), s = (h = this.EntityHandle.Entity.GetComponent(188)).GetMeshTransform(), r.SetActorLocation(i.ToUeVector(), "MoveWithSplineDetectClimb", !0), h.SetModelBuffer(s, 10), (r = t).UnaryNegation(r), this.EntityHandle.Entity.GetComponent(111)?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb || (this.EntityHandle.Entity.GetComponent(36)?.DetectClimbWithDirect(!1, r.ToUeVector(), !0) ?? !1)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "MoveWithSpline上墙失败,射线检测不到墙面", ["loc", e]), !1)
    }
    ODe() {
        if (this.gLe?.CheckClimb) {
            var t = this.EntityHandle.Entity.GetComponent(1);
            let e = this.sKl(t.ActorLocationProxy);
            if (e || (o = this.gLe.CheckClimb.FallBackClimbPointId) && (o = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(o))?.Transform && (o = {
                    X: o.Transform.Pos.X ?? 0,
                    Y: o.Transform.Pos.Y ?? 0,
                    Z: o.Transform.Pos.Z ?? 0
                }, Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "MoveWithSpline当前位置上墙失败，启用保底检测", ["CurrentLoc", t.ActorLocationProxy], ["DefaultLoc", o]), e = this.sKl(o)), !e) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42, "MoveWithSpline上墙失败"), void this.EndTask(!1)
        }
        var i = this.SplineData && this.SplineData.Points.length,
            s = [];
        for (let e = this.il; e <= this.wXt; ++e) s.push(Vector_1.Vector.Create(this.Spline.D_GetLocationAtSplinePoint(e, 1)));
        var r = [];
        for (let e = this.il; e <= this.wXt; ++e) {
            var h, a = e - this.il,
                a = {
                    Index: a,
                    Position: s[a]
                };
            i && ((h = this.SplineData.Points[e])?.MoveSpeed && (a.MoveSpeed = h.MoveSpeed), h?.MoveState) && (a.MoveState = h.MoveState), r.push(a)
        }
        var t = {
                Points: r,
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
                StartIndex: this.gLe?.CheckClimb && 1 < r.length ? 1 : 0
            },
            o = (this.SplineData?.CycleOption && this.SplineData.CycleOption.Type === IComponent_1.EPatrolCycleMode.Loop && (t.Loop = !0, t.CircleMove = this.SplineData.CycleOption.IsCircle), this.SplineData?.TurnSpeed && (t.TurnSpeed = this.SplineData.TurnSpeed), this.EntityHandle.Entity.GetComponent(48));
        o.IsMovingToLocation() && o.MoveToLocationEnd(1), this.EntityHandle.Entity.GetComponent(3)?.Actor.CapsuleComponent.SetCollisionResponseToChannel(QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer, 0), o.MoveAlongPath(t), this.gLe?.CheckClimb && this.EntityHandle.Entity?.Valid && !EventSystem_1.EventSystem.HasWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.xsa) && EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged, this.xsa)
    }
    LCl() {
        var e = this.Spline.GetNumberOfSplinePoints();
        this.il = this.gLe.StartPointIndex ? MathUtils_1.MathUtils.Clamp(this.gLe.StartPointIndex, 0, e - 1) : 0, this.wXt = this.gLe.EndPointIndex ? MathUtils_1.MathUtils.Clamp(this.gLe.EndPointIndex, 0, e - 1) : e - 1
    }
}(exports.CharacterSplineMoveTask = CharacterSplineMoveTask).Gco = Rotator_1.Rotator.Create(), CharacterSplineMoveTask.jye = Vector_1.Vector.Create(), CharacterSplineMoveTask.RTe = Vector_1.Vector.Create();
//# sourceMappingURL=CharacterSplineMoveTask.js.map