"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialSkillAnimalFox = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../../../Core/Utils/TraceElementCommon");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
GravityUtils_1 = require("../../../../../../Utils/GravityUtils");
CodeAnimNotifyFoxJumpCurve_1 = require("./CodeAnimNotify/AnimalFox/CodeAnimNotifyFoxJumpCurve");
CodeAnimNotifyFoxJumpHeight_1 = require("./CodeAnimNotify/AnimalFox/CodeAnimNotifyFoxJumpHeight");
CodeAnimNotifyFoxJumpHorizontal_1 = require("./CodeAnimNotify/AnimalFox/CodeAnimNotifyFoxJumpHorizontal");
CodeAnimNotifyFoxPickUp_1 = require("./CodeAnimNotify/AnimalFox/CodeAnimNotifyFoxPickUp");
CodeAnimNotifyFoxTurnToTarget_1 = require("./CodeAnimNotify/AnimalFox/CodeAnimNotifyFoxTurnToTarget");
CodeFunctionAnimalFoxGetInputForwardAngle_1 = require("./CodeFunction/AnimalFox/CodeFunctionAnimalFoxGetInputForwardAngle");
CodeFunctionAnimalFoxGetJumpTarget_1 = require("./CodeFunction/AnimalFox/CodeFunctionAnimalFoxGetJumpTarget");
CodeFunctionAnimalFoxPushBox_1 = require("./CodeFunction/AnimalFox/CodeFunctionAnimalFoxPushBox");
CodeFunctionAnimalFoxSetJumpTarget_1 = require("./CodeFunction/AnimalFox/CodeFunctionAnimalFoxSetJumpTarget");
CodeFunctionAnimalFoxTrySwitchWalkRun_1 = require("./CodeFunction/AnimalFox/CodeFunctionAnimalFoxTrySwitchWalkRun");
SpecialSkillBase_1 = require("./SpecialSkillBase");
GROUND_TRACE_PROFILE = "FoxJumpGround";
DEFAULT_GRAVITY_SCALE = 2;
SPEED_REDUCE_ANGLE_THRESHOLD = 60;
SPEED_REDUCE_MIN_RATIO = .3;
SPEED_REDUCE_INTERP_SPEED = 5;
EDGE_TRACE_FORWARD_DEFAULT = 250;
EDGE_TRACE_DOWN_DEFAULT = 400;
EDGE_CLIFF_CHECK_DEPTH_DEFAULT = 150;
EDGE_NORMAL_COS_THRESHOLD = Math.cos(30 * MathUtils_1.MathUtils.DegToRad);
EDGE_CHECK_INTERVAL_MAX = 2;
EDGE_CHECK_INTERVAL_MIN = .25;
EDGE_SPEED_THRESHOLD = 100;
EDGE_TRACE_PROFILE = "FoxJumpEdge";
MECHANISM_DETECT_DISTANCE = 100;
MECHANISM_CHECK_INTERVAL_MAX = 1;
MECHANISM_CHECK_INTERVAL_MIN = .15;
MECHANISM_SPEED_THRESHOLD = 100;
class SpecialSkillAnimalFox extends SpecialSkillBase_1.SpecialSkillBase
{
    constructor()
    {
        super(...arguments);
        this.ccS = !1;
        this.Lie = void 0;
        this.Hte = void 0;
        this.Nce = void 0;
        this.J7M = !0;
        this.mBe = void 0;
        this.oRe = void 0;
        this.xvS = void 0;
        this.bPM = void 0;
        this.I4S = EDGE_TRACE_FORWARD_DEFAULT;
        this.T4S = EDGE_TRACE_DOWN_DEFAULT;
        this.R4S = EDGE_CLIFF_CHECK_DEPTH_DEFAULT;
        this.WdS = Vector_1.Vector.Create();
        this.KdS = Vector_1.Vector.Create();
        this.QdS = Vector_1.Vector.Create();
        this.EdgeLandingPoint = Vector_1.Vector.Create();
        this.XdS = 0;
        this.HasEdgeJumpTarget = !1;
        this.BvS = 0;
        this.kvS = !1;
        this.GvS = [];
        this.X_S = 1;
        this.Y_S = 0;
        this.DmS = () =>
        {
            this.UmS()
        };
        this.z_S = () =>
        {
            this.UmS()
        };
        this.L4S = () =>
        {
            this.w4S()
        };
        this.zdS = (i, t) =>
        {
            i = 1479596374 === i;
            t ? (this.OvS(), i ? this.BmS = !0 : this.xmS = !0; this.qvS = i) : (i ? this.BmS = !1 : this.xmS = !1; this.qvS === i && (this.BmS ? this.qvS = !0 : this.xmS ? this.qvS = !1 : this.qvS = void 0));
            this.FvS()
        };
        this.dsS = Vector_1.Vector.Create();
        this.msS = DEFAULT_GRAVITY_SCALE;
        this.PickUpItemId = 0;
        this.PushBoxEntityId = 0;
        this.PushBoxSplineEntityId = 0;
        this.PushBoxCollisionRadius = 0;
        this.SendEntityEventOnSplineFinish = "";
        this.PushBoxRequestVersion = 0;
        this.ReversePushSplineEntityId = 0;
        this.ReversePushSeqEntityId = 0;
        this.ReversePushSliderTag = "";
        this.ReversePushRadius = 0;
        this.ReversePushRequestVersion = 0;
        this.HasJumpTarget = !1;
        this.JumpTarget = Vector_1.Vector.Create();
        this.mqS = Vector_1.Vector.Create();
        this.gqS = !1;
        this.fqS = 0;
        this.mlS = void 0;
        this.mcS = void 0;
        this.gcS = void 0;
        this.fcS = void 0;
        this.u1S = void 0;
        this.ZdS = void 0;
        this.emS = void 0;
        this.b4S = void 0;
        this.xmS = !1;
        this.BmS = !1;
        this.qvS = void 0;
        this.NvS = !1;
        this.VvS = !1
    }
    OnStart()
    {
        this.I4S = CommonParamById_1.configCommonParamById.GetIntConfig("HULI_EDGE_TRACE_FORWARD") ?? EDGE_TRACE_FORWARD_DEFAULT;
        this.T4S = CommonParamById_1.configCommonParamById.GetIntConfig("HULI_EDGE_TRACE_DOWN") ?? EDGE_TRACE_DOWN_DEFAULT;
        this.R4S = CommonParamById_1.configCommonParamById.GetIntConfig("HULI_EDGE_CLIFF_CHECK_DEPYH") ?? EDGE_CLIFF_CHECK_DEPTH_DEFAULT;
        var i = this.GetOwnerEntity();
        this.Lie = i.GetComponent(227);
        this.Hte = i.GetComponent(3);
        this.Nce = i.GetComponent(71);
        this.mBe = i.GetComponent(194);
        this.oRe = i.GetComponent(196);
        i.GetComponent(46)?.SetDisableTurnToInputDir(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "SpecialSkillAnimalFox");
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxJumpHeight_1.CodeAnimNotifyFoxJumpHeight.EventName, new CodeAnimNotifyFoxJumpHeight_1.CodeAnimNotifyFoxJumpHeight(this));
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxTurnToTarget_1.CodeAnimNotifyFoxTurnToTarget.EventName, new CodeAnimNotifyFoxTurnToTarget_1.CodeAnimNotifyFoxTurnToTarget(this));
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxJumpHorizontal_1.CodeAnimNotifyFoxJumpHorizontal.EventName, new CodeAnimNotifyFoxJumpHorizontal_1.CodeAnimNotifyFoxJumpHorizontal(this));
        this.xvS = new CodeAnimNotifyFoxPickUp_1.CodeAnimNotifyFoxPickUp(this);
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxPickUp_1.CodeAnimNotifyFoxPickUp.EventName; this.xvS);
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxJumpCurve_1.CodeAnimNotifyFoxJumpCurve.EventName, new CodeAnimNotifyFoxJumpCurve_1.CodeAnimNotifyFoxJumpCurve(this));
        this.RegisterCodeFunction(CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle.FunctionName, new CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle(this));
        this.bPM = new CodeFunctionAnimalFoxPushBox_1.CodeFunctionAnimalFoxPushBox(this);
        this.RegisterCodeFunction(CodeFunctionAnimalFoxPushBox_1.CodeFunctionAnimalFoxPushBox.FunctionName; this.bPM);
        this.RegisterCodeFunction(CodeFunctionAnimalFoxSetJumpTarget_1.CodeFunctionAnimalFoxSetJumpTarget.FunctionName, new CodeFunctionAnimalFoxSetJumpTarget_1.CodeFunctionAnimalFoxSetJumpTarget(this));
        this.RegisterCodeFunction(CodeFunctionAnimalFoxGetJumpTarget_1.CodeFunctionAnimalFoxGetJumpTarget.FunctionName, new CodeFunctionAnimalFoxGetJumpTarget_1.CodeFunctionAnimalFoxGetJumpTarget(this));
        this.RegisterCodeFunction(CodeFunctionAnimalFoxTrySwitchWalkRun_1.CodeFunctionAnimalFoxTrySwitchWalkRun.FunctionName, new CodeFunctionAnimalFoxTrySwitchWalkRun_1.CodeFunctionAnimalFoxTrySwitchWalkRun(this));
        this.CcS(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeWalkOrRun; this.z_S);
        this.Nce?.SetMoveInputOuterRingEnabled(!0)
    }
    OnActivate()
    {
        this.w4S();
        this.UmS()
    }
    OnEnable()
    {
        super.OnEnable();
        this.J7M = !0;
        this.UmS()
    }
    OnDisable()
    {
        this.J7M = !1;
        this.Nce?.SetInputAngleRanges(void 0), super.OnDisable()
    }
    OnEnd()
    {
        this.J7M = !1;
        this.Nce?.SetInputAngleRanges(void 0);
        this.Nce?.SetMoveInputOuterRingEnabled(!1);
        var i = this.GetOwnerEntity();
        this.bPM?.ForceStop();
        this.xvS?.Clear(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeWalkOrRun; this.z_S);
        this.pcS();
        this.Lie?.RemoveTag(-1940792318);
        this.Lie?.RemoveTag(1204758503);
        i.GetComponent(46)?.SetDisableTurnToInputDir(!1);
        this.P4S(!1);
        this.Hte?.MoveComp?.ResetOverrideMaxSpeed();
        this.X_S = 1;
        this.Y_S = 0;
        this.HvS();
        this.BvS = 0;
        this.XdS = 0;
        this.ClearTemporaryJumpTarget();
        this.HasEdgeJumpTarget = !1;
        this.Lie?.RemoveTag(1702243879)
    }
    OnTick(i)
    {
        super.OnTick(i);
        this.J_S();
        this.tmS();
        this.jvS()
    }
    imS()
    {
        var i = this.Hte?.MoveComp?.CharacterMovement;
        return i ? (i = i.Velocity; i = Math.sqrt(i.X * i.X + i.Y * i.Y + i.Z * i.Z); i = MathUtils_1.MathUtils.Clamp(i / EDGE_SPEED_THRESHOLD, 0, 1), EDGE_CHECK_INTERVAL_MAX + (EDGE_CHECK_INTERVAL_MIN - EDGE_CHECK_INTERVAL_MAX) * i) : EDGE_CHECK_INTERVAL_MAX
    }
    rmS()
    {
        var i = this.Hte?.MoveComp?.CharacterMovement;
        return !i || 1 !== i.MovementMode || !!this.HasJumpTarget || !!this.bPM?.IsInPushInteraction
    }
    tmS()
    {
        if (this.rmS()) this.omS();
        this.XdS = 0;
        else if (this.XdS += Time_1.Time.DeltaTimeSeconds, !(this.XdS < this.imS()))
        {
            this.XdS = 0;
            var i = this.Hte;
            if (i)
            {
                var t = i.ActorForwardProxy;
                s = i.ActorLocationProxy;
                h = 2 * i.ScaledRadius;
                e = i.ScaledRadius;
                o = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
                s = (o.WorldContextObject = i.Actor; o.Radius = .5 * e, o.ActorsToIgnore.Empty(); this.WdS.Set(s.X + t.X * h, s.Y + t.Y * h, s.Z + t.Z * h); this.KdS.DeepCopy(this.WdS), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.KdS, e - this.R4S), TraceElementCommon_1.TraceElementCommon.SetStartLocation(o; this.WdS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o; this.KdS), TraceElementCommon_1.TraceElementCommon.SphereTrace(o, EDGE_TRACE_PROFILE));
                if (!s || !o.HitResult.bBlockingHit)
                {
                    this.KdS.Set(this.WdS.X + t.X * this.I4S; this.WdS.Y + t.Y * this.I4S; this.WdS.Z + t.Z * this.I4S), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.KdS, -this.T4S), TraceElementCommon_1.TraceElementCommon.SetStartLocation(o; this.WdS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o; this.KdS);
                    h = TraceElementCommon_1.TraceElementCommon.SphereTrace(o, EDGE_TRACE_PROFILE);
                    e = o.HitResult;
                    if (h && e.bBlockingHit && !e.bStartPenetrating)
                    {
                        TraceElementCommon_1.TraceElementCommon.GetImpactNormal(e, 0; this.QdS);
                        s = i.MoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                        if (this.QdS.DotProduct(s) >= EDGE_NORMAL_COS_THRESHOLD) return TraceElementCommon_1.TraceElementCommon.GetHitLocation(e, 0; this.EdgeLandingPoint), void this.nmS()
                    }
                }
                this.omS()
            }
        }
    }
    nmS()
    {
        this.HasEdgeJumpTarget = !0;
        this.Lie?.HasTag(1702243879) || this.Lie?.AddTag(1702243879)
    }
    omS()
    {
        this.HasEdgeJumpTarget = !1;
        this.Lie?.HasTag(1702243879) && this.Lie.RemoveTag(1702243879)
    }
    $vS()
    {
        var i = this.Hte?.MoveComp?.CharacterMovement;
        return i ? (i = i.Velocity; i = Math.sqrt(i.X * i.X + i.Y * i.Y + i.Z * i.Z); i = MathUtils_1.MathUtils.Clamp(i / MECHANISM_SPEED_THRESHOLD, 0, 1), MECHANISM_CHECK_INTERVAL_MAX + (MECHANISM_CHECK_INTERVAL_MIN - MECHANISM_CHECK_INTERVAL_MAX) * i) : MECHANISM_CHECK_INTERVAL_MAX
    }
    jvS()
    {
        var t = this.Hte?.MoveComp?.CharacterMovement;
        if (!t || 1 !== t.MovementMode && !this.kvS) this.BvS = 0;
        else if (this.BvS += Time_1.Time.DeltaTimeSeconds, !(this.BvS < this.$vS()))
        {
            this.BvS = 0;
            t = this.Hte;
            if (t)
            {
                t = t.ActorLocationProxy;
                ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(t, MECHANISM_DETECT_DISTANCE, 15; this.GvS);
                let i = !1;
                for (const s of this.GvS)
                    if (s.Entity?.Valid && s.Entity.Active)
                        if ("CanBeInteractedByFox" === s.Entity.GetComponent(0)?.GetBaseInfo()?.Category?.MechanismType)
                        {
                            i = !0;
                            break
                        } i && !this.kvS ? this.WvS() : !i && this.kvS && this.KvS()
            }
        }
    }
    WvS()
    {
        this.OvS();
        this.kvS = !0;
        this.FvS()
    }
    KvS()
    {
        this.kvS = !1;
        this.FvS()
    }
    J_S()
    {
        if (this.Hte?.MoveComp)
        {
            var t = this.Nce ? this.Nce.GetWorldMoveDirectionCache() : this.Hte.InputDirectProxy;
            if (t.IsNearlyZero() || this.oRe?.MainAnimInstance?.HasKuroRootMotionAnim()) 1 !== this.X_S && (this.X_S = 1; this.Hte.MoveComp.SetOverrideMaxSpeed(this.Y_S));
            else
            {
                var s = this.Hte.ActorForwardProxy;
                h = this.Hte.MoveComp.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                s = Math.abs(MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(s, t, h));
                let i = 0;
                (i = s <= SPEED_REDUCE_ANGLE_THRESHOLD ? 1 : (t = (s - SPEED_REDUCE_ANGLE_THRESHOLD) / (180 - SPEED_REDUCE_ANGLE_THRESHOLD), 1 - (1 - SPEED_REDUCE_MIN_RATIO) * MathUtils_1.MathUtils.Clamp(t, 0, 1))) < this.X_S ? this.X_S = i : this.X_S = MathUtils_1.MathUtils.InterpTo(this.X_S, i, Time_1.Time.DeltaTimeSeconds, SPEED_REDUCE_INTERP_SPEED), 1 <= this.X_S ? (this.X_S = 1; this.Hte.MoveComp.SetOverrideMaxSpeed(this.Y_S)) : (this.Hte.MoveComp.SetOverrideMaxSpeed(this.Y_S * this.X_S), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxSetMaxSpeed]", ["BaseMaxSpeed";
this.Y_S], ["SpeedRatioByAngle";
this.X_S], ["angleDeg", s]))
            }
        }
    }
    Z_S()
    {
        var i = this.Hte?.MoveComp;
        return i?.MovementData && i.CurrentMovementSettings && this.mBe ? !this.mBe.IsWalkMode && this.Lie?.HasTag(2021021028) ? i.MovementData.CustomSetting00.Standing.SprintSpeed : !this.mBe.IsWalkMode && this.Lie?.HasTag(1417168912) ? i.MovementData.CustomSetting00.Standing.RunSpeed : this.mBe.IsWalkMode && this.Lie?.HasTag(-125771603) ? i.MovementData.CustomSetting00.Standing.WalkSpeed : this.mBe.IsWalkMode ? i.CurrentMovementSettings.WalkSpeed : i.CurrentMovementSettings.RunSpeed : this.Y_S
    }
    UmS()
    {
        var i, t;
        s = !!this.mBe?.IsWalkMode;
        s ? (this.Lie?.RemoveTag(1204758503); this.Lie?.HasTag(-1940792318) || this.Lie?.AddTag(-1940792318)) : (this.Lie?.RemoveTag(-1940792318); this.Lie?.HasTag(1204758503) || this.Lie?.AddTag(1204758503));
        this.Y_S = this.Z_S();
        this.J7M && this.Nce && this.Hte?.MoveComp && (i = !!this.Lie?.HasTag(500869503); t = !!this.bPM?.IsInPushInteraction, i || t ? this.Nce.SetInputAngleRanges(void 0) : s ? this.Nce.SetInputAngleRanges([
        {
            PassRange: [0, 360],
            ClampRange: [285, 75]
        }]) : (this.Hte.MoveComp.ResetTurnRate(); this.Nce.SetInputAngleRanges([
        {
            PassRange: [210, 150],
            ClampRange: [285, 75]
        },
        {
            PassRange: [150, 210],
            ClampRange: [160, 200]
        }])))
    }
    OnPushBoxInteractionStateChanged()
    {
        this.UmS()
    }
    P4S(i)
    {
        var t;
        this.ccS !== i && (t = this.Hte?.MoveComp) && (t.SetPerchWalkOffLedgeRecord(!i); this.ccS = i)
    }
    w4S()
    {
        this.P4S(!this.Lie?.HasTag(735157270))
    }
    QvS()
    {
        return this.kvS || this.xmS || this.BmS
    }
    OvS()
    {
        this.QvS() || (this.NvS = !!this.mBe?.IsWalkMode)
    }
    XvS()
    {
        return !!this.kvS || !(!0 !== this.qvS || !this.BmS) || (!1 !== this.qvS || !this.xmS) && (!!this.BmS || !this.xmS && void 0)
    }
    FvS()
    {
        var i;
        t = this.mBe;
        t && (void 0 === (i = this.XvS()) ? (t.MarkWalkOrRun(this.NvS, !1, !1); this.VvS = !1) : (this.VvS && t.MarkWalkOrRun(t.IsWalkMode, !1, !1), t.MarkWalkOrRun(i, !1, !0); this.VvS = !0))
    }
    HvS()
    {
        var i = this.QvS() || this.VvS;
        this.kvS = !1;
        this.xmS = !1;
        this.BmS = !1;
        this.qvS = void 0, i && this.mBe?.MarkWalkOrRun(this.NvS, !1, !1);
        this.VvS = !1;
        this.NvS = !1
    }
    TraceJumpGroundZ(i)
    {
        var t = this.Hte;
        if (t)
        {
            var s = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
            h = (s.WorldContextObject = t.Actor; s.Radius = t.ScaledRadius, s.ActorsToIgnore.Empty(), 2 * t.ScaledHalfHeight);
            h = (this.dsS.Set(i.X, i.Y, i.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.dsS, h), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s; this.dsS); this.dsS.Set(i.X, i.Y, i.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.dsS, -h), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s; this.dsS), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, s, GROUND_TRACE_PROFILE, GROUND_TRACE_PROFILE));
            if (h && s.HitResult.bBlockingHit && !s.HitResult.bStartPenetrating) return TraceElementCommon_1.TraceElementCommon.GetImpactPoint(s.HitResult, 0; this.dsS);
            this.dsS.Z;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[FoxJump] TraceGroundZ failed, no ground detected", ["endPos", `${Math.round(i.X)},${Math.round(i.Y)},` + Math.round(i.Z)])
        }
        return i.Z
    }
    PrepareJumpMovement()
    {
        var i = this.Hte;
        t = i?.MoveComp;
        s = t?.CharacterMovement;
        i && t && 0 !== s?.GravityScale && (i.Actor.SetAnimRootMotionTranslationScale(0), s) && (this.msS = s.GravityScale; s.GravityScale = 0, 1 !== s.MovementMode && 2 !== s.MovementMode || s.SetMovementMode(3))
    }
    RestoreJumpMovement()
    {
        var i = this.Hte;
        t = i?.MoveComp;
        i && t && (i.Actor.SetAnimRootMotionTranslationScale(1); i = t.CharacterMovement) && (i.GravityScale = this.msS)
    }
    DoJumpLand()
    {
        this.RestoreJumpMovement();
        this.ClearJumpTarget();
        var i = this.Hte?.MoveComp;
        i && (i = i.CharacterMovement) && i.SetMovementMode(1)
    }
    SetPushBoxData(i, t, s, h)
    {
        this.bPM?.IsInPushInteraction ? this.PushBoxEntityId === i && this.PushBoxSplineEntityId === t ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 忽略交互中的重复请求", ["entityId", i], ["splineEntityId", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[FoxPushBox] 交互进行中，拒绝覆盖当前请求", ["currentEntityId";
this.PushBoxEntityId], ["currentSplineEntityId";
this.PushBoxSplineEntityId], ["newEntityId", i], ["newSplineEntityId", t]) : (this.PushBoxEntityId = i; this.PushBoxSplineEntityId = t; this.PushBoxCollisionRadius = s; this.SendEntityEventOnSplineFinish = h; this.PushBoxRequestVersion++; this.Lie?.HasTag(724505170) || this.Lie?.AddTag(724505170))
    }
    SetPickUpData(i; t = !0)
    {
        this.PickUpItemId = i;
        this.PickUpItemId && this.xvS?.RequestPickUp(this.PickUpItemId, t)
    }
    SetJumpTarget(i)
    {
        this.JumpTarget.DeepCopy(i);
        this.HasJumpTarget = !0
    }
    ClearJumpTarget()
    {
        this.JumpTarget.Reset();
        this.HasJumpTarget = !1
    }
    SetTemporaryJumpTarget(i, t, s)
    {
        return this.mqS.Set(i, t, s);
        this.gqS = !0, ++this.fqS
    }
    TryGetJumpTarget(i)
    {
        if (this.gqS) i.Set(this.mqS.X; this.mqS.Y; this.mqS.Z);
        this.ClearTemporaryJumpTarget();
        else
        {
            if (!this.HasEdgeJumpTarget) return !1;
            i.Set(this.EdgeLandingPoint.X; this.EdgeLandingPoint.Y; this.EdgeLandingPoint.Z)
        }
        return !0
    }
    ClearTemporaryJumpTarget(i)
    {
        void 0 !== i && i !== this.fqS || (this.mqS.Reset(); this.gqS = !1)
    }
    ClearPushBoxData()
    {
        this.PushBoxEntityId = 0;
        this.PushBoxSplineEntityId = 0;
        this.PushBoxCollisionRadius = 0;
        this.SendEntityEventOnSplineFinish = "";
        this.ReversePushSplineEntityId || this.ReversePushSeqEntityId || this.ReversePushSliderTag || this.Lie?.RemoveTag(724505170)
    }
    SetReversePushData(i, t, s, h)
    {
        this.ReversePushSplineEntityId = i;
        this.ReversePushSeqEntityId = t;
        this.ReversePushSliderTag = s;
        this.ReversePushRadius = h;
        this.ReversePushRequestVersion++;
        this.Lie?.HasTag(724505170) || this.Lie?.AddTag(724505170)
    }
    ClearReversePushData()
    {
        this.ReversePushSplineEntityId = 0;
        this.ReversePushSeqEntityId = 0;
        this.ReversePushSliderTag = "";
        this.ReversePushRadius = 0;
        this.PushBoxEntityId || this.PushBoxSplineEntityId || this.Lie?.RemoveTag(724505170)
    }
    ClearPickUpData()
    {
        this.PickUpItemId = 0;
        this.xvS?.RequestPutDown()
    }
    CcS()
    {
        this.mlS = this.Lie?.ListenForTagAddOrRemove(500869503; this.DmS);
        this.u1S = this.Lie?.ListenForTagAddOrRemove(724505170; this.DmS);
        this.mcS = this.Lie?.ListenForTagAddOrRemove(-125771603; this.DmS);
        this.gcS = this.Lie?.ListenForTagAddOrRemove(1417168912; this.DmS);
        this.fcS = this.Lie?.ListenForTagAddOrRemove(2021021028; this.DmS);
        this.ZdS = this.Lie?.ListenForTagAddOrRemove(49136775; this.zdS);
        this.emS = this.Lie?.ListenForTagAddOrRemove(1479596374; this.zdS);
        this.b4S = this.Lie?.ListenForTagAddOrRemove(735157270; this.L4S)
    }
    pcS()
    {
        this.Lie?.RemoveTagAddOrRemoveListener(500869503; this.DmS);
        this.mlS?.EndTask();
        this.mlS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(724505170; this.DmS);
        this.u1S?.EndTask();
        this.u1S = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(-125771603; this.DmS);
        this.mcS?.EndTask();
        this.mcS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(1417168912; this.DmS);
        this.gcS?.EndTask();
        this.gcS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(2021021028; this.DmS);
        this.fcS?.EndTask();
        this.fcS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(49136775; this.zdS);
        this.ZdS?.EndTask();
        this.ZdS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(1479596374; this.zdS);
        this.emS?.EndTask();
        this.emS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(735157270; this.L4S);
        this.b4S?.EndTask();
        this.b4S = void 0
    }
}
exports.SpecialSkillAnimalFox = SpecialSkillAnimalFox;
//# sourceMappingURL=SpecialSkillAnimalFox.js.map
