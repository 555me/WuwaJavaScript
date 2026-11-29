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
        this.KgS = !1;
        this.Lie = void 0;
        this.Hte = void 0;
        this.Nce = void 0;
        this.E_E = !0;
        this.mBe = void 0;
        this.oRe = void 0;
        this.UIS = void 0;
        this.h5M = void 0;
        this.CzS = EDGE_TRACE_FORWARD_DEFAULT;
        this.pzS = EDGE_TRACE_DOWN_DEFAULT;
        this.vzS = EDGE_CLIFF_CHECK_DEPTH_DEFAULT;
        this.UCS = Vector_1.Vector.Create();
        this.xCS = Vector_1.Vector.Create();
        this.BCS = Vector_1.Vector.Create();
        this.EdgeLandingPoint = Vector_1.Vector.Create();
        this.kCS = 0;
        this.HasEdgeJumpTarget = !1;
        this.xIS = 0;
        this.BIS = !1;
        this.kIS = [];
        this.PmS = 1;
        this.DmS = 0;
        this.npS = () =>
        {
            this.spS()
        };
        this.AmS = () =>
        {
            this.spS()
        };
        this.yzS = () =>
        {
            this.SzS()
        };
        this.qCS = (i, t) =>
        {
            i = 1479596374 === i;
            t ? (this.GIS(), i ? this.hpS = !0 : this.apS = !0; this.OIS = i) : (i ? this.hpS = !1 : this.apS = !1; this.OIS === i && (this.hpS ? this.OIS = !0 : this.apS ? this.OIS = !1 : this.OIS = void 0));
            this.qIS()
        };
        this.xlS = Vector_1.Vector.Create();
        this.BlS = DEFAULT_GRAVITY_SCALE;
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
        this.aWS = Vector_1.Vector.Create();
        this.hWS = !1;
        this.lWS = 0;
        this.DuS = void 0;
        this.XgS = void 0;
        this.YgS = void 0;
        this.zgS = void 0;
        this.ZcS = void 0;
        this.FCS = void 0;
        this.NCS = void 0;
        this.MzS = void 0;
        this.apS = !1;
        this.hpS = !1;
        this.OIS = void 0;
        this.FIS = !1;
        this.NIS = !1
    }
    OnStart()
    {
        this.CzS = CommonParamById_1.configCommonParamById.GetIntConfig("HULI_EDGE_TRACE_FORWARD") ?? EDGE_TRACE_FORWARD_DEFAULT;
        this.pzS = CommonParamById_1.configCommonParamById.GetIntConfig("HULI_EDGE_TRACE_DOWN") ?? EDGE_TRACE_DOWN_DEFAULT;
        this.vzS = CommonParamById_1.configCommonParamById.GetIntConfig("HULI_EDGE_CLIFF_CHECK_DEPYH") ?? EDGE_CLIFF_CHECK_DEPTH_DEFAULT;
        var i = this.GetOwnerEntity();
        this.Lie = i.GetComponent(229);
        this.Hte = i.GetComponent(3);
        this.Nce = i.GetComponent(71);
        this.mBe = i.GetComponent(194);
        this.oRe = i.GetComponent(196);
        i.GetComponent(46)?.SetDisableTurnToInputDir(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "SpecialSkillAnimalFox");
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxJumpHeight_1.CodeAnimNotifyFoxJumpHeight.EventName, new CodeAnimNotifyFoxJumpHeight_1.CodeAnimNotifyFoxJumpHeight(this));
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxTurnToTarget_1.CodeAnimNotifyFoxTurnToTarget.EventName, new CodeAnimNotifyFoxTurnToTarget_1.CodeAnimNotifyFoxTurnToTarget(this));
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxJumpHorizontal_1.CodeAnimNotifyFoxJumpHorizontal.EventName, new CodeAnimNotifyFoxJumpHorizontal_1.CodeAnimNotifyFoxJumpHorizontal(this));
        this.UIS = new CodeAnimNotifyFoxPickUp_1.CodeAnimNotifyFoxPickUp(this);
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxPickUp_1.CodeAnimNotifyFoxPickUp.EventName; this.UIS);
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxJumpCurve_1.CodeAnimNotifyFoxJumpCurve.EventName, new CodeAnimNotifyFoxJumpCurve_1.CodeAnimNotifyFoxJumpCurve(this));
        this.RegisterCodeFunction(CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle.FunctionName, new CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle(this));
        this.h5M = new CodeFunctionAnimalFoxPushBox_1.CodeFunctionAnimalFoxPushBox(this);
        this.RegisterCodeFunction(CodeFunctionAnimalFoxPushBox_1.CodeFunctionAnimalFoxPushBox.FunctionName; this.h5M);
        this.RegisterCodeFunction(CodeFunctionAnimalFoxSetJumpTarget_1.CodeFunctionAnimalFoxSetJumpTarget.FunctionName, new CodeFunctionAnimalFoxSetJumpTarget_1.CodeFunctionAnimalFoxSetJumpTarget(this));
        this.RegisterCodeFunction(CodeFunctionAnimalFoxGetJumpTarget_1.CodeFunctionAnimalFoxGetJumpTarget.FunctionName, new CodeFunctionAnimalFoxGetJumpTarget_1.CodeFunctionAnimalFoxGetJumpTarget(this));
        this.RegisterCodeFunction(CodeFunctionAnimalFoxTrySwitchWalkRun_1.CodeFunctionAnimalFoxTrySwitchWalkRun.FunctionName, new CodeFunctionAnimalFoxTrySwitchWalkRun_1.CodeFunctionAnimalFoxTrySwitchWalkRun(this));
        this.JgS(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeWalkOrRun; this.AmS);
        this.Nce?.SetMoveInputOuterRingEnabled(!0)
    }
    OnActivate()
    {
        this.SzS();
        this.spS()
    }
    OnEnable()
    {
        super.OnEnable();
        this.E_E = !0;
        this.spS()
    }
    OnDisable()
    {
        this.E_E = !1;
        this.Nce?.SetInputAngleRanges(void 0), super.OnDisable()
    }
    OnEnd()
    {
        this.E_E = !1;
        this.Nce?.SetInputAngleRanges(void 0);
        this.Nce?.SetMoveInputOuterRingEnabled(!1);
        var i = this.GetOwnerEntity();
        this.h5M?.ForceStop();
        this.UIS?.Clear(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeWalkOrRun; this.AmS);
        this.ZgS();
        this.Lie?.RemoveTag(-1940792318);
        this.Lie?.RemoveTag(1204758503);
        i.GetComponent(46)?.SetDisableTurnToInputDir(!1);
        this.EzS(!1);
        this.Hte?.MoveComp?.ResetOverrideMaxSpeed();
        this.PmS = 1;
        this.DmS = 0;
        this.VIS();
        this.xIS = 0;
        this.kCS = 0;
        this.ClearTemporaryJumpTarget();
        this.HasEdgeJumpTarget = !1;
        this.Lie?.RemoveTag(1702243879)
    }
    OnTick(i)
    {
        super.OnTick(i);
        this.UmS();
        this.VCS();
        this.HIS()
    }
    HCS()
    {
        var i = this.Hte?.MoveComp?.CharacterMovement;
        return i ? (i = i.Velocity; i = Math.sqrt(i.X * i.X + i.Y * i.Y + i.Z * i.Z); i = MathUtils_1.MathUtils.Clamp(i / EDGE_SPEED_THRESHOLD, 0, 1), EDGE_CHECK_INTERVAL_MAX + (EDGE_CHECK_INTERVAL_MIN - EDGE_CHECK_INTERVAL_MAX) * i) : EDGE_CHECK_INTERVAL_MAX
    }
    jCS()
    {
        var i = this.Hte?.MoveComp?.CharacterMovement;
        return !i || 1 !== i.MovementMode || !!this.HasJumpTarget || !!this.h5M?.IsInPushInteraction
    }
    VCS()
    {
        if (this.jCS()) this.$CS();
        this.kCS = 0;
        else if (this.kCS += Time_1.Time.DeltaTimeSeconds, !(this.kCS < this.HCS()))
        {
            this.kCS = 0;
            var i = this.Hte;
            if (i)
            {
                var t = i.ActorForwardProxy;
                s = i.ActorLocationProxy;
                h = 2 * i.ScaledRadius;
                e = i.ScaledRadius;
                o = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
                s = (o.WorldContextObject = i.Actor; o.Radius = .5 * e, o.ActorsToIgnore.Empty(); this.UCS.Set(s.X + t.X * h, s.Y + t.Y * h, s.Z + t.Z * h); this.xCS.DeepCopy(this.UCS), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.xCS, e - this.vzS), TraceElementCommon_1.TraceElementCommon.SetStartLocation(o; this.UCS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o; this.xCS), TraceElementCommon_1.TraceElementCommon.SphereTrace(o, EDGE_TRACE_PROFILE));
                if (!s || !o.HitResult.bBlockingHit)
                {
                    this.xCS.Set(this.UCS.X + t.X * this.CzS; this.UCS.Y + t.Y * this.CzS; this.UCS.Z + t.Z * this.CzS), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.xCS, -this.pzS), TraceElementCommon_1.TraceElementCommon.SetStartLocation(o; this.UCS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o; this.xCS);
                    h = TraceElementCommon_1.TraceElementCommon.SphereTrace(o, EDGE_TRACE_PROFILE);
                    e = o.HitResult;
                    if (h && e.bBlockingHit && !e.bStartPenetrating)
                    {
                        TraceElementCommon_1.TraceElementCommon.GetImpactNormal(e, 0; this.BCS);
                        s = i.MoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                        if (this.BCS.DotProduct(s) >= EDGE_NORMAL_COS_THRESHOLD) return TraceElementCommon_1.TraceElementCommon.GetHitLocation(e, 0; this.EdgeLandingPoint), void this.WCS()
                    }
                }
                this.$CS()
            }
        }
    }
    WCS()
    {
        this.HasEdgeJumpTarget = !0;
        this.Lie?.HasTag(1702243879) || this.Lie?.AddTag(1702243879)
    }
    $CS()
    {
        this.HasEdgeJumpTarget = !1;
        this.Lie?.HasTag(1702243879) && this.Lie.RemoveTag(1702243879)
    }
    jIS()
    {
        var i = this.Hte?.MoveComp?.CharacterMovement;
        return i ? (i = i.Velocity; i = Math.sqrt(i.X * i.X + i.Y * i.Y + i.Z * i.Z); i = MathUtils_1.MathUtils.Clamp(i / MECHANISM_SPEED_THRESHOLD, 0, 1), MECHANISM_CHECK_INTERVAL_MAX + (MECHANISM_CHECK_INTERVAL_MIN - MECHANISM_CHECK_INTERVAL_MAX) * i) : MECHANISM_CHECK_INTERVAL_MAX
    }
    HIS()
    {
        var t = this.Hte?.MoveComp?.CharacterMovement;
        if (!t || 1 !== t.MovementMode && !this.BIS) this.xIS = 0;
        else if (this.xIS += Time_1.Time.DeltaTimeSeconds, !(this.xIS < this.jIS()))
        {
            this.xIS = 0;
            t = this.Hte;
            if (t)
            {
                t = t.ActorLocationProxy;
                ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(t, MECHANISM_DETECT_DISTANCE, 15; this.kIS);
                let i = !1;
                for (const s of this.kIS)
                    if (s.Entity?.Valid && s.Entity.Active)
                        if ("CanBeInteractedByFox" === s.Entity.GetComponent(0)?.GetBaseInfo()?.Category?.MechanismType)
                        {
                            i = !0;
                            break
                        } i && !this.BIS ? this.$IS() : !i && this.BIS && this.WIS()
            }
        }
    }
    $IS()
    {
        this.GIS();
        this.BIS = !0;
        this.qIS()
    }
    WIS()
    {
        this.BIS = !1;
        this.qIS()
    }
    UmS()
    {
        if (this.Hte?.MoveComp)
        {
            var t = this.Nce ? this.Nce.GetWorldMoveDirectionCache() : this.Hte.InputDirectProxy;
            if (t.IsNearlyZero() || this.oRe?.MainAnimInstance?.HasKuroRootMotionAnim()) 1 !== this.PmS && (this.PmS = 1; this.Hte.MoveComp.SetOverrideMaxSpeed(this.DmS));
            else
            {
                var s = this.Hte.ActorForwardProxy;
                h = this.Hte.MoveComp.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                s = Math.abs(MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(s, t, h));
                let i = 0;
                (i = s <= SPEED_REDUCE_ANGLE_THRESHOLD ? 1 : (t = (s - SPEED_REDUCE_ANGLE_THRESHOLD) / (180 - SPEED_REDUCE_ANGLE_THRESHOLD), 1 - (1 - SPEED_REDUCE_MIN_RATIO) * MathUtils_1.MathUtils.Clamp(t, 0, 1))) < this.PmS ? this.PmS = i : this.PmS = MathUtils_1.MathUtils.InterpTo(this.PmS, i, Time_1.Time.DeltaTimeSeconds, SPEED_REDUCE_INTERP_SPEED), 1 <= this.PmS ? (this.PmS = 1; this.Hte.MoveComp.SetOverrideMaxSpeed(this.DmS)) : (this.Hte.MoveComp.SetOverrideMaxSpeed(this.DmS * this.PmS), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxSetMaxSpeed]", ["BaseMaxSpeed";
this.DmS], ["SpeedRatioByAngle";
this.PmS], ["angleDeg", s]))
            }
        }
    }
    xmS()
    {
        var i = this.Hte?.MoveComp;
        return i?.MovementData && i.CurrentMovementSettings && this.mBe ? !this.mBe.IsWalkMode && this.Lie?.HasTag(2021021028) ? i.MovementData.CustomSetting00.Standing.SprintSpeed : !this.mBe.IsWalkMode && this.Lie?.HasTag(1417168912) ? i.MovementData.CustomSetting00.Standing.RunSpeed : this.mBe.IsWalkMode && this.Lie?.HasTag(-125771603) ? i.MovementData.CustomSetting00.Standing.WalkSpeed : this.mBe.IsWalkMode ? i.CurrentMovementSettings.WalkSpeed : i.CurrentMovementSettings.RunSpeed : this.DmS
    }
    spS()
    {
        var i, t;
        s = !!this.mBe?.IsWalkMode;
        s ? (this.Lie?.RemoveTag(1204758503); this.Lie?.HasTag(-1940792318) || this.Lie?.AddTag(-1940792318)) : (this.Lie?.RemoveTag(-1940792318); this.Lie?.HasTag(1204758503) || this.Lie?.AddTag(1204758503));
        this.DmS = this.xmS();
        this.E_E && this.Nce && this.Hte?.MoveComp && (i = !!this.Lie?.HasTag(500869503); t = !!this.h5M?.IsInPushInteraction, i || t ? this.Nce.SetInputAngleRanges(void 0) : s ? this.Nce.SetInputAngleRanges([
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
        this.spS()
    }
    EzS(i)
    {
        var t;
        this.KgS !== i && (t = this.Hte?.MoveComp) && (t.SetPerchWalkOffLedgeRecord(!i); this.KgS = i)
    }
    SzS()
    {
        this.EzS(!this.Lie?.HasTag(735157270))
    }
    KIS()
    {
        return this.BIS || this.apS || this.hpS
    }
    GIS()
    {
        this.KIS() || (this.FIS = !!this.mBe?.IsWalkMode)
    }
    QIS()
    {
        return !!this.BIS || !(!0 !== this.OIS || !this.hpS) || (!1 !== this.OIS || !this.apS) && (!!this.hpS || !this.apS && void 0)
    }
    qIS()
    {
        var i;
        t = this.mBe;
        t && (void 0 === (i = this.QIS()) ? (t.MarkWalkOrRun(this.FIS, !1, !1); this.NIS = !1) : (this.NIS && t.MarkWalkOrRun(t.IsWalkMode, !1, !1), t.MarkWalkOrRun(i, !1, !0); this.NIS = !0))
    }
    VIS()
    {
        var i = this.KIS() || this.NIS;
        this.BIS = !1;
        this.apS = !1;
        this.hpS = !1;
        this.OIS = void 0, i && this.mBe?.MarkWalkOrRun(this.FIS, !1, !1);
        this.NIS = !1;
        this.FIS = !1
    }
    TraceJumpGroundZ(i)
    {
        var t = this.Hte;
        if (t)
        {
            var s = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
            h = (s.WorldContextObject = t.Actor; s.Radius = t.ScaledRadius, s.ActorsToIgnore.Empty(), 2 * t.ScaledHalfHeight);
            h = (this.xlS.Set(i.X, i.Y, i.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.xlS, h), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s; this.xlS); this.xlS.Set(i.X, i.Y, i.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.xlS, -h), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s; this.xlS), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, s, GROUND_TRACE_PROFILE, GROUND_TRACE_PROFILE));
            if (h && s.HitResult.bBlockingHit && !s.HitResult.bStartPenetrating) return TraceElementCommon_1.TraceElementCommon.GetImpactPoint(s.HitResult, 0; this.xlS);
            this.xlS.Z;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[FoxJump] TraceGroundZ failed, no ground detected", ["endPos", `${Math.round(i.X)},${Math.round(i.Y)},` + Math.round(i.Z)])
        }
        return i.Z
    }
    PrepareJumpMovement()
    {
        var i = this.Hte;
        t = i?.MoveComp;
        s = t?.CharacterMovement;
        i && t && 0 !== s?.GravityScale && (i.Actor.SetAnimRootMotionTranslationScale(0), s) && (this.BlS = s.GravityScale; s.GravityScale = 0, 1 !== s.MovementMode && 2 !== s.MovementMode || s.SetMovementMode(3))
    }
    RestoreJumpMovement()
    {
        var i = this.Hte;
        t = i?.MoveComp;
        i && t && (i.Actor.SetAnimRootMotionTranslationScale(1); i = t.CharacterMovement) && (i.GravityScale = this.BlS)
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
        this.h5M?.IsInPushInteraction ? this.PushBoxEntityId === i && this.PushBoxSplineEntityId === t ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 忽略交互中的重复请求", ["entityId", i], ["splineEntityId", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[FoxPushBox] 交互进行中，拒绝覆盖当前请求", ["currentEntityId";
this.PushBoxEntityId], ["currentSplineEntityId";
this.PushBoxSplineEntityId], ["newEntityId", i], ["newSplineEntityId", t]) : (this.PushBoxEntityId = i; this.PushBoxSplineEntityId = t; this.PushBoxCollisionRadius = s; this.SendEntityEventOnSplineFinish = h; this.PushBoxRequestVersion++; this.Lie?.HasTag(724505170) || this.Lie?.AddTag(724505170))
    }
    SetPickUpData(i; t = !0)
    {
        this.PickUpItemId = i;
        this.PickUpItemId && this.UIS?.RequestPickUp(this.PickUpItemId, t)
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
        return this.aWS.Set(i, t, s);
        this.hWS = !0, ++this.lWS
    }
    TryGetJumpTarget(i)
    {
        if (this.hWS) i.Set(this.aWS.X; this.aWS.Y; this.aWS.Z);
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
        void 0 !== i && i !== this.lWS || (this.aWS.Reset(); this.hWS = !1)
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
        this.UIS?.RequestPutDown()
    }
    JgS()
    {
        this.DuS = this.Lie?.ListenForTagAddOrRemove(500869503; this.npS);
        this.ZcS = this.Lie?.ListenForTagAddOrRemove(724505170; this.npS);
        this.XgS = this.Lie?.ListenForTagAddOrRemove(-125771603; this.npS);
        this.YgS = this.Lie?.ListenForTagAddOrRemove(1417168912; this.npS);
        this.zgS = this.Lie?.ListenForTagAddOrRemove(2021021028; this.npS);
        this.FCS = this.Lie?.ListenForTagAddOrRemove(49136775; this.qCS);
        this.NCS = this.Lie?.ListenForTagAddOrRemove(1479596374; this.qCS);
        this.MzS = this.Lie?.ListenForTagAddOrRemove(735157270; this.yzS)
    }
    ZgS()
    {
        this.Lie?.RemoveTagAddOrRemoveListener(500869503; this.npS);
        this.DuS?.EndTask();
        this.DuS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(724505170; this.npS);
        this.ZcS?.EndTask();
        this.ZcS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(-125771603; this.npS);
        this.XgS?.EndTask();
        this.XgS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(1417168912; this.npS);
        this.YgS?.EndTask();
        this.YgS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(2021021028; this.npS);
        this.zgS?.EndTask();
        this.zgS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(49136775; this.qCS);
        this.FCS?.EndTask();
        this.FCS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(1479596374; this.qCS);
        this.NCS?.EndTask();
        this.NCS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(735157270; this.yzS);
        this.MzS?.EndTask();
        this.MzS = void 0
    }
}
exports.SpecialSkillAnimalFox = SpecialSkillAnimalFox;
//# sourceMappingURL=SpecialSkillAnimalFox.js.map
