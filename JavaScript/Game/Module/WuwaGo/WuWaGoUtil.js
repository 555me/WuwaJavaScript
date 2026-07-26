"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoUtil = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EffectContext_1 = require("../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../Effect/EffectSystem");
GlobalData_1 = require("../../GlobalData");
WuWaGoGlobal_1 = require("./WuWaGoGlobal");
WuWaGoTimeStop_1 = require("./WuWaGoTimeStop");
ONE_SHOT_TIMEOUT_BUFFER_MS = 1e4;
FRAC_EPSILON = .05;
class WuWaGoUtil
{
    static GetCoordinateKey(t, o, a)
    {
        return t + `,${o},` + a
    }
    static GetCoordinateKeyByVector(t)
    {
        return `${t.X},${t.Y},` + t.Z
    }
    static SnapToHalf(t)
    {
        return Math.round(2 * t) / 2
    }
    static SnapVectorToHalf(t)
    {
        var o = WuWaGoUtil.SnapToHalf(t.X);
        a = WuWaGoUtil.SnapToHalf(t.Y);
        e = WuWaGoUtil.SnapToHalf(t.Z);
        i = t.X !== o || t.Y !== a || t.Z !== e;
        return i && t.Set(o, a, e), i
    }
    static GetWorldPositionByCoordinate(t, o, a)
    {
        var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting.SingleGridSize;
        a = a ?? Vector_1.Vector.Create();
        return a.Set(o.X * e, o.Y * e, o.Z * e), t.TransformPosition(a, a), a
    }
    static GetWorldRotator(t, o, a)
    {
        a = a ?? Rotator_1.Rotator.Create();
        return t.TransformRotation(o, a), a
    }
    static ConvertLocalPositionToCoordinate(t, o)
    {
        var a = WuWaGoGlobal_1.WuWaGoGlobal.Setting.SingleGridSize;
        o = o ?? Vector_1.Vector.Create();
        return o.Set((t.X ?? 0) / a, (t.Y ?? 0) / a, (t.Z ?? 0) / a), o
    }
    static AlignCoordinateByGridShape(t, o)
    {
        return "Vertical" === o ? WuWaGoUtil.SnapVectorToHalf(t) : WuWaGoUtil.RoundIfNotInteger(t)
    }
    static ConvertLocalPositionToGridCoordinate(t, o)
    {
        t = WuWaGoUtil.ConvertLocalPositionToCoordinate(t, o);
        o = WuWaGoUtil.InferGridShapeFromCoordinate(t);
        return void 0 !== o && WuWaGoUtil.AlignCoordinateByGridShape(t, o), o
    }
    static ConvertWorldPositionToCoordinate(t, o, a)
    {
        return t.InverseTransformPosition(o, WuWaGoUtil.Hw0), WuWaGoUtil.ConvertLocalPositionToCoordinate(WuWaGoUtil.Hw0, a)
    }
    static ConvertWorldPositionToGridCoordinate(t, o, a)
    {
        return t.InverseTransformPosition(o, WuWaGoUtil.Hw0), WuWaGoUtil.ConvertLocalPositionToGridCoordinate(WuWaGoUtil.Hw0, a)
    }
    static RoundIfNotInteger(t)
    {
        if ("number" == typeof t) return Number.isInteger(t) ? t : Math.round(t);
        let o = !1;
        var a, e, i;
        return t instanceof Rotator_1.Rotator ? (a = Number.isInteger(t.Pitch) ? t.Pitch : Math.round(t.Pitch); e = Number.isInteger(t.Yaw) ? t.Yaw : Math.round(t.Yaw); i = Number.isInteger(t.Roll) ? t.Roll : Math.round(t.Roll), (o = a !== t.Pitch || e !== t.Yaw || i !== t.Roll) && t.Set(a, e, i)) : (void 0 === t.X || Number.isInteger(t.X) || (t.X = Math.round(t.X); o = !0), void 0 === t.Y || Number.isInteger(t.Y) || (t.Y = Math.round(t.Y); o = !0), void 0 === t.Z || Number.isInteger(t.Z) || (t.Z = Math.round(t.Z); o = !0)), o
    }
    static InferGridShapeFromCoordinate(t)
    {
        var o = Math.abs(t.X - Math.round(t.X));
        t = Math.abs(t.Y - Math.round(t.Y));
        a = o < FRAC_EPSILON;
        e = t < FRAC_EPSILON;
        o = Math.abs(o - .5) < FRAC_EPSILON;
        t = Math.abs(t - .5) < FRAC_EPSILON;
        return o && e || t && a ? "Vertical" : a && e ? "Horizontal" : void 0
    }
    static ConvertRotatorConfigToLocal(t, o, a)
    {
        a = a ?? Rotator_1.Rotator.Create();
        return o && (a.Set(o.Y ?? 0, o.Z ?? 0, o.X ?? 0); o = Quat_1.Quat.Create(), t.InverseTransformRotation(a.Quaternion(), o), a.DeepCopy(o.Rotator())), a
    }
    static async PlayEffectAtCoordinate(t, o, a, e, i; r = 0)
    {
        const n = new CustomPromise_1.CustomPromise;
        a = WuWaGoUtil.GetWorldPositionByCoordinate(o, a), a.Z += r;
        r = Quat_1.Quat.Create();
        o.GetRotation().Multiply(e.Quaternion(), r);
        o = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(r.ToUeQuat(), a.ToUeVector(), Vector_1.Vector.OneVectorDouble), t, "SlidingBlocksController.PlayAreaLoopEffect", new EffectContext_1.EffectContext(void 0, i), 3, void 0, () =>
        {
            n.SetResult()
        });
        return await n.Promise, o
    }
    static PickRandomMontage(t)
    {
        if (0 !== t.length) return 1 === t.length ? t[0] : t[Math.floor(Math.random() * t.length)]
    }
    static GetMontagePlayRate()
    {
        var t = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MontagePlayRate;
        return void 0 !== t && 0 < t ? t : 1
    }
    static async PlayMontageOnActor(t, o)
    {
        var a = WuWaGoUtil.GetActorAnimInstance(t, "PlayMontageOnActor");
        if (a)
        {
            WuWaGoUtil.ResetRoleRootMotionState(t, "PlayMontageOnActor.Begin");
            try
            {
                await new WuWaGoMontagePlayer(a, o, 1).Play()
            }
            finally
            {
                WuWaGoUtil.ResetRoleRootMotionState(t, "PlayMontageOnActor.End")
            }
        }
    }
    static async PlayMontageOnActorUntilEnded(t, o)
    {
        var a = WuWaGoUtil.GetActorAnimInstance(t, "PlayMontageOnActorUntilEnded");
        if (a)
        {
            WuWaGoUtil.ResetRoleRootMotionState(t, "PlayMontageOnActorUntilEnded.Begin");
            try
            {
                await new WuWaGoMontagePlayer(a, o, 0).Play()
            }
            finally
            {
                WuWaGoUtil.ResetRoleRootMotionState(t, "PlayMontageOnActorUntilEnded.End")
            }
        }
    }
    static async PlayMontageWithRootMotion(t, o; a = 1)
    {
        var e = t?.CharacterMovement;
        if (e?.IsValid())
        {
            var i = WuWaGoUtil.GetActorAnimInstance(t, "PlayMontageWithRootMotion");
            if (i)
            {
                t.MarkActorWorldTransformDirty();
                var r = e.MovementMode;
                n = e.CustomMovementMode;
                s = t.GetActorEnableCollision();
                i.SetRootMotionMode(3);
                try
                {
                    t.SetActorEnableCollision(!1);
                    e.SetMovementMode(5, 0);
                    e.Velocity = Vector_1.Vector.ZeroVector, await new WuWaGoMontagePlayer(i, o, a).Play()
                }
                finally
                {
                    e.Velocity = Vector_1.Vector.ZeroVector, WuWaGoUtil.ResetRoleRootMotionState(t, "PlayMontageWithRootMotion.End");
                    e.SetMovementMode(r, n);
                    t.SetActorEnableCollision(s)
                }
            }
        }
    }
    static ResetRoleRootMotionState(t, o)
    {
        var a;
        t && (t.SetAnimRootMotionTranslationScale(1), (a = t.GetAnimInstance())?.IsValid() && a.SetRootMotionMode(1), (a = t.CharacterMovement)?.IsValid()) && (a.Velocity = Vector_1.Vector.ZeroVector; 5 === a.MovementMode) && (a.SetMovementMode(1, 0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("WuWaGo", 19, o + ": 重置RootMotion移动模式", ["roleId", t.Id])
    }
    static ComputeFaceTowardsRotations(t, o, a, e, i)
    {
        t = t.GetWorldLocation();
        t && (WuWaGoUtil.SB0.Set(o.X, o.Y, t.Z); o = UE.KismetMathLibrary.D_FindLookAtRotation(t, WuWaGoUtil.SB0.ToUeVector()); e.Set(o.Pitch, o.Yaw, o.Roll), WuWaGoUtil.ConvertRotatorConfigToLocal(a,
        {
            X: o.Roll,
            Y: o.Pitch,
            Z: o.Yaw
        }, i), WuWaGoUtil.RoundIfNotInteger(i))
    }
    static GetActorAnimInstance(t, o)
    {
        if (t)
        {
            var a = t.GetAnimInstance();
            if (a) return a;
            Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, o + ": AnimInstance 为空", ["actor";
t.GetActorName()])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, o + ": role 为空")
    }
}(exports.WuWaGoUtil = WuWaGoUtil).SB0 = Vector_1.Vector.Create();
WuWaGoUtil.Hw0 = Vector_1.Vector.Create();
class WuWaGoMontagePlayer
{
    constructor(t, o, a)
    {
        this.rRe = t;
        this.H4f = o;
        this.tm0 = a;
        this.PausedByTimeStop = !1;
        this.mCa = new CustomPromise_1.CustomPromise;
        this.TDe = void 0;
        this.SKv = void 0;
        this.ud0 = !1;
        this.im0 = (t, o) =>
        {
            t === this.H4f && this.$ne()
        };
        this.Kue = (t, o) =>
        {
            t === this.H4f && this.$ne()
        };
        this.md0 = () =>
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 19, "Montage 超时兜底触发", ["montage";
this.H4f.GetName()]);
            this.$ne()
        }
    }
    async Play()
    {
        var t = this.rRe.Montage_Play(this.H4f; this.oZ0());
        t <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "Montage_Play 返回长度<=0，未播放", ["montage";
this.H4f.GetName()]) : (1 === this.tm0 && this.rRe.OnMontageBlendingOut.Add(this.im0); this.rRe.OnMontageEnded.Add(this.Kue); t = Math.max(0, 1e3 * t + ONE_SHOT_TIMEOUT_BUFFER_MS); this.TDe = TimerSystem_1.TimerSystem.Delay(this.md0, t); this.SKv = WuWaGoTimeStop_1.WuWaGoTimeStop.Register(this), await this.mCa.Promise)
    }
    PauseByTimeStop()
    {
        WuWaGoTimeStop_1.WuWaGoTimeStop.PauseTimerHandle(this.TDe)
    }
    ResumeByTimeStop()
    {
        WuWaGoTimeStop_1.WuWaGoTimeStop.ResumeTimerHandle(this.TDe)
    }
    CancelByTimeStop(t)
    {
        this.$ne()
    }
    oZ0()
    {
        return WuWaGoUtil.GetMontagePlayRate()
    }
    $ne()
    {
        this.ud0 || (this.ud0 = !0; this.SKv?.(); this.SKv = void 0; this.rRe.OnMontageBlendingOut.Remove(this.im0); this.rRe.OnMontageEnded.Remove(this.Kue); this.TDe?.Valid() && TimerSystem_1.TimerSystem.Remove(this.TDe); this.mCa.SetResult())
    }
}
//# sourceMappingURL=WuWaGoUtil.js.map
