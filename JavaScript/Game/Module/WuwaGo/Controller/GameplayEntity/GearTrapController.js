"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GearTrapController = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    WuWaGoRole_1 = require("../../Model/Role/WuWaGoRole"),
    WuWaGoActorMoveHelper_1 = require("../../Movement/WuWaGoActorMoveHelper"),
    WuWaGoWorldMoveDriver_1 = require("../../Movement/WuWaGoWorldMoveDriver"),
    WuWaGoDefine_1 = require("../../WuWaGoDefine"),
    WuWaGoGlobal_1 = require("../../WuWaGoGlobal"),
    WuWaGoUtil_1 = require("../../WuWaGoUtil"),
    GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
class GearTrapController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase {
        constructor() {
            super(...arguments), this.NB0 = Vector_1.Vector.Create(), this.t00 = new Set, this.YF0 = Rotator_1
                .Rotator.Create(), this.zF0 = Rotator_1.Rotator.Create(), this.HB0 = void 0, this.iJ0 = void 0, this
                .S$0 = void 0, this.ftv = 0, this.jB0 = {
                    ParticipantKey: "Gear:" + this.Entity.Id,
                    CreateWorldMoveTarget: r => this.$B0(r),
                    CommitGridMove: r => {
                        this.WB0(r)
                    },
                    AfterGridMove: async r => this.KB0(r)
                }
        }
        get $p0() {
            return this.Entity
        }
        OnCreate() {
            return this.XB0(), this.JF0(), this.Wp0(), this.$p0.HasMoveDirection() || Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("WuWaGo", 18, "齿轮未配置初始移动方向", ["entityId", this.Entity.Id]), this.ON0(), this.$p0.SetState(
                    "关卡.Common.状态.激活"), !0
        }
        OnDestroy() {
            this.HB0?.UnregisterMoveParticipant(this.jB0), this.HB0 = void 0, this.Qp0()
        }
        OnRollbackRestore() {
            this.ftv++, this.S$0?.Cancel(), this.S$0 = void 0, this.iJ0 = void 0;
            var r = this.$p0.GetWorldRotation();
            r && this.zF0.FromUeRotator(r), this.ON0()
        }
        XB0() {
            var r = this.GameData.OriginTransform,
                t = this.$p0.GetWorldLocation();
            t && r ? (r = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(r, this.$p0.Position), Vector_1
                .Vector.Create(t)
                .Subtraction(r, this.NB0)) : this.NB0.Reset()
        }
        JF0() {
            var r = this.$p0.GetWorldRotation();
            r ? this.YF0.FromUeRotator(r) : (r = this.GameData.OriginTransform) ? WuWaGoUtil_1.WuWaGoUtil
                .GetWorldRotator(r, this.$p0.Rotator, this.YF0) : this.YF0.DeepCopy(this.$p0.Rotator), this.zF0
                .DeepCopy(this.YF0), this.ZF0()
        }
        Wp0() {
            var r = this.GameData.OriginTransform,
                t = this.$p0.GetWorldRotation();
            t && r && (GearTrapController.oz0.FromUeRotator(t), GearTrapController.oz0.Vector(GearTrapController
                    .Xp0), r.InverseTransformVector(GearTrapController.Xp0, GearTrapController.Yp0),
                WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(GearTrapController.Yp0), this.$p0.SetMoveDirection(
                    GearTrapController.Yp0))
        }
        Qp0() {
            var r = this.$p0.InitialCoordinate;
            this.zF0.DeepCopy(this.YF0), this.ZF0(), this.$p0.IsActorValid() && (r = this.ResolveGearWorldPosition(
                    r), this.$p0.SetActorWorldLocation(r), this.$p0.SetActorWorldRotation(this.YF0)), this.$p0
                .ResetToInitialPosition()
        }
        async OnExecuteAction() {
            var r, t = this.ftv,
                e = (await this.rJ0(t), await this.ResolvePendingRoundResolution(), this.zp0(), this.GameData
                    .GetGrid(this.$p0.Position));
            e ? this.$p0.HasMoveDirection() && (r = this.YB0(e)) ? (this.$p0.SetMoveDirection(r.Direction),
                    await this.eN0(e, r.Direction, t) && await this.Zp0(r.TargetCoordinate, t) && ((e = this
                            .GameData.GetGrid(this.$p0.Position)) && (r = this.YB0(e)) && (this.$p0
                            .SetMoveDirection(r.Direction), this.oJ0(e, r.Direction)), await this
                        .ResolvePendingRoundResolution())) : this.$p0.LogStay() : Log_1.Log.CheckWarn() && Log_1.Log
                .Warn("WuWaGo", 18, "齿轮当前位置找不到Grid", ["coordinate", this.$p0.Position])
        }
        async rJ0(r) {
            var t = this.iJ0;
            t && this.Ctv(r) && await t
        }
        async oJ0(r, t) {
            const e = this.ftv,
                i = this.iJ0;
            const o = (async () => {
                    i && await i, this.Ctv(e) && await this.eN0(r, t, e)
                })()
                .catch(r => {
                    Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "齿轮异步转向执行失败", ["entityId", this
                        .Entity.Id
                    ], ["error", r])
                })
                .finally(() => {
                    this.iJ0 === o && (this.iJ0 = void 0)
                });
            return this.iJ0 = o
        }
        async Zp0(r, t) {
            var e = Vector_1.Vector.Create(this.$p0.Position),
                e = this.ResolveGearWorldPosition(e),
                i = this.ResolveGearWorldPosition(r);
            if (await new WuWaGoWorldMoveDriver_1.WuWaGoWorldMoveDriver({
                    Targets: WuWaGoActorMoveHelper_1.WuWaGoActorMoveHelper.BuildEntityMoveTargets(this.Entity),
                    FromWorldPosition: e,
                    ToWorldPosition: i,
                    DurationMs: this.nJ0(),
                    ShouldAbort: () => !this.Ctv(t)
                })
                .Run(), !this.Ctv(t)) return !1;
            this.$p0.UpdatePosition(r);
            e = this.GameData.GetGrid(r);
            return this.$p0.SetStandGridId(e?.Id ?? WuWaGoDefine_1.INVALID_UNIT_ID), this.$p0.LogMove(), this.ON0(),
                !0
        }
        Ctv(r) {
            return this.ftv === r
        }
        nJ0() {
            var r = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.GearMoveDurationMs;
            return void 0 !== r && 0 < r ? r : GearTrapController.sJ0
        }
        async ResolvePendingRoundResolution() {
            var r = this.$p0.ConsumePendingAttackTargetUnitId();
            void 0 !== r && await this.jp0(r)
        }
        async SyncRuntimePresentationAfterCoordinateChanged() {
            await Promise.resolve(), this.JB0(), this.ON0()
        }
        ResolveGearWorldPosition(r, t) {
            var e = this.GameData.OriginTransform,
                t = t ?? Vector_1.Vector.Create();
            return e ? (WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(e, r, t), t.AdditionEqual(this.NB0)) :
                t.DeepCopy(r), t
        }
        JB0() {
            var r;
            this.$p0.IsActorValid() && (r = this.ResolveGearWorldPosition(this.$p0.Position), this.$p0
                .SetActorWorldLocation(r), this.$p0.SetActorWorldRotation(this.zF0))
        }
        ZF0() {
            var r, t = this.GameData.OriginTransform;
            t ? (r = this.zF0.Quaternion(), t.InverseTransformRotation(r, r), this.$p0.UpdateRotator(r.Rotator())) :
                this.$p0.UpdateRotator(this.zF0)
        }
        async eN0(r, t, e) {
            if (!this.Ctv(e)) return !1;
            if (this.$p0.IsActorValid()) {
                var i = Rotator_1.Rotator.Create();
                if (this.tN0(r, t, i) && !this.zF0.Equals(i, GearTrapController.RotationTolerance)) {
                    var t = this.ResolveGearWorldPosition(r.Coordinate, Vector_1.Vector.Create()),
                        o = Vector_1.Vector.Create();
                    if (this.iN0(r, t, o)) {
                        if (!await this.rN0(this.$p0, t, o, GearTrapController.oN0, e)) return !1;
                        r = new GearTrapTurnRotateDriver(this.$p0, this.zF0, i, GearTrapController.nN0,
                            GearTrapController.sN0);
                        this.S$0 = r;
                        try {
                            await r.Run()
                        } finally {
                            this.S$0 === r && (this.S$0 = void 0)
                        }
                        if (!this.Ctv(e)) return !1;
                        if (!await this.rN0(this.$p0, o, t, GearTrapController.aN0, e)) return !1;
                        if (!this.Ctv(e)) return !1;
                        this.zF0.DeepCopy(i), this.ZF0()
                    }
                }
            }
            return !0
        }
        async rN0(r, t, e, i, o) {
            return !!this.Ctv(o) && (t = Vector_1.Vector.Create(t), e = Vector_1.Vector.Create(e), i <= 0 ||
                Vector_1.Vector.Dist(t, e) <= GearTrapController.o00 ? r.IsActorValid() && this.Ctv(o) && r
                .SetActorWorldLocation(e) : await new WuWaGoWorldMoveDriver_1.WuWaGoWorldMoveDriver({
                    Targets: [{
                        Unit: r,
                        FromWorldPosition: t,
                        ToWorldPosition: e
                    }],
                    FromWorldPosition: t,
                    ToWorldPosition: e,
                    DurationMs: i,
                    TickIntervalMs: GearTrapController.sN0,
                    SettleDurationMs: 0,
                    ShouldAbort: () => !this.Ctv(o)
                })
                .Run(), this.Ctv(o))
        }
        tN0(r, t, e) {
            var i = Vector_1.Vector.Create();
            return !(!this.hN0(r, i) || (t = Vector_1.Vector.Create(r.Coordinate)
                    .Addition(t, Vector_1.Vector.Create()), r = this.ResolveGearWorldPosition(r.Coordinate,
                        Vector_1.Vector.Create()), (t = this.ResolveGearWorldPosition(t, Vector_1.Vector
                        .Create())
                        .Subtraction(r, Vector_1.Vector.Create()))
                    .IsNearlyZero()) || (t.Normalize(), Math.abs(t.DotProduct(i)) >= GearTrapController.lN0) ||
                (r = UE.KismetMathLibrary.MakeRotFromXZ(t.ToUeVectorOld(), i.ToUeVectorOld()), e.Set(r.Pitch, r
                    .Yaw, r.Roll), 0))
        }
        iN0(r, t, e) {
            var i, o = this.GameData.OriginTransform,
                a = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.SingleGridSize;
            return !(!o || !a || a <= 0 || (i = Vector_1.Vector.Create(), !this._N0(r, i)) || (r = i.Multiply(-a *
                    GearTrapController.uN0, Vector_1.Vector.Create()), i = Vector_1.Vector.Create(), o
                .TransformVector(r, i), t.Addition(i, e), 0))
        }
        hN0(r, t) {
            var e = this.GameData.OriginTransform,
                i = Vector_1.Vector.Create();
            return !(!e || !this._N0(r, i) || (e.TransformVector(i, t), t.IsNearlyZero()) || (t.Normalize(), 0))
        }
        _N0(r, t) {
            switch (r.GridShape) {
                case "Horizontal":
                    return t.DeepCopy(Vector_1.Vector.UpVectorProxy), !0;
                case "Vertical":
                    return r.WallFrame ? (t.Set(-r.WallFrame.WallNormalX * r.WallFrame.OwnerSign, -r.WallFrame
                        .WallNormalY * r.WallFrame.OwnerSign, 0), !0) : !1;
                default:
                    return !1
            }
        }
        zp0() {
            var r = this.GameData;
            this.t00.clear();
            for (const e of this.$p0.TrackEntityIds) {
                var t = r.GetGameplayGridByPbDataId(e);
                t ? this.t00.add(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(t.Coordinate)) : (t =
                        ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e))
                    ?.Transform && (GearTrapController.i00.Set(t.Transform.Pos.X ?? 0, t.Transform.Pos.Y ?? 0, t
                            .Transform.Pos.Z ?? 0), r.OriginTransform.InverseTransformPosition(GearTrapController
                            .i00, GearTrapController.r00), GearTrapController.r00.Set(Math.round(GearTrapController
                            .r00.X), Math.round(GearTrapController.r00.Y), Math.round(GearTrapController.r00.Z)),
                        this.t00.add(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(GearTrapController.r00)))
            }
        }
        YB0(r) {
            var t = this.$p0.MoveDirection,
                e = this.Jp0(r, t);
            if (e) return {
                Direction: Vector_1.Vector.Create(t),
                TargetCoordinate: e
            };
            GearTrapController.e00.Set(-t.X, -t.Y, -t.Z);
            for (const o of r.GearLinkDirections)
                if (!o.Equals(t, GearTrapController.o00) && !o.Equals(GearTrapController.e00, GearTrapController
                        .o00)) {
                    var i = this.Jp0(r, o);
                    if (i) return {
                        Direction: Vector_1.Vector.Create(o),
                        TargetCoordinate: i
                    }
                } e = this.Jp0(r, GearTrapController.e00);
            return e ? {
                Direction: Vector_1.Vector.Create(GearTrapController.e00),
                TargetCoordinate: e
            } : void 0
        }
        Jp0(r, t) {
            if (r.GearLinkDirections.some(r => r.Equals(t, GearTrapController.o00)) && (r.Coordinate.Addition(t,
                    GearTrapController.n00), this.s00(GearTrapController.n00)) && this.a00(r.Coordinate,
                    GearTrapController.n00)) return Vector_1.Vector.Create(GearTrapController.n00)
        }
        s00(r) {
            return this.t00.has(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(r))
        }
        a00(r, t) {
            var e, i;
            return !(!this.s00(r) || !this.s00(t)) && (e = this.GameData.GetGrid(r), i = this.GameData.GetGrid(t), !
                    (!e || !i)) && (GearTrapController.h00.Set(t.X - r.X, t.Y - r.Y, t.Z - r.Z), GearTrapController
                    .l00.Set(-GearTrapController.h00.X, -GearTrapController.h00.Y, -GearTrapController.h00.Z), e
                    .GearLinkDirections.some(r => r.Equals(GearTrapController.h00, GearTrapController.o00))) && i
                .GearLinkDirections.some(r => r.Equals(GearTrapController.l00, GearTrapController.o00))
        }
        ON0() {
            var r = this.GameData.GetGrid(this.$p0.Position);
            this.HB0 !== r && (this.HB0?.UnregisterMoveParticipant(this.jB0), this.HB0 = r, this.HB0
                ?.RegisterMoveParticipant(this.jB0))
        }
        async jp0(r) {
            r = this.GameData.AllUnits.get(r);
            r instanceof WuWaGoRole_1.WuWaGoRole && !r.IsDead && (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo",
                    18, "齿轮击杀", ["gearId", this.Entity.Id], ["targetId", r.Id]), await this.GameMode
                .GetRoleController(r.Id)
                ?.TakeAttack(!1))
        }
        CreateWorldMoveTarget(r, t) {
            if (this.$p0.IsActorValid()) return {
                Unit: this.$p0,
                FromWorldPosition: this.ResolveGearWorldPosition(r),
                ToWorldPosition: this.ResolveGearWorldPosition(t)
            }
        }
        $B0(r) {
            return this.CreateWorldMoveTarget(r.StartCoordinate, r.TargetCoordinate)
        }
        WB0(r) {
            this.$p0.UpdatePosition(r.TargetCoordinate)
        }
        async KB0(r) {
            await this.SyncRuntimePresentationAfterCoordinateChanged()
        }
    }(exports.GearTrapController = GearTrapController)
    .sJ0 = 50, GearTrapController.oN0 = 50, GearTrapController.nN0 = 50, GearTrapController.aN0 = 50, GearTrapController
    .sN0 = 20, GearTrapController.uN0 = .4, GearTrapController.n00 = Vector_1.Vector.Create(), GearTrapController.e00 =
    Vector_1.Vector.Create(), GearTrapController.Xp0 = Vector_1.Vector.Create(), GearTrapController.oz0 = Rotator_1
    .Rotator.Create(), GearTrapController.Yp0 = Vector_1.Vector.Create(), GearTrapController.h00 = Vector_1.Vector
    .Create(), GearTrapController.l00 = Vector_1.Vector.Create(), GearTrapController.o00 = 1e-4, GearTrapController
    .RotationTolerance = .2, GearTrapController.lN0 = .999, GearTrapController.i00 = Vector_1.Vector.Create(),
    GearTrapController.r00 = Vector_1.Vector.Create();
class GearTrapTurnRotateDriver {
    constructor(r, t, e, i, o) {
        this.Jh = r, this.gJs = i, this.xk0 = o, this.mCa = new CustomPromise_1.CustomPromise, this.fle = Rotator_1
            .Rotator.Create(), this.Ele = Rotator_1.Rotator.Create(), this.cce = Rotator_1.Rotator.Create(), this
            .LDe = void 0, this.u7C = void 0, this.tXs = 0, this.od0 = !1, this.J_ = () => {
                var r;
                (!this.Jh.IsActorValid() || (this.tXs += this.xk0, r = Math.min(1, this.tXs / this.gJs), Rotator_1
                    .Rotator.Lerp(this.fle, this.Ele, r, this.cce), this.cN0(this.cce), 1 <= r)) && this.$ne()
            }, this.ad0 = () => {
                this.$ne()
            }, this.fle.DeepCopy(t), this.Ele.DeepCopy(e)
    }
    async Run() {
        this.Jh.IsActorValid() && (this.gJs <= 0 || this.fle.Equals(this.Ele, GearTrapController
            .RotationTolerance) ? this.cN0(this.Ele) : (this.LDe = TimerSystem_1.TimerSystem.Forever(this.J_,
                this.xk0), this.u7C = TimerSystem_1.TimerSystem.Delay(this.ad0, Math.max(2 * this.xk0, 2 *
                this.gJs)), await this.mCa.Promise))
    }
    cN0(r) {
        this.Jh.IsActorValid() && this.Jh.SetActorWorldRotation(r)
    }
    $ne() {
        this.od0 || (this.Jh.IsActorValid() && this.cN0(this.Ele), this.Cancel())
    }
    Cancel() {
        this.od0 || (this.od0 = !0, this.LDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.LDe), this.u7C
            ?.Valid() && TimerSystem_1.TimerSystem.Remove(this.u7C), this.mCa.SetResult())
    }
}
//# sourceMappingURL=GearTrapController.js.map
