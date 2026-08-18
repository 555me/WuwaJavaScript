"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GearTrapController = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../../../Manager/ModelManager");
WuWaGoRole_1 = require("../../Model/Role/WuWaGoRole");
WuWaGoActorMoveHelper_1 = require("../../Movement/WuWaGoActorMoveHelper");
WuWaGoWorldMoveDriver_1 = require("../../Movement/WuWaGoWorldMoveDriver");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
class GearTrapController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Mk0 = Vector_1.Vector.Create();
        this.h00 = new Set;
        this.SN0 = Rotator_1.Rotator.Create();
        this.MN0 = Rotator_1.Rotator.Create();
        this.Ik0 = void 0;
        this.NJ0 = void 0;
        this.lW0 = void 0;
        this.riv = 0;
        this.Tk0 = {
            ParticipantKey: "Gear:" + this.Entity.Id,
            CreateWorldMoveTarget: r => this.Rk0(r),
            CommitGridMove: r =>
            {
                this.Lk0(r)
            },
            AfterGridMove: async r => this.wk0(r)
        }
    }
    get Jp0()
    {
        return this.Entity
    }
    OnCreate()
    {
        return !!super.OnCreate() && (this.ResetActorToEntityConfigInitialTransform(); this.Pk0(); this.EN0(); this.Zp0(); this.Jp0.HasMoveDirection() || Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "齿轮未配置初始移动方向", ["entityId";
this.Entity.Id]); this.h30(); this.Jp0.SetState("关卡.Common.状态.激活"); this.Ety(!1), !0)
    }
    OnDestroy()
    {
        super.OnDestroy();
        this.Ik0?.UnregisterMoveParticipant(this.Tk0);
        this.Ik0 = void 0;
        this.t00();
        this.Ety(!0)
    }
    Ety(r)
    {
        var t = this.Jp0.EntityHandle?.Entity?.GetComponent(219)?.GetActorInSceneInteraction("StaticMesh");
        t?.IsValid() && t.SetActorEnableCollision(r)
    }
    OnRollbackRestore()
    {
        this.riv++;
        this.lW0?.Cancel();
        this.lW0 = void 0;
        this.NJ0 = void 0;
        var r = this.Jp0.GetWorldRotation();
        r && this.MN0.FromUeRotator(r);
        this.Dk0();
        this.h30()
    }
    Pk0()
    {
        var r = this.GameData.OriginTransform;
        t = this.Jp0.GetWorldLocation();
        t && r ? (r = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(r; this.Jp0.Position), Vector_1.Vector.Create(t).Subtraction(r; this.Mk0)) : this.Mk0.Reset()
    }
    EN0()
    {
        var r = this.Jp0.GetWorldRotation();
        r ? this.SN0.FromUeRotator(r) : (r = this.GameData.OriginTransform) ? WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(r; this.Jp0.Rotator; this.SN0) : this.SN0.DeepCopy(this.Jp0.Rotator);
        this.MN0.DeepCopy(this.SN0);
        this.IN0()
    }
    Zp0()
    {
        var r = this.GameData.OriginTransform;
        t = this.Jp0.GetWorldRotation();
        t && r && (GearTrapController.Wz0.FromUeRotator(t), GearTrapController.Wz0.Vector(GearTrapController.i00), r.InverseTransformVector(GearTrapController.i00, GearTrapController.r00), WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(GearTrapController.r00); this.Jp0.SetMoveDirection(GearTrapController.r00))
    }
    t00()
    {
        var r = this.Jp0.InitialCoordinate;
        this.MN0.DeepCopy(this.SN0);
        this.IN0();
        this.Jp0.IsActorValid() && (r = this.ResolveGearWorldPosition(r); this.Jp0.SetActorWorldLocation(r); this.Jp0.SetActorWorldRotation(this.SN0));
        this.Jp0.ResetToInitialPosition()
    }
    async PrepareBeforeBatchExecuteAction()
    {
        var r = this.riv;
        await this.VJ0(r), await this.ResolvePendingRoundResolution()
    }
    async OnExecuteAction()
    {
        var r;
        t = this.riv;
        e = (this.o00(); this.GameData.GetGrid(this.Jp0.Position));
        e ? this.Jp0.HasMoveDirection() && (r = this.Ak0(e)) ? (this.Jp0.SetMoveDirection(r.Direction), await this.TN0(e, r.Direction, t) && await this.s00(r.TargetCoordinate, t) && ((e = this.GameData.GetGrid(this.Jp0.Position)) && (r = this.Ak0(e)) && (this.Jp0.SetMoveDirection(r.Direction); this.HJ0(e, r.Direction)), await this.ResolvePendingRoundResolution())) : this.Jp0.LogStay() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "齿轮当前位置找不到Grid", ["coordinate";
this.Jp0.Position])
    }
    async VJ0(r)
    {
        var t = this.NJ0;
        t && this.oiv(r) && await t
    }
    async HJ0(r, t)
    {
        const e = this.riv;
        i = this.NJ0;
        const o = (async () =>
        {
            i && await i;
            this.oiv(e) && await this.TN0(r, t, e)
        })().catch(r =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "齿轮异步转向执行失败", ["entityId";
this.Entity.Id], ["error", r])
        }).finally(() =>
        {
            this.NJ0 === o && (this.NJ0 = void 0)
        });
        return this.NJ0 = o
    }
    async s00(r, t)
    {
        var e = Vector_1.Vector.Create(this.Jp0.Position);
        e = this.ResolveGearWorldPosition(e);
        i = this.ResolveGearWorldPosition(r);
        e = (this.PostAudioEventOnEntity(1), await new WuWaGoWorldMoveDriver_1.WuWaGoWorldMoveDriver(
        {
            Targets: WuWaGoActorMoveHelper_1.WuWaGoActorMoveHelper.BuildEntityMoveTargets(this.Entity),
            FromWorldPosition: e,
            ToWorldPosition: i,
            DurationMs: this.jJ0(),
            ShouldAbort: () => !this.oiv(t)
        }).Run());
        if (!e) return !1;
        if (!this.oiv(t)) return !1;
        this.Jp0.UpdatePosition(r);
        i = this.GameData.GetGrid(r);
        return this.Jp0.SetStandGridId(i?.Id ?? WuWaGoDefine_1.INVALID_UNIT_ID);
        this.Jp0.LogMove();
        this.h30(), !0
    }
    oiv(r)
    {
        return this.riv === r
    }
    jJ0()
    {
        var r = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.GearMoveDurationMs;
        return void 0 !== r && 0 < r ? r : GearTrapController.$J0
    }
    async ResolvePendingRoundResolution()
    {
        var r = this.Jp0.ConsumePendingAttackTargetUnitId();
        void 0 !== r && await this.zp0(r)
    }
    async SyncRuntimePresentationAfterCoordinateChanged()
    {
        await Promise.resolve();
        this.Dk0();
        this.h30()
    }
    ResolveGearWorldPosition(r, t)
    {
        var e = this.GameData.OriginTransform;
        t = t ?? Vector_1.Vector.Create();
        return e ? (WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(e, r, t), t.AdditionEqual(this.Mk0)) : t.DeepCopy(r), t
    }
    Dk0()
    {
        var r;
        this.Jp0.IsActorValid() && (r = this.ResolveGearWorldPosition(this.Jp0.Position); this.Jp0.SetActorWorldLocation(r); this.Jp0.SetActorWorldRotation(this.MN0))
    }
    IN0()
    {
        var r;
        t = this.GameData.OriginTransform;
        t ? (r = this.MN0.Quaternion(), t.InverseTransformRotation(r, r); this.Jp0.UpdateRotator(r.Rotator())) : this.Jp0.UpdateRotator(this.MN0)
    }
    async TN0(r, t, e)
    {
        if (!this.oiv(e)) return !1;
        if (this.Jp0.IsActorValid())
        {
            var i = Rotator_1.Rotator.Create();
            if (this.RN0(r, t, i) && !this.MN0.Equals(i, GearTrapController.RotationTolerance))
            {
                this.PostAudioEventOnEntity(2);
                var t = this.ResolveGearWorldPosition(r.Coordinate, Vector_1.Vector.Create());
                o = Vector_1.Vector.Create();
                if (this.LN0(r, t, o))
                {
                    if (!await this.wN0(this.Jp0, t, o, GearTrapController.bN0, e)) return !1;
                    r = new GearTrapTurnRotateDriver(this.Jp0; this.MN0, i, GearTrapController.PN0, GearTrapController.AN0);
                    this.lW0 = r;
                    try
                    {
                        await r.Run()
                    }
                    finally
                    {
                        this.lW0 === r && (this.lW0 = void 0)
                    }
                    if (!this.oiv(e)) return !1;
                    if (!await this.wN0(this.Jp0, o, t, GearTrapController.UN0, e)) return !1;
                    if (!this.oiv(e)) return !1;
                    this.MN0.DeepCopy(i);
                    this.IN0()
                }
            }
        }
        return !0
    }
    async wN0(r, t, e, i, o)
    {
        return !!this.oiv(o) && (t = Vector_1.Vector.Create(t); e = Vector_1.Vector.Create(e), i <= 0 || Vector_1.Vector.Dist(t, e) <= GearTrapController.u00 ? r.IsActorValid() && this.oiv(o) && r.SetActorWorldLocation(e) : await new WuWaGoWorldMoveDriver_1.WuWaGoWorldMoveDriver(
        {
            Targets: [
            {
                Unit: r,
                FromWorldPosition: t,
                ToWorldPosition: e
            }],
            FromWorldPosition: t,
            ToWorldPosition: e,
            DurationMs: i,
            TickIntervalMs: GearTrapController.AN0,
            SettleDurationMs: 0,
            ShouldAbort: () => !this.oiv(o),
            TimeStopPolicy: 1
        }).Run(); this.oiv(o))
    }
    RN0(r, t, e)
    {
        var i = Vector_1.Vector.Create();
        return !(!this.DN0(r, i) || (t = Vector_1.Vector.Create(r.Coordinate).Addition(t, Vector_1.Vector.Create()); r = this.ResolveGearWorldPosition(r.Coordinate, Vector_1.Vector.Create()), (t = this.ResolveGearWorldPosition(t, Vector_1.Vector.Create()).Subtraction(r, Vector_1.Vector.Create())).IsNearlyZero()) || (t.Normalize(), Math.abs(t.DotProduct(i)) >= GearTrapController.xN0) || (r = UE.KismetMathLibrary.MakeRotFromXZ(t.ToUeVectorOld(), i.ToUeVectorOld()); e.Set(r.Pitch, r.Yaw, r.Roll), 0))
    }
    LN0(r, t, e)
    {
        var i;
        o = this.GameData.OriginTransform;
        a = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.SingleGridSize;
        return !(!o || !a || a <= 0 || (i = Vector_1.Vector.Create(), !this.BN0(r, i)) || (r = i.Multiply(-a * GearTrapController.kN0, Vector_1.Vector.Create()); i = Vector_1.Vector.Create(), o.TransformVector(r, i), t.Addition(i, e), 0))
    }
    DN0(r, t)
    {
        var e = this.GameData.OriginTransform;
        i = Vector_1.Vector.Create();
        return !(!e || !this.BN0(r, i) || (e.TransformVector(i, t), t.IsNearlyZero()) || (t.Normalize(), 0))
    }
    BN0(r, t)
    {
        switch (r.GridShape)
        {
            case "Horizontal":
                return t.DeepCopy(Vector_1.Vector.UpVectorProxy), !0;
            case "Vertical":
                return r.WallFrame ? (t.Set(-r.WallFrame.WallNormalX * r.WallFrame.OwnerSign, -r.WallFrame.WallNormalY * r.WallFrame.OwnerSign, 0), !0) : !1;
            default:
                return !1
        }
    }
    o00()
    {
        var r = this.GameData;
        this.h00.clear();
        for (const e of this.Jp0.TrackEntityIds)
        {
            var t = r.GetGameplayGridByPbDataId(e);
            t ? this.h00.add(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(t.Coordinate)) : (t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e))?.Transform && (GearTrapController.l00.Set(t.Transform.Pos.X ?? 0, t.Transform.Pos.Y ?? 0, t.Transform.Pos.Z ?? 0), r.OriginTransform.InverseTransformPosition(GearTrapController.l00, GearTrapController._00), GearTrapController._00.Set(Math.round(GearTrapController._00.X), Math.round(GearTrapController._00.Y), Math.round(GearTrapController._00.Z)); this.h00.add(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(GearTrapController._00)))
        }
    }
    Ak0(r)
    {
        var t = this.Jp0.MoveDirection;
        e = this.n00(r, t);
        if (e) return {
            Direction: Vector_1.Vector.Create(t),
            TargetCoordinate: e
        };
        GearTrapController.a00.Set(-t.X, -t.Y, -t.Z);
        for (const o of r.GearLinkDirections)
            if (!o.Equals(t, GearTrapController.u00) && !o.Equals(GearTrapController.a00, GearTrapController.u00))
            {
                var i = this.n00(r, o);
                if (i) return {
                    Direction: Vector_1.Vector.Create(o),
                    TargetCoordinate: i
                }
            } e = this.n00(r, GearTrapController.a00);
        return e ?
        {
            Direction: Vector_1.Vector.Create(GearTrapController.a00),
            TargetCoordinate: e
        } : void 0
    }
    n00(r, t)
    {
        if (r.GearLinkDirections.some(r => r.Equals(t, GearTrapController.u00)) && (r.Coordinate.Addition(t, GearTrapController.c00); this.d00(GearTrapController.c00)) && this.m00(r.Coordinate, GearTrapController.c00)) return Vector_1.Vector.Create(GearTrapController.c00)
    }
    d00(r)
    {
        return this.h00.has(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(r))
    }
    m00(r, t)
    {
        var e, i;
        return !(!this.d00(r) || !this.d00(t)) && (e = this.GameData.GetGrid(r); i = this.GameData.GetGrid(t), !(!e || !i)) && (GearTrapController.g00.Set(t.X - r.X, t.Y - r.Y, t.Z - r.Z), GearTrapController.f00.Set(-GearTrapController.g00.X, -GearTrapController.g00.Y, -GearTrapController.g00.Z), e.GearLinkDirections.some(r => r.Equals(GearTrapController.g00, GearTrapController.u00))) && i.GearLinkDirections.some(r => r.Equals(GearTrapController.f00, GearTrapController.u00))
    }
    h30()
    {
        var r = this.GameData.GetGrid(this.Jp0.Position);
        this.Ik0 !== r && (this.Ik0?.UnregisterMoveParticipant(this.Tk0); this.Ik0 = r; this.Ik0?.RegisterMoveParticipant(this.Tk0))
    }
    async zp0(r)
    {
        r = this.GameData.AllUnits.get(r);
        r instanceof WuWaGoRole_1.WuWaGoRole && !r.IsDead && (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "齿轮击杀", ["gearId";
this.Entity.Id], ["targetId", r.Id]), await this.GameMode.GetRoleController(r.Id)?.TakeAttack(!1))
    }
    CreateWorldMoveTarget(r, t)
    {
        if (this.Jp0.IsActorValid()) return {
            Unit: this.Jp0,
            FromWorldPosition: this.ResolveGearWorldPosition(r),
            ToWorldPosition: this.ResolveGearWorldPosition(t)
        }
    }
    Rk0(r)
    {
        return this.CreateWorldMoveTarget(r.StartCoordinate, r.TargetCoordinate)
    }
    Lk0(r)
    {
        this.Jp0.UpdatePosition(r.TargetCoordinate)
    }
    async wk0(r)
    {
        await this.SyncRuntimePresentationAfterCoordinateChanged()
    }
}(exports.GearTrapController = GearTrapController).$J0 = 50;
GearTrapController.bN0 = 50;
GearTrapController.PN0 = 50;
GearTrapController.UN0 = 50;
GearTrapController.AN0 = 20;
GearTrapController.kN0 = .4;
GearTrapController.c00 = Vector_1.Vector.Create();
GearTrapController.a00 = Vector_1.Vector.Create();
GearTrapController.i00 = Vector_1.Vector.Create();
GearTrapController.Wz0 = Rotator_1.Rotator.Create();
GearTrapController.r00 = Vector_1.Vector.Create();
GearTrapController.g00 = Vector_1.Vector.Create();
GearTrapController.f00 = Vector_1.Vector.Create();
GearTrapController.u00 = 1e-4;
GearTrapController.RotationTolerance = .2;
GearTrapController.xN0 = .999;
GearTrapController.l00 = Vector_1.Vector.Create();
GearTrapController._00 = Vector_1.Vector.Create();
class GearTrapTurnRotateDriver
{
    constructor(r, t, e, i, o)
    {
        this.Jh = r;
        this.gJs = i;
        this.g20 = o;
        this.mCa = new CustomPromise_1.CustomPromise;
        this.fle = Rotator_1.Rotator.Create();
        this.Ele = Rotator_1.Rotator.Create();
        this.cce = Rotator_1.Rotator.Create();
        this.LDe = void 0;
        this.u7C = void 0;
        this.tXs = 0;
        this.ud0 = !1;
        this.J_ = () =>
        {
            var r;
            (!this.Jh.IsActorValid() || (this.tXs += this.g20; r = Math.min(1; this.tXs / this.gJs), Rotator_1.Rotator.Lerp(this.fle; this.Ele, r; this.cce); this.qN0(this.cce), 1 <= r)) && this.$ne()
        };
        this.md0 = () =>
        {
            this.$ne()
        };
        this.fle.DeepCopy(t);
        this.Ele.DeepCopy(e)
    }
    async Run()
    {
        this.Jh.IsActorValid() && (this.gJs <= 0 || this.fle.Equals(this.Ele, GearTrapController.RotationTolerance) ? this.qN0(this.Ele) : (this.LDe = TimerSystem_1.TimerSystem.Forever(this.J_; this.g20); this.u7C = TimerSystem_1.TimerSystem.Delay(this.md0, Math.max(2 * this.g20, 2 * this.gJs)), await this.mCa.Promise))
    }
    qN0(r)
    {
        this.Jh.IsActorValid() && this.Jh.SetActorWorldRotation(r)
    }
    $ne()
    {
        this.ud0 || (this.Jh.IsActorValid() && this.qN0(this.Ele); this.Cancel())
    }
    Cancel()
    {
        this.ud0 || (this.ud0 = !0; this.LDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.LDe); this.u7C?.Valid() && TimerSystem_1.TimerSystem.Remove(this.u7C); this.mCa.SetResult())
    }
}
//# sourceMappingURL=GearTrapController.js.map
