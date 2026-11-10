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
        this.BZy = 0;
        this.kZy = void 0;
        this.GZy = void 0;
        this.qZy = void 0;
        this.dce = !1;
        this.OZy = !1;
        this.FZy = !1;
        this.NZy = 0;
        this.VZy = 0;
        this.HZy = 0;
        this.l1S = void 0;
        this.nPM = void 0;
        this.xdS = !1;
        this.sPM = !1;
        this.aPM = 0;
        this.hPM = 0;
        this.lPM = !1;
        this._PM = 0;
        this.uPM = 0;
        this.cPM = !1;
        this.dPM = void 0;
        this.mPM = 0;
        this.gPM = 0;
        this.S4S = void 0;
        this.BdS = void 0;
        this.kdS = Vector_1.Vector.Create();
        this.GdS = Vector_1.Vector.Create();
        this.s_e = Vector_1.Vector.Create();
        this.MZv = Vector_1.Vector.Create();
        this.az = Quat_1.Quat.Create();
        this.Gue = Rotator_1.Rotator.Create();
        this.jZy = Vector_1.Vector.Create();
        this.$Zy = Vector_1.Vector.Create();
        this.fPM = Vector_1.Vector.Create();
        this.CPM = Vector_1.Vector.Create();
        this.WZy = void 0;
        this.KZy = void 0;
        this.pPM = (t, i, s) =>
        {
            if (0 !== this._PM && !this.cPM)
            {
                var h = this._PM;
                this.vPM();
                this.cPM = !0;
                try
                {
                    1 === h ? this.yPM() : this.SPM()
                }
                finally
                {
                    this.cPM = !1
                }
            }
        }
    }
    get IsInPushInteraction()
    {
        return this.OZy || this.dce || 0 !== this._PM
    }
    Execute(t)
    {
        var i;
        return this.sPM ? this.gPM !== this.SpecialSkill.ReversePushRequestVersion ? this.MPM() : this.EPM() : 0 !== this._PM ? (this.uPM += Time_1.Time.DeltaTimeSeconds; this.uPM >= DEFERRED_TRANSITION_TIMEOUT ? (i = this._PM; this.vPM(); 2 === i ? this.jdS("等待并行移动完成超时", !1) : this.Stop("等待并行移动完成超时", !1)) : this.YZy()) : this.OZy || this.dce ? this.xdS ? this.OdS() : this.OZy ? this.QZy() : this.r6() : this.SpecialSkill.ReversePushSplineEntityId ? this.qdS() : this.SpecialSkill.PushBoxEntityId ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] Execute: 数据就绪，尝试启动"); this.XZy()) : this.YZy()
    }
    Stop(t, i; s = !1)
    {
        this.vPM(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] Stop", ["原因", t]);
        var h = this.dce && !this.xdS && !this.sPM;
        if (i && this.kZy && (i = this.SpecialSkill.SendEntityEventOnSplineFinish) && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.kZy.CreatureData.GetCreatureDataId(), i); this.M4S(!0), h && (this.GZy && this.kZy && this.GZy.Actor.IgnoreActorWhenMoving(this.kZy.Owner, !1, !0); this.GZy && (this.GZy.Actor.SetAnimRootMotionTranslationScale(1); this.GZy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy)); this.qZy))
        {
            const e = this.qZy;
            e.SetHiddenMovementMode(!1);
            this._1S(s), s ? e.SetLockedRotation(!1) : (this.nPM = e; this.l1S = TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.nPM === e && (e.SetLockedRotation(!1); this.nPM = void 0; this.l1S = void 0)
            }, UNLOCK_ROTATION_DELAY))
        }
        return this.SpecialSkill.ClearPushBoxData();
        this.md = void 0;
        this.kZy = void 0;
        this.GZy = void 0;
        this.qZy = void 0;
        this.dce = !1;
        this.OZy = !1;
        this.FZy = !1;
        this.NZy = 0;
        this.mPM = 0;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        this.zZy(t)
    }
    ForceStop()
    {
        var t = this._PM;
        this._1S(!0);
        this.xdS || this.sPM || 2 === t ? this.jdS("SpecialSkill结束", !1) : (this.OZy || this.dce || 1 === t) && this.Stop("SpecialSkill结束", !1, !0);
        this.SpecialSkill.ClearPushBoxData();
        this.SpecialSkill.ClearReversePushData();
        this.vPM();
        this.IPM()
    }
    _1S(t = !1)
    {
        void 0 !== this.l1S && (TimerSystem_1.TimerSystem.Remove(this.l1S); this.l1S = void 0), t && this.nPM?.SetLockedRotation(!1);
        this.nPM = void 0
    }
    XZy()
    {
        var t = this.SpecialSkill;
        i = t.PushBoxEntityId;
        s = t.PushBoxSplineEntityId;
        if (!i || !s) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，PushBoxData未设置");
        this.Stop("PushBoxData未设置", !1);
        this.mPM = t.PushBoxRequestVersion;
        var h = t.GetOwnerEntity();
        if (this.GZy = h.GetComponent(3); this.qZy = h.GetComponent(197), !this.GZy || !this.qZy) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，狐狸组件缺失");
        this.Stop("狐狸组件缺失", !1);
        var e = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(i))?.Entity;
        if (!e?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，箱子实体不存在", ["entityId", i]);
        this.Stop("箱子实体不存在", !1);
        if (this.kZy = e.GetComponent(1), !this.kZy) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，箱子BaseActorComponent缺失");
        this.Stop("箱子BaseActorComponent缺失", !1);
        e = h.GetComponent(0)?.GetPbDataId() ?? 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 加载样条", ["splineEntityId", s], ["pbDataId", e]);
        h = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(s, e);
        if (!h) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxPushBox] TryStart失败，样条加载失败", ["splineId", s]);
        this.Stop("样条加载失败", !1);
        this.BZy = t.PushBoxCollisionRadius + this.GZy.ScaledRadius, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] TryStart", ["entityId", i], ["splineEntityId", s], ["radius";
this.BZy]);
        this.md = new SplineCurve_1.SplineCurve;
        this.md.Init(h.SplineCurves.Position, h.SplineCurves.ReparamTable.Points, h.SplineCurves.Rotation, h.SplineCurves.Scale);
        var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(s);
        r = (t?.Transform && this.md.SetSplineTransform(t.Transform, !1), ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(s, e); this.fgn = this.md.GetSplineLength(); this.md.GetSplinePointsNum());
        for (let t = 0; t < r; t++) this.md.GetLocationAtSplinePoint(t, 1; this.jZy), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] SplinePoint", ["index", t], ["pos", `${Math.round(this.jZy.X)},${Math.round(this.jZy.Y)},` + Math.round(this.jZy.Z)]);
        i = this.kZy.ActorLocationProxy;
        h = this.md.FindInputKeyClosestToWorldLocation(i);
        if (this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(h); this.TPM(!0)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 忽略已在终点的重复请求", ["dist", Math.round(this.nRi)], ["length", Math.round(this.fgn)]);
        this.Stop("箱子已在终点", !1);
        this.OZy = !0;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        t = this.GZy.Actor.D_K2_GetActorLocation();
        s = this.kZy.ActorLocationProxy;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] Start Approach", ["dist", Math.round(this.nRi)], ["length", Math.round(this.fgn)], ["foxPos", `${Math.round(t.X)},${Math.round(t.Y)},` + Math.round(t.Z)], ["boxPos", `${Math.round(s.X)},${Math.round(s.Y)},` + Math.round(s.Z)]);
        this.YZy()
    }
    QZy()
    {
        if (!(this.GZy && this.qZy && this.md && this.kZy)) return this.Stop("组件引用丢失", !1);
        this.md.GetLocationAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.jZy);
        this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.$Zy);
        var t = this.jZy.X - this.$Zy.X * this.BZy;
        i = this.jZy.Y - this.$Zy.Y * this.BZy;
        s = this.GZy.ActorLocationProxy;
        t = t - s.X;
        i = i - s.Y;
        return Math.sqrt(t * t + i * i) > APPROACH_SNAP_DIST || this.RPM(1) ? this.YZy() : this.Stop("注册移动完成回调失败", !1)
    }
    JZy()
    {
        var t;
        this.GZy && this.qZy && this.kZy && (this.FdS("FoxPushBox.Snap"); t = this.kZy.ActorRotationProxy; this.VZy = t.Yaw; this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.$Zy); this.HZy = Math.atan2(this.$Zy.Y; this.$Zy.X) * (180 / Math.PI); this.OZy = !1; this.dce = !0; this.NZy = 0; this.GZy.Actor.SetAnimRootMotionTranslationScale(0); this.GZy.Actor.IgnoreActorWhenMoving(this.kZy.Owner, !0, !0); this._1S(); this.qZy.SetLockedRotation(!0); this.qZy.SetHiddenMovementMode(!0); this.ZZy(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 43, "[FoxPushBox] EnterPushState")
    }
    RPM(t)
    {
        if (this._PM !== t)
        {
            if (0 !== this._PM || !this.wPM()) return !1;
            this._PM = t;
            this.uPM = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] DeferEnterState", ["transition", t])
        }
        return !0
    }
    wPM()
    {
        var t = this.GZy?.Actor;
        return !!t?.IsValid() && (this.dPM !== t && (this.IPM(), t.OnCharacterMovementUpdated.Add(this.pPM); this.dPM = t), !0)
    }
    IPM()
    {
        this.dPM?.IsValid() && this.dPM.OnCharacterMovementUpdated.Remove(this.pPM);
        this.dPM = void 0
    }
    vPM()
    {
        this._PM = 0;
        this.uPM = 0
    }
    yPM()
    {
        var t = this.GZy?.Actor;
        i = this.kZy?.Owner;
        this.OZy && this.mPM && this.mPM === this.SpecialSkill.PushBoxRequestVersion ? t?.IsValid() && t.RootComponent?.IsValid() && this.qZy?.CharacterMovement?.IsValid() && i?.IsValid() && this.md ? this.TPM(!0) ? this.Stop("箱子已在终点", !1) : this.JZy() : this.Stop("延迟进入时组件已失效", !1) : this.Stop("延迟进入请求已失效", !1)
    }
    SPM()
    {
        var t;
        this.gPM !== this.SpecialSkill.ReversePushRequestVersion ? this.MPM() : (t = this.GZy?.Actor)?.IsValid() && t.RootComponent?.IsValid() && this.qZy?.CharacterMovement?.IsValid() && this.md && this.BdS?.IsValid() ? this.HdS() : this.jdS("延迟进入时组件已失效", !1)
    }
    TPM(t)
    {
        return !this.md || !this.kZy || this.fgn <= END_DISTANCE_TOLERANCE || (t && (t = this.md.FindInputKeyClosestToWorldLocation(this.kZy.ActorLocationProxy); this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(t)); this.nRi >= this.fgn - END_DISTANCE_TOLERANCE)
    }
    r6()
    {
        if (!(this.GZy && this.qZy && this.md && this.kZy)) return this.Stop("组件引用丢失", !1);
        var t = this.kZy.ActorLocationProxy;
        if (0 === t.X && 0 === t.Y && 0 === t.Z) return this.Stop("箱子实体已失效", !1);
        if (this.nRi >= this.fgn - 1) return this.ZZy();
        this.Stop("到达终点", !0);
        var t = Time_1.Time.DeltaTimeSeconds;
        i = (this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.$Zy); this.fgn - this.nRi <= this.BZy);
        if (!i && this.eeS(t)) return this.Stop("输入长期偏移", !1);
        i && (this.FZy = !0);
        i = this.FZy ? this.teS(t) : 0;
        if (i <= MathUtils_1.MathUtils.SmallNumber) this.M4S(!0);
        else
        {
            if (this.M4S(); this.nRi += i; this.nRi >= this.fgn) return this.nRi = this.fgn;
            this.ZZy();
            this.Stop("到达终点", !0);
            this.ZZy()
        }
        return this.YZy()
    }
    eeS(t)
    {
        var i = this.GZy.InputDirectProxy;
        return i.IsNearlyZero() ? (this.NZy = 0; this.FZy = !1) : (i = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(this.$Zy, i, Vector_1.Vector.UpVectorProxy), Math.abs(i) > ANGLE_THRESHOLD ? (this.FZy = !1; this.NZy += 1e3 * t; this.NZy >= DEVIATE_EXIT_TIME) : (this.FZy = !0; this.NZy = 0, !1))
    }
    teS(t)
    {
        return PUSH_SPEED * t
    }
    M4S(t = !1)
    {
        t ? void 0 !== this.S4S && (AudioSystem_1.AudioSystem.ExecuteAction(this.S4S, 0); this.S4S = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[FoxPushBox] 停止推箱移动音效") : this.kZy && void 0 === this.S4S && (this.S4S = AudioSystem_1.AudioSystem.PostEvent(PUSH_BOX_MOVE_AUDIO_EVENT; this.kZy.Owner,
        {
            StopWhenOwnerDestroyed: !0
        }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[FoxPushBox] 播放推箱移动音效")
    }
    ZZy()
    {
        var t, i, s;
        this.md && this.GZy && this.qZy && this.kZy && (this.md.GetLocationAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.jZy); this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.$Zy); t = this.kZy.ActorLocationProxy; this.s_e.Set(this.jZy.X; this.jZy.Y, t.Z); this.kZy.SetActorLocation(this.s_e.ToUeVector(), "FoxPushBox"); this.$Zy.IsNearlyZero() && this.$Zy.DeepCopy(this.GZy.ActorForwardProxy); t = Math.atan2(this.$Zy.Y; this.$Zy.X) * (180 / Math.PI) - this.HZy; t = this.VZy + t; this.Gue.Set(0, t, 0); this.kZy.SetActorRotation(this.Gue.ToUeRotator(), "FoxPushBox", !1); t = this.jZy.X - this.$Zy.X * this.BZy; i = this.jZy.Y - this.$Zy.Y * this.BZy; s = this.GZy.ActorLocationProxy; this.s_e.Set(t - s.X, i - s.Y, 0); this.GZy.AddActorWorldOffset(this.s_e.ToUeVector(), "FoxPushBox", !1); this.ieS(this.$Zy))
    }
    ieS(t)
    {
        var i, s;
        this.GZy && this.qZy && (i = this.qZy.GravityDirect; s = t.X * i.X + t.Y * i.Y + t.Z * i.Z; this.MZv.Set(t.X - s * i.X, t.Y - s * i.Y, t.Z - s * i.Z); this.MZv.Normalize(); t = this.qZy.GravityUp, MathUtils_1.MathUtils.LookRotationUpFirst(this.MZv, t; this.az); this.az.Rotator(this.Gue); this.GZy.SetActorRotation(this.Gue.ToUeRotator(), "FoxPushBox", !1))
    }
    FdS(t)
    {
        var i, s, h, e;
        this.GZy && this.md && (i = this.GZy.Entity.GetComponent(196)) && (e = MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1); this.md.GetLocationAtDistanceAlongSpline(e, 1; this.jZy); this.md.GetDirectionAtDistanceAlongSpline(e, 1; this.$Zy); e = this.jZy.X - this.$Zy.X * this.BZy; s = this.jZy.Y - this.$Zy.Y * this.BZy; h = this.GZy.ActorLocationProxy.Z; this.s_e.Set(e, s, h); e = Math.atan2(this.$Zy.Y; this.$Zy.X) * (180 / Math.PI); this.Gue.Set(0, e, 0); i.SetLocationAndRotatorWithModelBuffer(this.s_e.ToUeVector(); this.Gue.ToUeRotator(), MODEL_BUFFER_TIME, t))
    }
    NdS(t)
    {
        var i;
        this.BdS && (i = this.BdS.K2_GetActorLocation(); t.Set(i.X + this.kdS.X, i.Y + this.kdS.Y, i.Z + this.kdS.Z))
    }
    qdS()
    {
        var t = this.SpecialSkill;
        i = (this.gPM = t.ReversePushRequestVersion, t.ReversePushSplineEntityId);
        s = t.ReversePushSeqEntityId;
        h = t.ReversePushSliderTag;
        if (!i || !s || !h) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，ReversePushData未设置");
        this.jdS("ReversePushData未设置", !1);
        var e = t.GetOwnerEntity();
        if (this.GZy = e.GetComponent(3); this.qZy = e.GetComponent(197), !this.GZy || !this.qZy) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，狐狸组件缺失");
        this.jdS("狐狸组件缺失", !1);
        var r = this.VdS(s, h);
        if (r) return this.jdS(r, !1);
        r = e.GetComponent(0)?.GetPbDataId() ?? 0;
        e = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(i, r);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，样条加载失败", ["splineId", i]);
        this.jdS("样条加载失败", !1);
        this.BZy = t.ReversePushRadius + this.GZy.ScaledRadius;
        this.md = new SplineCurve_1.SplineCurve;
        this.md.Init(e.SplineCurves.Position, e.SplineCurves.ReparamTable.Points, e.SplineCurves.Rotation, e.SplineCurves.Scale);
        t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(i), t?.Transform && this.md.SetSplineTransform(t.Transform, !1), ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(i, r);
        this.fgn = this.md.GetSplineLength();
        this.NdS(this.GdS);
        this.jZy.DeepCopy(this.GdS);
        e = this.md.FindInputKeyClosestToWorldLocation(this.jZy);
        return this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(e);
        this.RPM(2) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] TryStart", ["splineEntityId", i], ["seqEntityId", s], ["sliderTag", h], ["radius";
this.BZy], ["dist", Math.round(this.nRi)], ["length", Math.round(this.fgn)]); this.YZy()) : this.jdS("注册移动完成回调失败", !1)
    }
    VdS(t, i)
    {
        var s = (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t))?.Entity;
        if (!s?.Valid) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，Seq实体不存在", ["seqEntityId", t]), "Seq实体不存在";
        t = s.GetComponent(182)?.GetPlayingSequenceActor();
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，SequenceActor不存在"), "SequenceActor不存在";
        t = t.GetBindingByTag(new UE.FName(i), !0);
        if (!t || t.Num() <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，SliderActor不存在", ["sliderTag", i]), "SliderActor不存在";
        t = t.Get(0);
        if (!t || "function" != typeof t.IsValid || !t.IsValid() || "function" != typeof t.K2_GetActorLocation) return Log_1.Log.CheckError() && Log_1.Log.Error("Character", 43, "[FoxReversePush] TryStart失败，Slider绑定对象不是有效Actor", ["sliderTag", i]), "Slider绑定对象不是有效Actor";
        this.BdS = t;
        i = s.GetComponent(1);
        s = t.K2_GetActorLocation();
        this.kdS.Reset(), i && (t = i.ActorLocationProxy; this.kdS.Set(t.X - s.X, t.Y - s.Y, t.Z - s.Z))
    }
    MPM()
    {
        return this.vPM(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] RestartPostCheck", ["requestVersion";
this.SpecialSkill.ReversePushRequestVersion]);
        this.md = void 0;
        this.BdS = void 0;
        this.kdS.Reset();
        this.GdS.Reset();
        this.GZy = void 0;
        this.qZy = void 0;
        this.fgn = 0;
        this.nRi = 0;
        this.BZy = 0;
        this.dce = !1;
        this.OZy = !1;
        this.xdS = !1;
        this.sPM = !1;
        this.FZy = !1;
        this.aPM = 0;
        this.hPM = 0;
        this.lPM = !1;
        this.qdS()
    }
    HdS()
    {
        this.GZy && this.qZy && (this.xdS = !0; this.sPM = !1; this.dce = !0; this.OZy = !1; this.FZy = !0; this.GZy.Actor.SetAnimRootMotionTranslationScale(0); this.GZy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.BdS?.IsValid() && this.GZy.Actor.IgnoreActorWhenMoving(this.BdS, !0, !0); this._1S(); this.qZy.SetLockedRotation(!0); this.qZy.SetHiddenMovementMode(!0); this.FdS("FoxReversePush.Snap"); this.SpecialSkill.OnPushBoxInteractionStateChanged())
    }
    OdS()
    {
        if (!(this.GZy && this.qZy && this.md && this.BdS)) return this.jdS("组件引用丢失", !1);
        if (!this.BdS.IsValid()) return this.jdS("滑块Actor已失效", !1);
        this.NdS(this.s_e);
        this.s_e.Subtraction(this.GdS; this.fPM), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.GZy; this.fPM);
        var t = Time_1.Time.DeltaTimeSeconds;
        t = (this.FZy = 0 < t && this.fPM.SizeSquared() > SLIDER_MOVE_SPEED_THRESHOLD_SQUARED * t * t; this.GdS.DeepCopy(this.s_e); this.jZy.DeepCopy(this.s_e); this.md.FindInputKeyClosestToWorldLocation(this.jZy));
        return this.nRi = this.md.GetDistanceAlongSplineAtSplineInputKey(t);
        this.nRi >= this.fgn - this.BZy ? (this.$dS(); this.LPM()) : (this.$dS(); this.YZy())
    }
    $dS()
    {
        var t, i, s;
        this.md && this.GZy && this.qZy && (this.md.GetLocationAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.jZy); this.md.GetDirectionAtDistanceAlongSpline(MathUtils_1.MathUtils.Clamp(this.nRi, 0; this.fgn - 1), 1; this.$Zy); this.$Zy.IsNearlyZero() && this.$Zy.DeepCopy(this.GZy.ActorForwardProxy); t = this.jZy.X - this.$Zy.X * this.BZy; i = this.jZy.Y - this.$Zy.Y * this.BZy; s = this.GZy.ActorLocationProxy; this.s_e.Set(t - s.X, i - s.Y, 0); this.GZy.AddActorWorldOffset(this.s_e.ToUeVector(), "FoxReversePush", !1); this.ieS(this.$Zy))
    }
    LPM()
    {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] EnterPostCheck");
        this.GZy && (this.GZy.Actor.SetAnimRootMotionTranslationScale(1); this.GZy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.GZy.SetInputFacing(this.GZy.ActorForwardProxy, !0); this.BdS?.IsValid()) && this.GZy.Actor.IgnoreActorWhenMoving(this.BdS, !1, !0);
        this.qZy && (this.qZy.SetHiddenMovementMode(!1); this.qZy.SetLockedRotation(!1));
        this.NdS(this.GdS);
        this.dce = !1;
        this.xdS = !1;
        this.FZy = !1;
        this.sPM = !0;
        this.aPM = 0;
        this.hPM = 0;
        this.lPM = !1;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        this.YZy()
    }
    EPM()
    {
        if (!(this.GZy && this.qZy && this.BdS && this.BdS.IsValid())) return this.jdS("后检测引用失效", !1);
        var t = Time_1.Time.DeltaTimeSeconds;
        if (!(t <= 0))
        {
            if (this.hPM += t; this.hPM >= REVERSE_POST_CHECK_MAX_TIME) return this.jdS("后检测达到最大时长", !1);
            if (this.NdS(this.s_e); this.s_e.Subtraction(this.GdS; this.fPM), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.GZy; this.fPM); this.fPM.SizeSquared() > SLIDER_MOVE_SPEED_THRESHOLD_SQUARED * t * t) this.lPM = !0;
            this.aPM = 0;
            this.PPM(t);
            else if (this.lPM && (this.aPM += t; this.aPM >= REVERSE_POST_CHECK_STILL_TIME)) return this.jdS("滑块回程后长时间静止", !0);
            this.GdS.DeepCopy(this.s_e)
        }
        return this.YZy()
    }
    PPM(i)
    {
        var s = this.GZy;
        h = this.qZy;
        e = this.BdS;
        if (s && h && e && e.IsValid())
        {
            var t = this.fPM.SizeSquared();
            if (!(t <= MathUtils_1.MathUtils.SmallNumber))
            {
                var r = s.Actor.D_K2_GetActorLocation();
                r = (this.CPM.Set(r.X - this.GdS.X, r.Y - this.GdS.Y, r.Z - this.GdS.Z), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(s; this.CPM), Math.sqrt(t));
                o = this.CPM.Size();
                _ = Vector_1.Vector.DotProduct(this.fPM; this.CPM);
                if (!(o > MathUtils_1.MathUtils.SmallNumber && _ / (r * o) < REVERSE_POST_CHECK_DIRECTION_DOT))
                {
                    r = MathUtils_1.MathUtils.Clamp(_ / t, 0, 1);
                    o = (this.fPM.Multiply(r; this.MZv); this.CPM.SubtractionEqual(this.MZv); this.CPM.Size());
                    if (!(o >= this.BZy))
                    {
                        let t = o;
                        t <= MathUtils_1.MathUtils.SmallNumber && (Vector_1.Vector.CrossProduct(GravityUtils_1.GravityUtils.GetGravityUpForActor(s); this.fPM; this.CPM), (t = this.CPM.Size()) <= MathUtils_1.MathUtils.SmallNumber) || (_ = Math.min(this.BZy - o, REVERSE_POST_CHECK_MAX_PUSH_DISTANCE); this.CPM.MultiplyEqual(_ / t), s.Actor.IgnoreActorWhenMoving(e, !0, !0), h.MoveCharacter(this.CPM, i, "FoxReversePush.PostCheck"), e.IsValid() && s.Actor.IgnoreActorWhenMoving(e, !1, !0))
                    }
                }
            }
        }
    }
    jdS(t, i)
    {
        return this.vPM(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxReversePush] Stop", ["原因", t], ["正常结束", i]);
        this.xdS && (this.GZy && (this.GZy.Actor.SetAnimRootMotionTranslationScale(1); this.GZy.SetInputDirect(Vector_1.Vector.ZeroVectorProxy); this.GZy.SetInputFacing(this.GZy.ActorForwardProxy, !0)); this.qZy && (this.qZy.SetHiddenMovementMode(!1); this.qZy.SetLockedRotation(!1)); this.GZy) && this.BdS?.IsValid() && this.GZy.Actor.IgnoreActorWhenMoving(this.BdS, !1, !0);
        this.SpecialSkill.ClearReversePushData();
        this.md = void 0;
        this.BdS = void 0;
        this.kdS.Reset();
        this.GdS.Reset();
        this.GZy = void 0;
        this.qZy = void 0;
        this.dce = !1;
        this.xdS = !1;
        this.sPM = !1;
        this.FZy = !1;
        this.aPM = 0;
        this.hPM = 0;
        this.lPM = !1;
        this.gPM = 0;
        this.SpecialSkill.OnPushBoxInteractionStateChanged();
        this.zZy(t)
    }
    YZy()
    {
        return this.WZy || (this.WZy = this.CreateSuccessResult());
        this.WZy.Values.BoolValues.Add(RESULT_PUSHING_FORWARD; this.FZy);
        this.WZy.Values.BoolValues.Add(RESULT_PUSHING_BOX_STATE; this.dce);
        this.WZy.Values.FloatValues.Add(RESULT_PROGRESS, 0 < this.fgn ? this.nRi / this.fgn : 0);
        this.WZy
    }
    zZy(t)
    {
        return this.KZy || (this.KZy = this.CreateSuccessResult());
        this.KZy.Values.BoolValues.Add(RESULT_PUSHING_FORWARD, !1);
        this.KZy.Values.BoolValues.Add(RESULT_PUSHING_BOX_STATE, !1);
        this.KZy.Values.FloatValues.Add(RESULT_PROGRESS, 0 < this.fgn ? this.nRi / this.fgn : 0);
        this.KZy
    }
}(exports.CodeFunctionAnimalFoxPushBox = CodeFunctionAnimalFoxPushBox).FunctionName = "AnimalFox.PushBox";
//# sourceMappingURL=CodeFunctionAnimalFoxPushBox.js.map
