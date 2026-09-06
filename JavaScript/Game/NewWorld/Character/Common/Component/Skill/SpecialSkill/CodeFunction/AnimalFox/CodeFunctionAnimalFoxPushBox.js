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
        this.kHy = 0;
        this.GHy = void 0;
        this.qHy = void 0;
        this.OHy = void 0;
        this.dce = !1;
        this.FHy = !1;
        this.NHy = !1;
        this.VHy = 0;
        this.HHy = 0;
        this.jHy = 0;
        this.kZy = void 0;
        this.w_M = void 0;
        this.WrS = !1;
        this.R_M = !1;
        this.L_M = 0;
        this.P_M = 0;
        this.b_M = !1;
        this.D_M = 0;
        this.A_M = 0;
        this.U_M = !1;
        this.B_M = void 0;
        this.x_M = 0;
        this.k_M = 0;
        this.XTS = void 0;
        this.KrS = void 0;
        this.QrS = Vector_1.Vector.Create();
        this.XrS = Vector_1.Vector.Create();
        this.s_e = Vector_1.Vector.Create();
        this.mZv = Vector_1.Vector.Create();
        this.az = Quat_1.Quat.Create();
        this.Gue = Rotator_1.Rotator.Create();
        this.$Hy = Vector_1.Vector.Create();
        this.WHy = Vector_1.Vector.Create();
        this.G_M = Vector_1.Vector.Create();
        this.O_M = Vector_1.Vector.Create();
        this.KHy = void 0;
        this.QHy = void 0;
        this.q_M = (t, i, s) =>
        {
            if (0 !== this.D_M && !this.U_M)
            {
                var h = this.D_M;
                this.F_M();
                this.U_M = !0;
                try
                {
                    1 === h ? this.N_M() : this.V_M()
                }
                finally
                {
                    this.U_M = !1
                }
            }
        }
    }
    get IsInPushInteraction()
    {
        return this.FHy || this.dce || 0 !== this.D_M
    }
    Execute(t)
    {
        var i;
        return this.R_M ? this.k_M !== this.SpecialSkill.ReversePushRequestVersion ? this.H_M() : this.j_M() : 0 !== this.D_M ? (this.A_M += Time_1.Time.DeltaTimeSeconds; this.A_M >= DEFERRED_TRANSITION_TIMEOUT ? (i = this.D_M; this.F_M(); 2 === i ? this.ioS("等待并行移动完成超时", !1) : this.Stop("等待并行移动完成超时", !1)) : this.zHy()) : this.FHy || this.dce ? this.WrS ? this.YrS() : this.FHy ? this.XHy() : this.r6() : this.SpecialSkill.ReversePushSplineEntityId ? this.zrS() : this.SpecialSkill.PushBoxEntityId ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] Execute: 数据就绪，尝试启动"); this.YHy()) : this.zHy()
    }
    Stop(t, i; s = !1)
    {
        this.F_M(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] Stop", ["原因", t]);
        var h = this.dce && !this.WrS && !this.R_M;
        if (i && this.GHy && (i = this.SpecialSkill.SendEntityEventOnSplineFinish) && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.GHy.CreatureData.GetCreatureDataId(), i); this.YTS(!0), h && (this.qHy && this.GHy && this.qHy.Actor.IgnoreActorWhenMoving(this.GHy.Owner, !1, !0); this.qHy && (this.qHy.Actor.SetAnimRootMotionTranslationScale(1); this.qHy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy)); this.OHy))
        {
            const e = this.OHy;
            e.SetHiddenMovementMode(!1);
            this.GZy(s), s ? e.SetLockedRotation(!1) : (this.w_M = e; this.kZy = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.w_M === e && (e.SetLockedRotation(!1); this.w_M = void 0; this.kZy = void 0)
            }, UNLOCK_ROTATION_DELAY))
        }
        return this.SpecialSkill.ClearPushBoxData();
        this.md = void 0;
        this.GHy = void 0;
        this.qHy = void 0;
        this.OHy = void 0;
        this.dce = !1;
        this.FHy = !1;
        this.NHy = !1;
        this.VHy = 0;
        this.x_M = 0;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        this.JHy(t)
    }
    ForceStop()
    {
        var t = this.D_M;
        this.GZy(!0);
        this.WrS || this.R_M || 2 === t ? this.ioS("SpecialSkill结束", !1) : (this.FHy || this.dce || 1 === t) && this.Stop("SpecialSkill结束", !1, !0);
        this.SpecialSkill.ClearPushBoxData();
        this.SpecialSkill.ClearReversePushData();
        this.F_M();
        this.$_M()
    }
    GZy(t = !1)
    {
        void 0 !== this.kZy && (TimerSystem_1.TimerSystem.Remove(this.kZy); this.kZy = void 0), t && this.w_M?.SetLockedRotation(!1);
        this.w_M = void 0
    }
    YHy()
    {
        var t = this.SpecialSkill;
        i = t.PushBoxEntityId;
        s = t.PushBoxSplineEntityId;
        if (!i || !s) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，PushBoxData未设置");
        this.Stop("PushBoxData未设置", !1);
        this.x_M = t.PushBoxRequestVersion;
        var h = t.GetOwnerEntity();
        if (this.qHy = h.GetComponent(3); this.OHy = h.GetComponent(196), !this.qHy || !this.OHy) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，狐狸组件缺失");
        this.Stop("狐狸组件缺失", !1);
        var e = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(i))?.Entity;
        if (!e?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，箱子实体不存在", ["entityId", i]);
        this.Stop("箱子实体不存在", !1);
        if (this.GHy = e.GetComponent(1), !this.GHy) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，箱子BaseActorComponent缺失");
        this.Stop("箱子BaseActorComponent缺失", !1);
        e = h.GetComponent(0)?.GetPbDataId() ?? 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 加载样条", ["splineEntityId", s], ["pbDataId", e]);
        h = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(s, e);
        if (!h) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，样条加载失败", ["splineId", s]);
        this.Stop("样条加载失败", !1);
        this.kHy = t.PushBoxCollisionRadius + this.qHy.ScaledRadius, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] TryStart", ["entityId", i], ["splineEntityId", s], ["radius";
this.kHy]);
        this.md = new SplineCurve_1.SplineCurve;
        this.md.Init(h.SplineCurves.Position, h.SplineCurves.ReparamTable.Points, h.SplineCurves.Rotation, h.SplineCurves.Scale);
        var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(s);
        r = (t?.Transform && this.md.SetSplineTransform(t.Transform, !1), ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(s, e); this.fgn = this.md.GetSplineLength(); this.md.GetSplinePointsNum());
        for (let t = 0; t < r; t++) this.md.GetLocationAtSplinePoint(t, 1; this.$Hy), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] SplinePoint", ["index", t], ["pos", `${Math.round(this.$Hy.X)},${Math.round(this.$Hy.Y)},` + Math.round(this.$Hy.Z)]);
        i = this.GHy.ActorLocationProxy;
        h = this.md.FindInputKeyClosestToWorldLocation(i);
        if (this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(h); this.W_M(!0)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 忽略已在终点的重复请求", ["dist", Math.round(this.nRi)], ["length", Math.round(this.fgn)]);
        this.Stop("箱子已在终点", !1);
        this.FHy = !0;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        t = this.qHy.Actor.D_K2_GetActorLocation();
        s = this.GHy.ActorLocationProxy;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] Start Approach", ["dist", Math.round(this.nRi)], ["length", Math.round(this.fgn)], ["foxPos", `${Math.round(t.X)},${Math.round(t.Y)},` + Math.round(t.Z)], ["boxPos", `${Math.round(s.X)},${Math.round(s.Y)},` + Math.round(s.Z)]);
        this.zHy()
    }
    XHy()
    {
        if (!(this.qHy && this.OHy && this.md && this.GHy)) return this.Stop("组件引用丢失", !1);
        this.md.GetLocationAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.$Hy);
        this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.WHy);
        var t = this.$Hy.X - this.WHy.X * this.kHy;
        i = this.$Hy.Y - this.WHy.Y * this.kHy;
        s = this.qHy.ActorLocationProxy;
        t = t - s.X;
        i = i - s.Y;
        return Math.sqrt(t * t + i * i) > APPROACH_SNAP_DIST || this.K_M(1) ? this.zHy() : this.Stop("注册移动完成回调失败", !1)
    }
    ZHy()
    {
        var t;
        this.qHy && this.OHy && this.GHy && (this.JrS("FoxPushBox.Snap"); t = this.GHy.ActorRotationProxy; this.HHy = t.Yaw; this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.WHy); this.jHy = Math.atan2(this.WHy.Y; this.WHy.X) * (180 / Math.PI); this.FHy = !1; this.dce = !0; this.VHy = 0; this.qHy.Actor.SetAnimRootMotionTranslationScale(0); this.qHy.Actor.IgnoreActorWhenMoving(this.GHy.Owner, !0, !0); this.GZy(); this.OHy.SetLockedRotation(!0); this.OHy.SetHiddenMovementMode(!0); this.ejy(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 43, "[FoxPushBox] EnterPushState")
    }
    K_M(t)
    {
        if (this.D_M !== t)
        {
            if (0 !== this.D_M || !this.Q_M()) return !1;
            this.D_M = t;
            this.A_M = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] DeferEnterState", ["transition", t])
        }
        return !0
    }
    Q_M()
    {
        var t = this.qHy?.Actor;
        return !!t?.IsValid() && (this.B_M !== t && (this.$_M(), t.OnCharacterMovementUpdated.Add(this.q_M); this.B_M = t), !0)
    }
    $_M()
    {
        this.B_M?.IsValid() && this.B_M.OnCharacterMovementUpdated.Remove(this.q_M);
        this.B_M = void 0
    }
    F_M()
    {
        this.D_M = 0;
        this.A_M = 0
    }
    N_M()
    {
        var t = this.qHy?.Actor;
        i = this.GHy?.Owner;
        this.FHy && this.x_M && this.x_M === this.SpecialSkill.PushBoxRequestVersion ? t?.IsValid() && t.RootComponent?.IsValid() && this.OHy?.CharacterMovement?.IsValid() && i?.IsValid() && this.md ? this.W_M(!0) ? this.Stop("箱子已在终点", !1) : this.ZHy() : this.Stop("延迟进入时组件已失效", !1) : this.Stop("延迟进入请求已失效", !1)
    }
    V_M()
    {
        var t;
        this.k_M !== this.SpecialSkill.ReversePushRequestVersion ? this.H_M() : (t = this.qHy?.Actor)?.IsValid() && t.RootComponent?.IsValid() && this.OHy?.CharacterMovement?.IsValid() && this.md && this.KrS?.IsValid() ? this.toS() : this.ioS("延迟进入时组件已失效", !1)
    }
    W_M(t)
    {
        return !this.md || !this.GHy || this.fgn <= END_DISTANCE_TOLERANCE || (t && (t = this.md.FindInputKeyClosestToWorldLocation(this.GHy.ActorLocationProxy); this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(t)); this.nRi >= this.fgn - END_DISTANCE_TOLERANCE)
    }
    r6()
    {
        if (!(this.qHy && this.OHy && this.md && this.GHy)) return this.Stop("组件引用丢失", !1);
        var t = this.GHy.ActorLocationProxy;
        if (0 === t.X && 0 === t.Y && 0 === t.Z) return this.Stop("箱子实体已失效", !1);
        if (this.nRi >= this.fgn - 1) return this.ejy();
        this.Stop("到达终点", !0);
        var t = Time_1.Time.DeltaTimeSeconds;
        i = (this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.WHy); this.fgn - this.nRi <= this.kHy);
        if (!i && this.tjy(t)) return this.Stop("输入长期偏移", !1);
        i && (this.NHy = !0);
        i = this.NHy ? this.ijy(t) : 0;
        if (i <= MathUtils_1.MathUtils.SmallNumber) this.YTS(!0);
        else
        {
            if (this.YTS(); this.nRi += i; this.nRi >= this.fgn) return this.nRi = this.fgn;
            this.ejy();
            this.Stop("到达终点", !0);
            this.ejy()
        }
        return this.zHy()
    }
    tjy(t)
    {
        var i = this.qHy.InputDirectProxy;
        return i.IsNearlyZero() ? (this.VHy = 0; this.NHy = !1) : (i = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(this.WHy, i, Vector_1.Vector.UpVectorProxy), Math.abs(i) > ANGLE_THRESHOLD ? (this.NHy = !1; this.VHy += 1e3 * t; this.VHy >= DEVIATE_EXIT_TIME) : (this.NHy = !0; this.VHy = 0, !1))
    }
    ijy(t)
    {
        return PUSH_SPEED * t
    }
    YTS(t = !1)
    {
        t ? void 0 !== this.XTS && (AudioSystem_1.AudioSystem.ExecuteAction(this.XTS, 0); this.XTS = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[FoxPushBox] 停止推箱移动音效") : this.GHy && void 0 === this.XTS && (this.XTS = AudioSystem_1.AudioSystem.PostEvent(PUSH_BOX_MOVE_AUDIO_EVENT; this.GHy.Owner,
        {
            StopWhenOwnerDestroyed: !0
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[FoxPushBox] 播放推箱移动音效")
    }
    ejy()
    {
        var t, i, s;
        this.md && this.qHy && this.OHy && this.GHy && (this.md.GetLocationAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.$Hy); this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.WHy); t = this.GHy.ActorLocationProxy; this.s_e.Set(this.$Hy.X; this.$Hy.Y, t.Z); this.GHy.SetActorLocation(this.s_e.ToUeVector(), "FoxPushBox"); this.WHy.IsNearlyZero() && this.WHy.DeepCopy(this.qHy.ActorForwardProxy); t = Math.atan2(this.WHy.Y; this.WHy.X) * (180 / Math.PI) - this.jHy; t = this.HHy + t; this.Gue.Set(0, t, 0); this.GHy.SetActorRotation(this.Gue.ToUeRotator(), "FoxPushBox", !1); t = this.$Hy.X - this.WHy.X * this.kHy; i = this.$Hy.Y - this.WHy.Y * this.kHy; s = this.qHy.ActorLocationProxy; this.s_e.Set(t - s.X, i - s.Y, 0); this.qHy.AddActorWorldOffset(this.s_e.ToUeVector(), "FoxPushBox", !1); this.rjy(this.WHy))
    }
    rjy(t)
    {
        var i, s;
        this.qHy && this.OHy && (i = this.OHy.GravityDirect; s = t.X * i.X + t.Y * i.Y + t.Z * i.Z; this.mZv.Set(t.X - s * i.X, t.Y - s * i.Y, t.Z - s * i.Z); this.mZv.Normalize(); t = this.OHy.GravityUp, MathUtils_1.MathUtils.LookRotationUpFirst(this.mZv, t; this.az); this.az.Rotator(this.Gue); this.qHy.SetActorRotation(this.Gue.ToUeRotator(), "FoxPushBox", !1))
    }
    JrS(t)
    {
        var i, s, h, e;
        this.qHy && this.md && (i = this.qHy.Entity.GetComponent(195)) && (e = MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1); this.md.GetLocationAtDistanceAlongSpline(e, 1; this.$Hy); this.md.GetDirectionAtDistanceAlongSpline(e, 1; this.WHy); e = this.$Hy.X - this.WHy.X * this.kHy; s = this.$Hy.Y - this.WHy.Y * this.kHy; h = this.qHy.ActorLocationProxy.Z; this.s_e.Set(e, s, h); e = Math.atan2(this.WHy.Y; this.WHy.X) * (180 / Math.PI); this.Gue.Set(0, e, 0); i.SetLocationAndRotatorWithModelBuffer(this.s_e.ToUeVector(); this.Gue.ToUeRotator(), MODEL_BUFFER_TIME, t))
    }
    ZrS(t)
    {
        var i;
        this.KrS && (i = this.KrS.K2_GetActorLocation(); t.Set(i.X + this.QrS.X, i.Y + this.QrS.Y, i.Z + this.QrS.Z))
    }
    zrS()
    {
        var t = this.SpecialSkill;
        i = (this.k_M = t.ReversePushRequestVersion, t.ReversePushSplineEntityId);
        s = t.ReversePushSeqEntityId;
        h = t.ReversePushSliderTag;
        if (!i || !s || !h) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，ReversePushData未设置");
        this.ioS("ReversePushData未设置", !1);
        var e = t.GetOwnerEntity();
        if (this.qHy = e.GetComponent(3); this.OHy = e.GetComponent(196), !this.qHy || !this.OHy) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，狐狸组件缺失");
        this.ioS("狐狸组件缺失", !1);
        var r = this.eoS(s, h);
        if (r) return this.ioS(r, !1);
        r = e.GetComponent(0)?.GetPbDataId() ?? 0;
        e = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(i, r);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，样条加载失败", ["splineId", i]);
        this.ioS("样条加载失败", !1);
        this.kHy = t.ReversePushRadius + this.qHy.ScaledRadius;
        this.md = new SplineCurve_1.SplineCurve;
        this.md.Init(e.SplineCurves.Position, e.SplineCurves.ReparamTable.Points, e.SplineCurves.Rotation, e.SplineCurves.Scale);
        t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i), t?.Transform && this.md.SetSplineTransform(t.Transform, !1), ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(i, r);
        this.fgn = this.md.GetSplineLength();
        this.ZrS(this.XrS);
        this.$Hy.DeepCopy(this.XrS);
        e = this.md.FindInputKeyClosestToWorldLocation(this.$Hy);
        return this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(e);
        this.K_M(2) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] TryStart", ["splineEntityId", i], ["seqEntityId", s], ["sliderTag", h], ["radius";
this.kHy], ["dist", Math.round(this.nRi)], ["length", Math.round(this.fgn)]); this.zHy()) : this.ioS("注册移动完成回调失败", !1)
    }
    eoS(t, i)
    {
        var s = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t))?.Entity;
        if (!s?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，Seq实体不存在", ["seqEntityId", t]), "Seq实体不存在";
        t = s.GetComponent(181)?.GetPlayingSequenceActor();
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，SequenceActor不存在"), "SequenceActor不存在";
        t = t.GetBindingByTag(new UE.FName(i), !0);
        if (!t || t.Num() <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，SliderActor不存在", ["sliderTag", i]), "SliderActor不存在";
        t = t.Get(0);
        if (!t || "function" != typeof t.IsValid || !t.IsValid() || "function" != typeof t.K2_GetActorLocation) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，Slider绑定对象不是有效Actor", ["sliderTag", i]), "Slider绑定对象不是有效Actor";
        this.KrS = t;
        i = s.GetComponent(1);
        s = t.K2_GetActorLocation();
        this.QrS.Reset(), i && (t = i.ActorLocationProxy; this.QrS.Set(t.X - s.X, t.Y - s.Y, t.Z - s.Z))
    }
    H_M()
    {
        return this.F_M(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] RestartPostCheck", ["requestVersion";
this.SpecialSkill.ReversePushRequestVersion]);
        this.md = void 0;
        this.KrS = void 0;
        this.QrS.Reset();
        this.XrS.Reset();
        this.qHy = void 0;
        this.OHy = void 0;
        this.fgn = 0;
        this.nRi = 0;
        this.kHy = 0;
        this.dce = !1;
        this.FHy = !1;
        this.WrS = !1;
        this.R_M = !1;
        this.NHy = !1;
        this.L_M = 0;
        this.P_M = 0;
        this.b_M = !1;
        this.zrS()
    }
    toS()
    {
        this.qHy && this.OHy && (this.WrS = !0; this.R_M = !1; this.dce = !0; this.FHy = !1; this.NHy = !0; this.qHy.Actor.SetAnimRootMotionTranslationScale(0); this.qHy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.KrS?.IsValid() && this.qHy.Actor.IgnoreActorWhenMoving(this.KrS, !0, !0); this.GZy(); this.OHy.SetLockedRotation(!0); this.OHy.SetHiddenMovementMode(!0); this.JrS("FoxReversePush.Snap"); this.SpecialSkill.OnPushBoxInteractionStateChanged())
    }
    YrS()
    {
        if (!(this.qHy && this.OHy && this.md && this.KrS)) return this.ioS("组件引用丢失", !1);
        if (!this.KrS.IsValid()) return this.ioS("滑块Actor已失效", !1);
        this.ZrS(this.s_e);
        this.s_e.Subtraction(this.XrS; this.G_M), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.qHy; this.G_M);
        var t = Time_1.Time.DeltaTimeSeconds;
        t = (this.NHy = 0 < t && this.G_M.SizeSquared() > SLIDER_MOVE_SPEED_THRESHOLD_SQUARED * t * t; this.XrS.DeepCopy(this.s_e); this.$Hy.DeepCopy(this.s_e); this.md.FindInputKeyClosestToWorldLocation(this.$Hy));
        return this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(t);
        this.nRi >= this.fgn - this.kHy ? (this.roS(); this.X_M()) : (this.roS(); this.zHy())
    }
    roS()
    {
        var t, i, s;
        this.md && this.qHy && this.OHy && (this.md.GetLocationAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.$Hy); this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.WHy); this.WHy.IsNearlyZero() && this.WHy.DeepCopy(this.qHy.ActorForwardProxy); t = this.$Hy.X - this.WHy.X * this.kHy; i = this.$Hy.Y - this.WHy.Y * this.kHy; s = this.qHy.ActorLocationProxy; this.s_e.Set(t - s.X, i - s.Y, 0); this.qHy.AddActorWorldOffset(this.s_e.ToUeVector(), "FoxReversePush", !1); this.rjy(this.WHy))
    }
    X_M()
    {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] EnterPostCheck");
        this.qHy && (this.qHy.Actor.SetAnimRootMotionTranslationScale(1); this.qHy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.qHy.SetInputFacing(this.qHy.ActorForwardProxy, !0); this.KrS?.IsValid()) && this.qHy.Actor.IgnoreActorWhenMoving(this.KrS, !1, !0);
        this.OHy && (this.OHy.SetHiddenMovementMode(!1); this.OHy.SetLockedRotation(!1));
        this.ZrS(this.XrS);
        this.dce = !1;
        this.WrS = !1;
        this.NHy = !1;
        this.R_M = !0;
        this.L_M = 0;
        this.P_M = 0;
        this.b_M = !1;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        this.zHy()
    }
    j_M()
    {
        if (!(this.qHy && this.OHy && this.KrS && this.KrS.IsValid())) return this.ioS("后检测引用失效", !1);
        var t = Time_1.Time.DeltaTimeSeconds;
        if (!(t <= 0))
        {
            if (this.P_M += t; this.P_M >= REVERSE_POST_CHECK_MAX_TIME) return this.ioS("后检测达到最大时长", !1);
            if (this.ZrS(this.s_e); this.s_e.Subtraction(this.XrS; this.G_M), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.qHy; this.G_M); this.G_M.SizeSquared() > SLIDER_MOVE_SPEED_THRESHOLD_SQUARED * t * t) this.b_M = !0;
            this.L_M = 0;
            this.Y_M(t);
            else if (this.b_M && (this.L_M += t; this.L_M >= REVERSE_POST_CHECK_STILL_TIME)) return this.ioS("滑块回程后长时间静止", !0);
            this.XrS.DeepCopy(this.s_e)
        }
        return this.zHy()
    }
    Y_M(i)
    {
        var s = this.qHy;
        h = this.OHy;
        e = this.KrS;
        if (s && h && e && e.IsValid())
        {
            var t = this.G_M.SizeSquared();
            if (!(t <= MathUtils_1.MathUtils.SmallNumber))
            {
                var r = s.Actor.D_K2_GetActorLocation();
                r = (this.O_M.Set(r.X - this.XrS.X, r.Y - this.XrS.Y, r.Z - this.XrS.Z), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(s; this.O_M), Math.sqrt(t));
                o = this.O_M.Size();
                _ = Vector_1.Vector.DotProduct(this.G_M; this.O_M);
                if (!(o > MathUtils_1.MathUtils.SmallNumber && _ / (r * o) < REVERSE_POST_CHECK_DIRECTION_DOT))
                {
                    r = MathUtils_1.MathUtils.Clamp(_ / t, 0, 1);
                    o = (this.G_M.Multiply(r; this.mZv); this.O_M.SubtractionEqual(this.mZv); this.O_M.Size());
                    if (!(o >= this.kHy))
                    {
                        let t = o;
                        t <= MathUtils_1.MathUtils.SmallNumber && (Vector_1.Vector.CrossProduct(GravityUtils_1.GravityUtils.GetGravityUpForActor(s); this.G_M; this.O_M), (t = this.O_M.Size()) <= MathUtils_1.MathUtils.SmallNumber) || (_ = Math.min(this.kHy - o, REVERSE_POST_CHECK_MAX_PUSH_DISTANCE); this.O_M.MultiplyEqual(_ / t), s.Actor.IgnoreActorWhenMoving(e, !0, !0), h.MoveCharacter(this.O_M, i, "FoxReversePush.PostCheck"), e.IsValid() && s.Actor.IgnoreActorWhenMoving(e, !1, !0))
                    }
                }
            }
        }
    }
    ioS(t, i)
    {
        return this.F_M(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] Stop", ["原因", t], ["正常结束", i]);
        this.WrS && (this.qHy && (this.qHy.Actor.SetAnimRootMotionTranslationScale(1); this.qHy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.qHy.SetInputFacing(this.qHy.ActorForwardProxy, !0)); this.OHy && (this.OHy.SetHiddenMovementMode(!1); this.OHy.SetLockedRotation(!1)); this.qHy) && this.KrS?.IsValid() && this.qHy.Actor.IgnoreActorWhenMoving(this.KrS, !1, !0);
        this.SpecialSkill.ClearReversePushData();
        this.md = void 0;
        this.KrS = void 0;
        this.QrS.Reset();
        this.XrS.Reset();
        this.qHy = void 0;
        this.OHy = void 0;
        this.dce = !1;
        this.WrS = !1;
        this.R_M = !1;
        this.NHy = !1;
        this.L_M = 0;
        this.P_M = 0;
        this.b_M = !1;
        this.k_M = 0;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        this.JHy(t)
    }
    zHy()
    {
        return this.KHy || (this.KHy = this.CreateSuccessResult());
        this.KHy.Values.BoolValues.Add(RESULT_PUSHING_FORWARD; this.NHy);
        this.KHy.Values.BoolValues.Add(RESULT_PUSHING_BOX_STATE; this.dce);
        this.KHy.Values.FloatValues.Add(RESULT_PROGRESS, 0 < this.fgn ? this.nRi / this.fgn : 0);
        this.KHy
    }
    JHy(t)
    {
        return this.QHy || (this.QHy = this.CreateSuccessResult());
        this.QHy.Values.BoolValues.Add(RESULT_PUSHING_FORWARD, !1);
        this.QHy.Values.BoolValues.Add(RESULT_PUSHING_BOX_STATE, !1);
        this.QHy.Values.FloatValues.Add(RESULT_PROGRESS, 0 < this.fgn ? this.nRi / this.fgn : 0);
        this.QHy
    }
}(exports.CodeFunctionAnimalFoxPushBox = CodeFunctionAnimalFoxPushBox).FunctionName = "AnimalFox.PushBox";
//# sourceMappingURL=CodeFunctionAnimalFoxPushBox.js.map
