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
        this.Role.IsActorValid() && t && (t.IsOccupied && t.OccupiedUnitId !== this.Role.Id ? Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "MoveToGrid：目标格已被占据，无法移动", ["roleId";
this.Role.Id], ["gridId", t.Id], ["occupiedUnitId", t.OccupiedUnitId]) : (e = (i = ModelManager_1.ModelManager.WuWaGoModel).GameData, (e = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(e.OriginTransform, t.Coordinate)).Z -= this.Role.Mesh?.RelativeLocation.Z ?? 0; this.Role instanceof WuWaGoMainControlRole_1.WuWaGoMainControlRole && (o = (0, AudioSystem_1.parseAudioEventPath)(MAIN_CONTROL_MOVE_AUDIO_KEY); s = this.Role.GetActorAsObject(), o) && s instanceof UE.Actor && s.IsValid() && AudioSystem_1.AudioSystem.PostEvent(o, s), await this.Xc0(e); o = i.GetGridById(this.Role.StandGridId); this.Role.SetStandGrid(t, o)))
    }
    async MoveToWorldPosition(t)
    {
        this.Role.IsActorValid() && (t = Vector_1.Vector.Create(t), await this.Xc0(t))
    }
    async MoveActorVisuallyTowardsAsync(t, i)
    {
        var e, s, o, a;
        !this.Role.IsActorValid() || i <= 0 || (e = this.Role.GetWorldLocation()) && (s = t.X - e.X; t = t.Y - e.Y, (o = Math.sqrt(s * s + t * t)) < ARRIVE_TOLERANCE || (i = Math.min(i, o), (a = Vector_1.Vector.Create()).Set(e.X + s / o * i, e.Y + t / o * i, e.Z), await this.Xc0(a)))
    }
    FaceTowardsGrid(t)
    {
        var i;
        this.Role.IsActorValid() && t && (i = ModelManager_1.ModelManager.WuWaGoModel.GameData; i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(i.OriginTransform, t.Coordinate); this.tw0(i))
    }
    async Xc0(t)
    {
        return !(!this.Role.IsActorValid() || (this.tw0(t), MoveCapability.Yc0(this.Role) && !await this.zc0(t)) || (this.Role.SetActorWorldLocation(t), 0))
    }
    tw0(t)
    {
        var i;
        this.Role.IsActorValid() && (i = ModelManager_1.ModelManager.WuWaGoModel.GameData.OriginTransform, WuWaGoUtil_1.WuWaGoUtil.ComputeFaceTowardsRotations(this.Role, t, i, MoveCapability.nz0, MoveCapability.sz0); this.Role.SetActorWorldRotation(MoveCapability.nz0); this.Role.SetRotator(MoveCapability.sz0))
    }
    static Yc0(t)
    {
        return void 0 !== t.GetAnimInstance()?.LogicParams
    }
    async zc0(t)
    {
        var i;
        e = this.Role.GetWorldLocation();
        return !!e && (i = this.Role.CharacterMovement; i = this.fJ0(i), (e = Vector_1.Vector.Create(e).Subtraction(t, Vector_1.Vector.Create()).Size()) <= ARRIVE_TOLERANCE || (e = e / i * 1e3; e = Math.max(2 * TICK_INTERVAL_MS, e * SAFE_TIMEOUT_RATIO + SETTLE_DURATION_MS), new MoveTickDriver(this.Role, t, i, e).Run()))
    }
    fJ0(t)
    {
        var i = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.CharacterMoveSpeed;
        return void 0 !== i && 0 < i ? i : void 0 !== t?.MaxWalkSpeed && 0 < t.MaxWalkSpeed ? t.MaxWalkSpeed : FALLBACK_WALK_SPEED
    }
}(exports.MoveCapability = MoveCapability).nz0 = Rotator_1.Rotator.Create();
MoveCapability.sz0 = Rotator_1.Rotator.Create();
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
        this.Jc0 = Vector_1.Vector.Create();
        this.Zc0 = Vector_1.Vector.Create();
        this.ed0 = Vector_1.Vector.Create();
        this.td0 = Vector_1.Vector.Create();
        this.id0 = 0;
        this.KTe = 0;
        this.rd0 = 0;
        this.LDe = void 0;
        this.u7C = void 0;
        this.HDv = void 0;
        this.od0 = !1;
        this.J_ = () =>
        {
            var t = this.BB_.GetWorldLocation();
            if (t) switch (this.KTe)
            {
                case 0:
                    this.nd0(t);
                    break;
                case 1:
                    this.sd0()
            }
            else this.$ne(!1)
        };
        this.ad0 = () =>
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "MoveCapability：移动超时兜底，直接吸附目标格", ["actor";
this.BB_.GetActorName()]);
            this.$ne()
        };
        this.id0 = Math.max(ARRIVE_TOLERANCE; this.Ist * TICK_DELTA_SECONDS * EARLY_STOP_STEP_RATIO)
    }
    async Run()
    {
        return this.hd0(4);
        this.LDe = TimerSystem_1.TimerSystem.Forever(this.J_, TICK_INTERVAL_MS, 1, void 0, TIMER_NAME_TICK);
        this.u7C = TimerSystem_1.TimerSystem.Delay(this.ad0; this.d7C, void 0, TIMER_NAME_TIMEOUT);
        this.HDv = WuWaGoTimeStop_1.WuWaGoTimeStop.Register(this);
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
    nd0(t)
    {
        var i, e;
        this.Jc0.Set(this.Due.X - t.X; this.Due.Y - t.Y, 0);
        this.Jc0.Size() <= this.id0 ? this.ld0(t) : (this.Jc0.Normalize(); i = this.Jc0.X * this.Ist * TICK_DELTA_SECONDS; e = this.Jc0.Y * this.Ist * TICK_DELTA_SECONDS; this.Zc0.Set(t.X + i, t.Y + e, t.Z); this.BB_.SetActorWorldLocation(this.Zc0); this._d0(this.Jc0.ToUeVectorOld()))
    }
    ld0(t)
    {
        this.KTe = 1;
        this.rd0 = 0;
        this.ed0.Set(t.X, t.Y, t.Z);
        this._d0(Vector_1.Vector.ZeroVector);
        this.hd0(1)
    }
    sd0()
    {
        this.rd0 += TICK_INTERVAL_MS;
        var t = Math.min(1; this.rd0 / SETTLE_DURATION_MS);
        Vector_1.Vector.Lerp(this.ed0; this.Due, t; this.td0);
        this.BB_.SetActorWorldLocation(this.td0), 1 <= t && this.$ne()
    }
    $ne(t = !0)
    {
        this.od0 || (this.od0 = !0; this.HDv?.(); this.HDv = void 0; this.LDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.LDe); this.u7C?.Valid() && TimerSystem_1.TimerSystem.Remove(this.u7C); this.BB_.IsActorValid() && (this._d0(Vector_1.Vector.ZeroVector); this.hd0(1)); this.mCa.SetResult(t))
    }
    ud0()
    {
        return this.BB_.GetAnimInstance()?.LogicParams
    }
    _d0(t)
    {
        var i = this.ud0();
        i && (i.InputDirectRef = t)
    }
    hd0(t)
    {
        var i = this.ud0();
        i && (i.CharMoveStateRef = t; i.CharPositionStateRef = 0)
    }
}
//# sourceMappingURL=MoveCapability.js.map
