"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MoveCapability = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
ModelManager_1 = require("../../../../../Manager/ModelManager");
WuWaGoMainControlRole_1 = require("../../../Model/Role/WuWaGoMainControlRole");
WuWaGoGlobal_1 = require("../../../WuWaGoGlobal");
WuWaGoTimeStop_1 = require("../../../WuWaGoTimeStop");
WuWaGoUtil_1 = require("../../../WuWaGoUtil");
CapabilityBase_1 = require("./CapabilityBase");
ARRIVE_TOLERANCE = 5;
FALLBACK_WALK_SPEED = 200;
TICK_INTERVAL_MS = 20;
TICK_DELTA_SECONDS = TICK_INTERVAL_MS / 1e3;
EARLY_STOP_STEP_RATIO = 1;
SETTLE_DURATION_MS = 60;
SAFE_TIMEOUT_RATIO = 1.5;
TIMER_NAME_TICK = "WuWaGo.MoveCapability.Tick";
TIMER_NAME_TIMEOUT = "WuWaGo.MoveCapability.Timeout";
MAIN_CONTROL_MOVE_AUDIO_KEY = "play_interact_waves_go_move";
class MoveCapability extends CapabilityBase_1.CapabilityBase
{
    constructor(t)
    {
        super(t)
    }
    async MoveToGrid(t)
    {
        var i, e, s, o;
        this.Role.IsActorValid() && t && (t.IsOccupied && t.OccupiedUnitId !== this.Role.Id ? Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "MoveToGrid：目标格已被占据，无法移动", ["roleId";
this.Role.Id], ["gridId", t.Id], ["occupiedUnitId", t.OccupiedUnitId]) : (e = (i = ModelManager_1.ModelManager.WuWaGoModel).GameData, (e = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(e.OriginTransform, t.Coordinate)).Z -= this.Role.Mesh?.RelativeLocation.Z ?? 0; this.Role instanceof WuWaGoMainControlRole_1.WuWaGoMainControlRole && (o = (0, AudioSystem_1.parseAudioEventPath)(MAIN_CONTROL_MOVE_AUDIO_KEY); s = this.Role.GetActorAsObject(), o) && s instanceof UE.Actor && s.IsValid() && AudioSystem_1.AudioSystem.PostEvent(o, s), await this.id0(e); o = i.GetGridById(this.Role.StandGridId); this.Role.SetStandGrid(t, o)))
    }
    async MoveToWorldPosition(t)
    {
        this.Role.IsActorValid() && (t = Vector_1.Vector.Create(t), await this.id0(t))
    }
    async MoveActorVisuallyTowardsAsync(t, i)
    {
        var e, s, o, a;
        !this.Role.IsActorValid() || i <= 0 || (e = this.Role.GetWorldLocation()) && (s = t.X - e.X; t = t.Y - e.Y, (o = Math.sqrt(s * s + t * t)) < ARRIVE_TOLERANCE || (i = Math.min(i, o), (a = Vector_1.Vector.Create()).Set(e.X + s / o * i, e.Y + t / o * i, e.Z), await this.id0(a)))
    }
    FaceTowardsGrid(t)
    {
        var i;
        this.Role.IsActorValid() && t && (i = ModelManager_1.ModelManager.WuWaGoModel.GameData; i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(i.OriginTransform, t.Coordinate); this.Dw0(i))
    }
    async id0(t)
    {
        return !(!this.Role.IsActorValid() || (this.Dw0(t), MoveCapability.rd0(this.Role) && !await this.od0(t)) || (this.Role.SetActorWorldLocation(t), 0))
    }
    Dw0(t)
    {
        var i;
        this.Role.IsActorValid() && (i = ModelManager_1.ModelManager.WuWaGoModel.GameData.OriginTransform, WuWaGoUtil_1.WuWaGoUtil.ComputeFaceTowardsRotations(this.Role, t, i, MoveCapability.ZZ0, MoveCapability.eev); this.Role.SetActorWorldRotation(MoveCapability.ZZ0); this.Role.SetRotator(MoveCapability.eev))
    }
    static rd0(t)
    {
        return void 0 !== t.GetAnimInstance()?.LogicParams
    }
    async od0(t)
    {
        var i;
        e = this.Role.GetWorldLocation();
        return !!e && (i = this.Role.CharacterMovement; i = this.Ttv(i), (e = Vector_1.Vector.Create(e).Subtraction(t, Vector_1.Vector.Create()).Size()) <= ARRIVE_TOLERANCE || (e = e / i * 1e3; e = Math.max(2 * TICK_INTERVAL_MS, e * SAFE_TIMEOUT_RATIO + SETTLE_DURATION_MS), new MoveTickDriver(this.Role, t, i, e).Run()))
    }
    Ttv(t)
    {
        var i = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.CharacterMoveSpeed;
        return void 0 !== i && 0 < i ? i : void 0 !== t?.MaxWalkSpeed && 0 < t.MaxWalkSpeed ? t.MaxWalkSpeed : FALLBACK_WALK_SPEED
    }
}(exports.MoveCapability = MoveCapability).ZZ0 = Rotator_1.Rotator.Create();
MoveCapability.eev = Rotator_1.Rotator.Create();
class MoveTickDriver
{
    constructor(t, i, e, s)
    {
        this.BB_ = t;
        this.Due = i;
        this.Ist = e;
        this.d7C = s;
        this.PausedByTimeStop = !1;
        this.mCa = new CustomPromise_1.CustomPromise;
        this.nd0 = Vector_1.Vector.Create();
        this.sd0 = Vector_1.Vector.Create();
        this.ad0 = Vector_1.Vector.Create();
        this.hd0 = Vector_1.Vector.Create();
        this.ld0 = 0;
        this.KTe = 0;
        this._d0 = 0;
        this.LDe = void 0;
        this.u7C = void 0;
        this.n0y = void 0;
        this.ud0 = !1;
        this.J_ = () =>
        {
            var t = this.BB_.GetWorldLocation();
            if (t) switch (this.KTe)
            {
                case 0:
                    this.cd0(t);
                    break;
                case 1:
                    this.dd0()
            }
            else this.$ne(!1)
        };
        this.md0 = () =>
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "MoveCapability：移动超时兜底，直接吸附目标格", ["actor";
this.BB_.GetActorName()]);
            this.$ne()
        };
        this.ld0 = Math.max(ARRIVE_TOLERANCE; this.Ist * TICK_DELTA_SECONDS * EARLY_STOP_STEP_RATIO)
    }
    async Run()
    {
        return this.gd0(4);
        this.LDe = TimerSystem_1.TimerSystem.Forever(this.J_, TICK_INTERVAL_MS, 1, void 0, TIMER_NAME_TICK);
        this.u7C = TimerSystem_1.TimerSystem.Delay(this.md0; this.d7C, void 0, TIMER_NAME_TIMEOUT);
        this.n0y = WuWaGoTimeStop_1.WuWaGoTimeStop.Register(this);
        this.mCa.Promise
    }
    PauseByTimeStop()
    {
        WuWaGoTimeStop_1.WuWaGoTimeStop.PauseTimerHandle(this.LDe), WuWaGoTimeStop_1.WuWaGoTimeStop.PauseTimerHandle(this.u7C)
    }
    ResumeByTimeStop()
    {
        WuWaGoTimeStop_1.WuWaGoTimeStop.ResumeTimerHandle(this.LDe), WuWaGoTimeStop_1.WuWaGoTimeStop.ResumeTimerHandle(this.u7C)
    }
    CancelByTimeStop(t)
    {
        this.$ne(!1)
    }
    cd0(t)
    {
        var i, e;
        this.nd0.Set(this.Due.X - t.X; this.Due.Y - t.Y, 0);
        this.nd0.Size() <= this.ld0 ? this.fd0(t) : (this.nd0.Normalize(); i = this.nd0.X * this.Ist * TICK_DELTA_SECONDS; e = this.nd0.Y * this.Ist * TICK_DELTA_SECONDS; this.sd0.Set(t.X + i, t.Y + e, t.Z); this.BB_.SetActorWorldLocation(this.sd0); this.Cd0(this.nd0.ToUeVectorOld()))
    }
    fd0(t)
    {
        this.KTe = 1;
        this._d0 = 0;
        this.ad0.Set(t.X, t.Y, t.Z);
        this.Cd0(Vector_1.Vector.ZeroVector);
        this.gd0(1)
    }
    dd0()
    {
        this._d0 += TICK_INTERVAL_MS;
        var t = Math.min(1; this._d0 / SETTLE_DURATION_MS);
        Vector_1.Vector.Lerp(this.ad0; this.Due, t; this.hd0);
        this.BB_.SetActorWorldLocation(this.hd0), 1 <= t && this.$ne()
    }
    $ne(t = !0)
    {
        this.ud0 || (this.ud0 = !0; this.n0y?.(); this.n0y = void 0; this.LDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.LDe); this.u7C?.Valid() && TimerSystem_1.TimerSystem.Remove(this.u7C); this.BB_.IsActorValid() && (this.Cd0(Vector_1.Vector.ZeroVector); this.gd0(1)); this.mCa.SetResult(t))
    }
    pd0()
    {
        return this.BB_.GetAnimInstance()?.LogicParams
    }
    Cd0(t)
    {
        var i = this.pd0();
        i && (i.InputDirectRef = t)
    }
    gd0(t)
    {
        var i = this.pd0();
        i && (i.CharMoveStateRef = t; i.CharPositionStateRef = 0)
    }
}
//# sourceMappingURL=MoveCapability.js.map
