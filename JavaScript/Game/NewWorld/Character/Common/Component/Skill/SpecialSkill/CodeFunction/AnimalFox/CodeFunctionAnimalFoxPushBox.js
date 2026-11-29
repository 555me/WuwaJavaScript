"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionAnimalFoxPushBox = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../../../Core/Common/Time");
TimerSystem_1 = require("../../../../../../../../../Core/Timer/TimerSystem");
SplineCurve_1 = require("../../../../../../../../../Core/Utils/Curve/SplineCurve");
Quat_1 = require("../../../../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../../../Core/Utils/MathUtils");
LevelGeneralNetworks_1 = require("../../../../../../../../LevelGamePlay/LevelGeneralNetworks");
ModelManager_1 = require("../../../../../../../../Manager/ModelManager");
GravityUtils_1 = require("../../../../../../../../Utils/GravityUtils");
CodeFunctionBase_1 = require("../CodeFunctionBase");
PUSH_SPEED = 63.75;
ANGLE_THRESHOLD = 60;
DEVIATE_EXIT_TIME = 100;
APPROACH_SNAP_DIST = 50;
MODEL_BUFFER_TIME = 200;
UNLOCK_ROTATION_DELAY = 200;
END_DISTANCE_TOLERANCE = 1;
DEFERRED_TRANSITION_TIMEOUT = 1;
SLIDER_MOVE_SPEED_THRESHOLD_SQUARED = 1;
REVERSE_POST_CHECK_STILL_TIME = 1;
REVERSE_POST_CHECK_MAX_TIME = 10;
REVERSE_POST_CHECK_DIRECTION_DOT = .5;
REVERSE_POST_CHECK_MAX_PUSH_DISTANCE = 30;
PUSH_BOX_MOVE_AUDIO_EVENT = "play_sfx_gp_boxforpushing_loop";
RESULT_PUSHING_FORWARD = "PushingForward";
RESULT_PROGRESS = "Progress";
RESULT_PUSHING_BOX_STATE = "PushingBoxState";
class CodeFunctionAnimalFoxPushBox extends CodeFunctionBase_1.CodeFunctionBase
{
    constructor()
    {
        super(...arguments);
        this.md = void 0;
        this.fgn = 0;
        this.nRi = 0;
        this.wZy = 0;
        this.bZy = void 0;
        this.PZy = void 0;
        this.DZy = void 0;
        this.dce = !1;
        this.AZy = !1;
        this.UZy = !1;
        this.xZy = 0;
        this.BZy = 0;
        this.kZy = 0;
        this.zcS = void 0;
        this.G8M = void 0;
        this.SCS = !1;
        this.O8M = !1;
        this.q8M = 0;
        this.F8M = 0;
        this.N8M = !1;
        this.V8M = 0;
        this.H8M = 0;
        this.j8M = !1;
        this.$8M = void 0;
        this.W8M = 0;
        this.K8M = 0;
        this.JYS = void 0;
        this.MCS = void 0;
        this.ECS = Vector_1.Vector.Create();
        this.ICS = Vector_1.Vector.Create();
        this.s_e = Vector_1.Vector.Create();
        this.MZv = Vector_1.Vector.Create();
        this.az = Quat_1.Quat.Create();
        this.Gue = Rotator_1.Rotator.Create();
        this.GZy = Vector_1.Vector.Create();
        this.qZy = Vector_1.Vector.Create();
        this.Q8M = Vector_1.Vector.Create();
        this.X8M = Vector_1.Vector.Create();
        this.OZy = void 0;
        this.FZy = void 0;
        this.Y8M = (t, i, s) =>
        {
            if (0 !== this.V8M && !this.j8M)
            {
                var h = this.V8M;
                this.z8M();
                this.j8M = !0;
                try
                {
                    1 === h ? this.J8M() : this.Z8M()
                }
                finally
                {
                    this.j8M = !1
                }
            }
        }
    }
    get IsInPushInteraction()
    {
        return this.AZy || this.dce || 0 !== this.V8M
    }
    Execute(t)
    {
        var i;
        return this.O8M ? this.K8M !== this.SpecialSkill.ReversePushRequestVersion ? this.e5M() : this.t5M() : 0 !== this.V8M ? (this.H8M += Time_1.Time.DeltaTimeSeconds; this.H8M >= DEFERRED_TRANSITION_TIMEOUT ? (i = this.V8M; this.z8M(); 2 === i ? this.DCS("等待并行移动完成超时", !1) : this.Stop("等待并行移动完成超时", !1)) : this.HZy()) : this.AZy || this.dce ? this.SCS ? this.TCS() : this.AZy ? this.NZy() : this.r6() : this.SpecialSkill.ReversePushSplineEntityId ? this.RCS() : this.SpecialSkill.PushBoxEntityId ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] Execute: 数据就绪，尝试启动"); this.VZy()) : this.HZy()
    }
    Stop(t, i; s = !1)
    {
        this.z8M(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] Stop", ["原因", t]);
        var h = this.dce && !this.SCS && !this.O8M;
        if (i && this.bZy && (i = this.SpecialSkill.SendEntityEventOnSplineFinish) && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.bZy.CreatureData.GetCreatureDataId(), i); this.ZYS(!0), h && (this.PZy && this.bZy && this.PZy.Actor.IgnoreActorWhenMoving(this.bZy.Owner, !1, !0); this.PZy && (this.PZy.Actor.SetAnimRootMotionTranslationScale(1); this.PZy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy)); this.DZy))
        {
            const e = this.DZy;
            e.SetHiddenMovementMode(!1);
            this.JcS(s), s ? e.SetLockedRotation(!1) : (this.G8M = e; this.zcS = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.G8M === e && (e.SetLockedRotation(!1); this.G8M = void 0; this.zcS = void 0)
            }, UNLOCK_ROTATION_DELAY))
        }
        return this.SpecialSkill.ClearPushBoxData();
        this.md = void 0;
        this.bZy = void 0;
        this.PZy = void 0;
        this.DZy = void 0;
        this.dce = !1;
        this.AZy = !1;
        this.UZy = !1;
        this.xZy = 0;
        this.W8M = 0;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        this.jZy(t)
    }
    ForceStop()
    {
        var t = this.V8M;
        this.JcS(!0);
        this.SCS || this.O8M || 2 === t ? this.DCS("SpecialSkill结束", !1) : (this.AZy || this.dce || 1 === t) && this.Stop("SpecialSkill结束", !1, !0);
        this.SpecialSkill.ClearPushBoxData();
        this.SpecialSkill.ClearReversePushData();
        this.z8M();
        this.i5M()
    }
    JcS(t = !1)
    {
        void 0 !== this.zcS && (TimerSystem_1.TimerSystem.Remove(this.zcS); this.zcS = void 0), t && this.G8M?.SetLockedRotation(!1);
        this.G8M = void 0
    }
    VZy()
    {
        var t = this.SpecialSkill;
        i = t.PushBoxEntityId;
        s = t.PushBoxSplineEntityId;
        if (!i || !s) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，PushBoxData未设置");
        this.Stop("PushBoxData未设置", !1);
        this.W8M = t.PushBoxRequestVersion;
        var h = t.GetOwnerEntity();
        if (this.PZy = h.GetComponent(3); this.DZy = h.GetComponent(197), !this.PZy || !this.DZy) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，狐狸组件缺失");
        this.Stop("狐狸组件缺失", !1);
        var e = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(i))?.Entity;
        if (!e?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，箱子实体不存在", ["entityId", i]);
        this.Stop("箱子实体不存在", !1);
        if (this.bZy = e.GetComponent(1), !this.bZy) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，箱子BaseActorComponent缺失");
        this.Stop("箱子BaseActorComponent缺失", !1);
        e = h.GetComponent(0)?.GetPbDataId() ?? 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 加载样条", ["splineEntityId", s], ["pbDataId", e]);
        h = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(s, e);
        if (!h) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，样条加载失败", ["splineId", s]);
        this.Stop("样条加载失败", !1);
        this.wZy = t.PushBoxCollisionRadius + this.PZy.ScaledRadius, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] TryStart", ["entityId", i], ["splineEntityId", s], ["radius";
this.wZy]);
        this.md = new SplineCurve_1.SplineCurve;
        this.md.Init(h.SplineCurves.Position, h.SplineCurves.ReparamTable.Points, h.SplineCurves.Rotation, h.SplineCurves.Scale);
        var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(s);
        r = (t?.Transform && this.md.SetSplineTransform(t.Transform, !1), ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(s, e); this.fgn = this.md.GetSplineLength(); this.md.GetSplinePointsNum());
        for (let t = 0; t < r; t++) this.md.GetLocationAtSplinePoint(t, 1; this.GZy), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] SplinePoint", ["index", t], ["pos", `${Math.round(this.GZy.X)},${Math.round(this.GZy.Y)},` + Math.round(this.GZy.Z)]);
        i = this.bZy.ActorLocationProxy;
        h = this.md.FindInputKeyClosestToWorldLocation(i);
        if (this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(h); this.r5M(!0)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 忽略已在终点的重复请求", ["dist", Math.round(this.nRi)], ["length", Math.round(this.fgn)]);
        this.Stop("箱子已在终点", !1);
        this.AZy = !0;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        t = this.PZy.Actor.D_K2_GetActorLocation();
        s = this.bZy.ActorLocationProxy;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] Start Approach", ["dist", Math.round(this.nRi)], ["length", Math.round(this.fgn)], ["foxPos", `${Math.round(t.X)},${Math.round(t.Y)},` + Math.round(t.Z)], ["boxPos", `${Math.round(s.X)},${Math.round(s.Y)},` + Math.round(s.Z)]);
        this.HZy()
    }
    NZy()
    {
        if (!(this.PZy && this.DZy && this.md && this.bZy)) return this.Stop("组件引用丢失", !1);
        this.md.GetLocationAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.GZy);
        this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.qZy);
        var t = this.GZy.X - this.qZy.X * this.wZy;
        i = this.GZy.Y - this.qZy.Y * this.wZy;
        s = this.PZy.ActorLocationProxy;
        t = t - s.X;
        i = i - s.Y;
        return Math.sqrt(t * t + i * i) > APPROACH_SNAP_DIST || this.o5M(1) ? this.HZy() : this.Stop("注册移动完成回调失败", !1)
    }
    $Zy()
    {
        var t;
        this.PZy && this.DZy && this.bZy && (this.LCS("FoxPushBox.Snap"); t = this.bZy.ActorRotationProxy; this.BZy = t.Yaw; this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.qZy); this.kZy = Math.atan2(this.qZy.Y; this.qZy.X) * (180 / Math.PI); this.AZy = !1; this.dce = !0; this.xZy = 0; this.PZy.Actor.SetAnimRootMotionTranslationScale(0); this.PZy.Actor.IgnoreActorWhenMoving(this.bZy.Owner, !0, !0); this.JcS(); this.DZy.SetLockedRotation(!0); this.DZy.SetHiddenMovementMode(!0); this.WZy(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 43, "[FoxPushBox] EnterPushState")
    }
    o5M(t)
    {
        if (this.V8M !== t)
        {
            if (0 !== this.V8M || !this.n5M()) return !1;
            this.V8M = t;
            this.H8M = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] DeferEnterState", ["transition", t])
        }
        return !0
    }
    n5M()
    {
        var t = this.PZy?.Actor;
        return !!t?.IsValid() && (this.$8M !== t && (this.i5M(), t.OnCharacterMovementUpdated.Add(this.Y8M); this.$8M = t), !0)
    }
    i5M()
    {
        this.$8M?.IsValid() && this.$8M.OnCharacterMovementUpdated.Remove(this.Y8M);
        this.$8M = void 0
    }
    z8M()
    {
        this.V8M = 0;
        this.H8M = 0
    }
    J8M()
    {
        var t = this.PZy?.Actor;
        i = this.bZy?.Owner;
        this.AZy && this.W8M && this.W8M === this.SpecialSkill.PushBoxRequestVersion ? t?.IsValid() && t.RootComponent?.IsValid() && this.DZy?.CharacterMovement?.IsValid() && i?.IsValid() && this.md ? this.r5M(!0) ? this.Stop("箱子已在终点", !1) : this.$Zy() : this.Stop("延迟进入时组件已失效", !1) : this.Stop("延迟进入请求已失效", !1)
    }
    Z8M()
    {
        var t;
        this.K8M !== this.SpecialSkill.ReversePushRequestVersion ? this.e5M() : (t = this.PZy?.Actor)?.IsValid() && t.RootComponent?.IsValid() && this.DZy?.CharacterMovement?.IsValid() && this.md && this.MCS?.IsValid() ? this.PCS() : this.DCS("延迟进入时组件已失效", !1)
    }
    r5M(t)
    {
        return !this.md || !this.bZy || this.fgn <= END_DISTANCE_TOLERANCE || (t && (t = this.md.FindInputKeyClosestToWorldLocation(this.bZy.ActorLocationProxy); this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(t)); this.nRi >= this.fgn - END_DISTANCE_TOLERANCE)
    }
    r6()
    {
        if (!(this.PZy && this.DZy && this.md && this.bZy)) return this.Stop("组件引用丢失", !1);
        var t = this.bZy.ActorLocationProxy;
        if (0 === t.X && 0 === t.Y && 0 === t.Z) return this.Stop("箱子实体已失效", !1);
        if (this.nRi >= this.fgn - 1) return this.WZy();
        this.Stop("到达终点", !0);
        var t = Time_1.Time.DeltaTimeSeconds;
        i = (this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.qZy); this.fgn - this.nRi <= this.wZy);
        if (!i && this.KZy(t)) return this.Stop("输入长期偏移", !1);
        i && (this.UZy = !0);
        i = this.UZy ? this.QZy(t) : 0;
        if (i <= MathUtils_1.MathUtils.SmallNumber) this.ZYS(!0);
        else
        {
            if (this.ZYS(); this.nRi += i; this.nRi >= this.fgn) return this.nRi = this.fgn;
            this.WZy();
            this.Stop("到达终点", !0);
            this.WZy()
        }
        return this.HZy()
    }
    KZy(t)
    {
        var i = this.PZy.InputDirectProxy;
        return i.IsNearlyZero() ? (this.xZy = 0; this.UZy = !1) : (i = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(this.qZy, i, Vector_1.Vector.UpVectorProxy), Math.abs(i) > ANGLE_THRESHOLD ? (this.UZy = !1; this.xZy += 1e3 * t; this.xZy >= DEVIATE_EXIT_TIME) : (this.UZy = !0; this.xZy = 0, !1))
    }
    QZy(t)
    {
        return PUSH_SPEED * t
    }
    ZYS(t = !1)
    {
        t ? void 0 !== this.JYS && (AudioSystem_1.AudioSystem.ExecuteAction(this.JYS, 0); this.JYS = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[FoxPushBox] 停止推箱移动音效") : this.bZy && void 0 === this.JYS && (this.JYS = AudioSystem_1.AudioSystem.PostEvent(PUSH_BOX_MOVE_AUDIO_EVENT; this.bZy.Owner,
        {
            StopWhenOwnerDestroyed: !0
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[FoxPushBox] 播放推箱移动音效")
    }
    WZy()
    {
        var t, i, s;
        this.md && this.PZy && this.DZy && this.bZy && (this.md.GetLocationAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.GZy); this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.qZy); t = this.bZy.ActorLocationProxy; this.s_e.Set(this.GZy.X; this.GZy.Y, t.Z); this.bZy.SetActorLocation(this.s_e.ToUeVector(), "FoxPushBox"); this.qZy.IsNearlyZero() && this.qZy.DeepCopy(this.PZy.ActorForwardProxy); t = Math.atan2(this.qZy.Y; this.qZy.X) * (180 / Math.PI) - this.kZy; t = this.BZy + t; this.Gue.Set(0, t, 0); this.bZy.SetActorRotation(this.Gue.ToUeRotator(), "FoxPushBox", !1); t = this.GZy.X - this.qZy.X * this.wZy; i = this.GZy.Y - this.qZy.Y * this.wZy; s = this.PZy.ActorLocationProxy; this.s_e.Set(t - s.X, i - s.Y, 0); this.PZy.AddActorWorldOffset(this.s_e.ToUeVector(), "FoxPushBox", !1); this.XZy(this.qZy))
    }
    XZy(t)
    {
        var i, s;
        this.PZy && this.DZy && (i = this.DZy.GravityDirect; s = t.X * i.X + t.Y * i.Y + t.Z * i.Z; this.MZv.Set(t.X - s * i.X, t.Y - s * i.Y, t.Z - s * i.Z); this.MZv.Normalize(); t = this.DZy.GravityUp, MathUtils_1.MathUtils.LookRotationUpFirst(this.MZv, t; this.az); this.az.Rotator(this.Gue); this.PZy.SetActorRotation(this.Gue.ToUeRotator(), "FoxPushBox", !1))
    }
    LCS(t)
    {
        var i, s, h, e;
        this.PZy && this.md && (i = this.PZy.Entity.GetComponent(196)) && (e = MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1); this.md.GetLocationAtDistanceAlongSpline(e, 1; this.GZy); this.md.GetDirectionAtDistanceAlongSpline(e, 1; this.qZy); e = this.GZy.X - this.qZy.X * this.wZy; s = this.GZy.Y - this.qZy.Y * this.wZy; h = this.PZy.ActorLocationProxy.Z; this.s_e.Set(e, s, h); e = Math.atan2(this.qZy.Y; this.qZy.X) * (180 / Math.PI); this.Gue.Set(0, e, 0); i.SetLocationAndRotatorWithModelBuffer(this.s_e.ToUeVector(); this.Gue.ToUeRotator(), MODEL_BUFFER_TIME, t))
    }
    wCS(t)
    {
        var i;
        this.MCS && (i = this.MCS.K2_GetActorLocation(); t.Set(i.X + this.ECS.X, i.Y + this.ECS.Y, i.Z + this.ECS.Z))
    }
    RCS()
    {
        var t = this.SpecialSkill;
        i = (this.K8M = t.ReversePushRequestVersion, t.ReversePushSplineEntityId);
        s = t.ReversePushSeqEntityId;
        h = t.ReversePushSliderTag;
        if (!i || !s || !h) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，ReversePushData未设置");
        this.DCS("ReversePushData未设置", !1);
        var e = t.GetOwnerEntity();
        if (this.PZy = e.GetComponent(3); this.DZy = e.GetComponent(197), !this.PZy || !this.DZy) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，狐狸组件缺失");
        this.DCS("狐狸组件缺失", !1);
        var r = this.bCS(s, h);
        if (r) return this.DCS(r, !1);
        r = e.GetComponent(0)?.GetPbDataId() ?? 0;
        e = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(i, r);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，样条加载失败", ["splineId", i]);
        this.DCS("样条加载失败", !1);
        this.wZy = t.ReversePushRadius + this.PZy.ScaledRadius;
        this.md = new SplineCurve_1.SplineCurve;
        this.md.Init(e.SplineCurves.Position, e.SplineCurves.ReparamTable.Points, e.SplineCurves.Rotation, e.SplineCurves.Scale);
        t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i), t?.Transform && this.md.SetSplineTransform(t.Transform, !1), ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(i, r);
        this.fgn = this.md.GetSplineLength();
        this.wCS(this.ICS);
        this.GZy.DeepCopy(this.ICS);
        e = this.md.FindInputKeyClosestToWorldLocation(this.GZy);
        return this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(e);
        this.o5M(2) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] TryStart", ["splineEntityId", i], ["seqEntityId", s], ["sliderTag", h], ["radius";
this.wZy], ["dist", Math.round(this.nRi)], ["length", Math.round(this.fgn)]); this.HZy()) : this.DCS("注册移动完成回调失败", !1)
    }
    bCS(t, i)
    {
        var s = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t))?.Entity;
        if (!s?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，Seq实体不存在", ["seqEntityId", t]), "Seq实体不存在";
        t = s.GetComponent(182)?.GetPlayingSequenceActor();
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，SequenceActor不存在"), "SequenceActor不存在";
        t = t.GetBindingByTag(new UE.FName(i), !0);
        if (!t || t.Num() <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，SliderActor不存在", ["sliderTag", i]), "SliderActor不存在";
        t = t.Get(0);
        if (!t || "function" != typeof t.IsValid || !t.IsValid() || "function" != typeof t.K2_GetActorLocation) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，Slider绑定对象不是有效Actor", ["sliderTag", i]), "Slider绑定对象不是有效Actor";
        this.MCS = t;
        i = s.GetComponent(1);
        s = t.K2_GetActorLocation();
        this.ECS.Reset(), i && (t = i.ActorLocationProxy; this.ECS.Set(t.X - s.X, t.Y - s.Y, t.Z - s.Z))
    }
    e5M()
    {
        return this.z8M(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] RestartPostCheck", ["requestVersion";
this.SpecialSkill.ReversePushRequestVersion]);
        this.md = void 0;
        this.MCS = void 0;
        this.ECS.Reset();
        this.ICS.Reset();
        this.PZy = void 0;
        this.DZy = void 0;
        this.fgn = 0;
        this.nRi = 0;
        this.wZy = 0;
        this.dce = !1;
        this.AZy = !1;
        this.SCS = !1;
        this.O8M = !1;
        this.UZy = !1;
        this.q8M = 0;
        this.F8M = 0;
        this.N8M = !1;
        this.RCS()
    }
    PCS()
    {
        this.PZy && this.DZy && (this.SCS = !0; this.O8M = !1; this.dce = !0; this.AZy = !1; this.UZy = !0; this.PZy.Actor.SetAnimRootMotionTranslationScale(0); this.PZy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.MCS?.IsValid() && this.PZy.Actor.IgnoreActorWhenMoving(this.MCS, !0, !0); this.JcS(); this.DZy.SetLockedRotation(!0); this.DZy.SetHiddenMovementMode(!0); this.LCS("FoxReversePush.Snap"); this.SpecialSkill.OnPushBoxInteractionStateChanged())
    }
    TCS()
    {
        if (!(this.PZy && this.DZy && this.md && this.MCS)) return this.DCS("组件引用丢失", !1);
        if (!this.MCS.IsValid()) return this.DCS("滑块Actor已失效", !1);
        this.wCS(this.s_e);
        this.s_e.Subtraction(this.ICS; this.Q8M), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.PZy; this.Q8M);
        var t = Time_1.Time.DeltaTimeSeconds;
        t = (this.UZy = 0 < t && this.Q8M.SizeSquared() > SLIDER_MOVE_SPEED_THRESHOLD_SQUARED * t * t; this.ICS.DeepCopy(this.s_e); this.GZy.DeepCopy(this.s_e); this.md.FindInputKeyClosestToWorldLocation(this.GZy));
        return this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(t);
        this.nRi >= this.fgn - this.wZy ? (this.ACS(); this.s5M()) : (this.ACS(); this.HZy())
    }
    ACS()
    {
        var t, i, s;
        this.md && this.PZy && this.DZy && (this.md.GetLocationAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.GZy); this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.qZy); this.qZy.IsNearlyZero() && this.qZy.DeepCopy(this.PZy.ActorForwardProxy); t = this.GZy.X - this.qZy.X * this.wZy; i = this.GZy.Y - this.qZy.Y * this.wZy; s = this.PZy.ActorLocationProxy; this.s_e.Set(t - s.X, i - s.Y, 0); this.PZy.AddActorWorldOffset(this.s_e.ToUeVector(), "FoxReversePush", !1); this.XZy(this.qZy))
    }
    s5M()
    {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] EnterPostCheck");
        this.PZy && (this.PZy.Actor.SetAnimRootMotionTranslationScale(1); this.PZy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.PZy.SetInputFacing(this.PZy.ActorForwardProxy, !0); this.MCS?.IsValid()) && this.PZy.Actor.IgnoreActorWhenMoving(this.MCS, !1, !0);
        this.DZy && (this.DZy.SetHiddenMovementMode(!1); this.DZy.SetLockedRotation(!1));
        this.wCS(this.ICS);
        this.dce = !1;
        this.SCS = !1;
        this.UZy = !1;
        this.O8M = !0;
        this.q8M = 0;
        this.F8M = 0;
        this.N8M = !1;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        this.HZy()
    }
    t5M()
    {
        if (!(this.PZy && this.DZy && this.MCS && this.MCS.IsValid())) return this.DCS("后检测引用失效", !1);
        var t = Time_1.Time.DeltaTimeSeconds;
        if (!(t <= 0))
        {
            if (this.F8M += t; this.F8M >= REVERSE_POST_CHECK_MAX_TIME) return this.DCS("后检测达到最大时长", !1);
            if (this.wCS(this.s_e); this.s_e.Subtraction(this.ICS; this.Q8M), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.PZy; this.Q8M); this.Q8M.SizeSquared() > SLIDER_MOVE_SPEED_THRESHOLD_SQUARED * t * t) this.N8M = !0;
            this.q8M = 0;
            this.a5M(t);
            else if (this.N8M && (this.q8M += t; this.q8M >= REVERSE_POST_CHECK_STILL_TIME)) return this.DCS("滑块回程后长时间静止", !0);
            this.ICS.DeepCopy(this.s_e)
        }
        return this.HZy()
    }
    a5M(i)
    {
        var s = this.PZy;
        h = this.DZy;
        e = this.MCS;
        if (s && h && e && e.IsValid())
        {
            var t = this.Q8M.SizeSquared();
            if (!(t <= MathUtils_1.MathUtils.SmallNumber))
            {
                var r = s.Actor.D_K2_GetActorLocation();
                r = (this.X8M.Set(r.X - this.ICS.X, r.Y - this.ICS.Y, r.Z - this.ICS.Z), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(s; this.X8M), Math.sqrt(t));
                o = this.X8M.Size();
                _ = Vector_1.Vector.DotProduct(this.Q8M; this.X8M);
                if (!(o > MathUtils_1.MathUtils.SmallNumber && _ / (r * o) < REVERSE_POST_CHECK_DIRECTION_DOT))
                {
                    r = MathUtils_1.MathUtils.Clamp(_ / t, 0, 1);
                    o = (this.Q8M.Multiply(r; this.MZv); this.X8M.SubtractionEqual(this.MZv); this.X8M.Size());
                    if (!(o >= this.wZy))
                    {
                        let t = o;
                        t <= MathUtils_1.MathUtils.SmallNumber && (Vector_1.Vector.CrossProduct(GravityUtils_1.GravityUtils.GetGravityUpForActor(s); this.Q8M; this.X8M), (t = this.X8M.Size()) <= MathUtils_1.MathUtils.SmallNumber) || (_ = Math.min(this.wZy - o, REVERSE_POST_CHECK_MAX_PUSH_DISTANCE); this.X8M.MultiplyEqual(_ / t), s.Actor.IgnoreActorWhenMoving(e, !0, !0), h.MoveCharacter(this.X8M, i, "FoxReversePush.PostCheck"), e.IsValid() && s.Actor.IgnoreActorWhenMoving(e, !1, !0))
                    }
                }
            }
        }
    }
    DCS(t, i)
    {
        return this.z8M(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] Stop", ["原因", t], ["正常结束", i]);
        this.SCS && (this.PZy && (this.PZy.Actor.SetAnimRootMotionTranslationScale(1); this.PZy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.PZy.SetInputFacing(this.PZy.ActorForwardProxy, !0)); this.DZy && (this.DZy.SetHiddenMovementMode(!1); this.DZy.SetLockedRotation(!1)); this.PZy) && this.MCS?.IsValid() && this.PZy.Actor.IgnoreActorWhenMoving(this.MCS, !1, !0);
        this.SpecialSkill.ClearReversePushData();
        this.md = void 0;
        this.MCS = void 0;
        this.ECS.Reset();
        this.ICS.Reset();
        this.PZy = void 0;
        this.DZy = void 0;
        this.dce = !1;
        this.SCS = !1;
        this.O8M = !1;
        this.UZy = !1;
        this.q8M = 0;
        this.F8M = 0;
        this.N8M = !1;
        this.K8M = 0;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        this.jZy(t)
    }
    HZy()
    {
        return this.OZy || (this.OZy = this.CreateSuccessResult());
        this.OZy.Values.BoolValues.Add(RESULT_PUSHING_FORWARD; this.UZy);
        this.OZy.Values.BoolValues.Add(RESULT_PUSHING_BOX_STATE; this.dce);
        this.OZy.Values.FloatValues.Add(RESULT_PROGRESS, 0 < this.fgn ? this.nRi / this.fgn : 0);
        this.OZy
    }
    jZy(t)
    {
        return this.FZy || (this.FZy = this.CreateSuccessResult());
        this.FZy.Values.BoolValues.Add(RESULT_PUSHING_FORWARD, !1);
        this.FZy.Values.BoolValues.Add(RESULT_PUSHING_BOX_STATE, !1);
        this.FZy.Values.FloatValues.Add(RESULT_PROGRESS, 0 < this.fgn ? this.nRi / this.fgn : 0);
        this.FZy
    }
}(exports.CodeFunctionAnimalFoxPushBox = CodeFunctionAnimalFoxPushBox).FunctionName = "AnimalFox.PushBox";
//# sourceMappingURL=CodeFunctionAnimalFoxPushBox.js.map
