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
        this.NiS = !1;
        this.Lie = void 0;
        this.Hte = void 0;
        this.Nce = void 0;
        this.mBe = void 0;
        this.oRe = void 0;
        this.E1S = void 0;
        this.z_M = void 0;
        this.JTS = EDGE_TRACE_FORWARD_DEFAULT;
        this.ZTS = EDGE_TRACE_DOWN_DEFAULT;
        this.eRS = EDGE_CLIFF_CHECK_DEPTH_DEFAULT;
        this.ooS = Vector_1.Vector.Create();
        this.noS = Vector_1.Vector.Create();
        this.soS = Vector_1.Vector.Create();
        this.EdgeLandingPoint = Vector_1.Vector.Create();
        this.aoS = 0;
        this.HasEdgeJumpTarget = !1;
        this.I1S = 0;
        this.T1S = !1;
        this.R1S = [];
        this.StS = 1;
        this.MtS = 0;
        this.koS = () =>
        {
            this.GoS()
        };
        this.EtS = () =>
        {
            this.GoS()
        };
        this.tRS = () =>
        {
            this.iRS()
        };
        this.loS = (t, i) =>
        {
            t = 1479596374 === t;
            i ? (this.L1S(), t ? this.OoS = !0 : this.qoS = !0; this.w1S = t) : (t ? this.OoS = !1 : this.qoS = !1; this.w1S === t && (this.OoS ? this.w1S = !0 : this.qoS ? this.w1S = !1 : this.w1S = void 0));
            this.b1S()
        };
        this.OXy = Vector_1.Vector.Create();
        this.FXy = DEFAULT_GRAVITY_SCALE;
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
        this.aTS = Vector_1.Vector.Create();
        this.hTS = !1;
        this.lTS = 0;
        this.VJy = void 0;
        this.HiS = void 0;
        this.jiS = void 0;
        this.$iS = void 0;
        this.qZy = void 0;
        this.uoS = void 0;
        this.coS = void 0;
        this.rRS = void 0;
        this.qoS = !1;
        this.OoS = !1;
        this.w1S = void 0;
        this.P1S = !1;
        this.D1S = !1
    }
    OnStart()
    {
        this.JTS = CommonParamById_1.configCommonParamById.GetIntConfig("HULI_EDGE_TRACE_FORWARD") ?? EDGE_TRACE_FORWARD_DEFAULT;
        this.ZTS = CommonParamById_1.configCommonParamById.GetIntConfig("HULI_EDGE_TRACE_DOWN") ?? EDGE_TRACE_DOWN_DEFAULT;
        this.eRS = CommonParamById_1.configCommonParamById.GetIntConfig("HULI_EDGE_CLIFF_CHECK_DEPYH") ?? EDGE_CLIFF_CHECK_DEPTH_DEFAULT;
        var t = this.GetOwnerEntity();
        this.Lie = t.GetComponent(225);
        this.Hte = t.GetComponent(3);
        this.Nce = t.GetComponent(70);
        this.mBe = t.GetComponent(193);
        this.oRe = t.GetComponent(195);
        t.GetComponent(45)?.SetDisableTurnToInputDir(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "SpecialSkillAnimalFox");
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxJumpHeight_1.CodeAnimNotifyFoxJumpHeight.EventName, new CodeAnimNotifyFoxJumpHeight_1.CodeAnimNotifyFoxJumpHeight(this));
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxTurnToTarget_1.CodeAnimNotifyFoxTurnToTarget.EventName, new CodeAnimNotifyFoxTurnToTarget_1.CodeAnimNotifyFoxTurnToTarget(this));
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxJumpHorizontal_1.CodeAnimNotifyFoxJumpHorizontal.EventName, new CodeAnimNotifyFoxJumpHorizontal_1.CodeAnimNotifyFoxJumpHorizontal(this));
        this.E1S = new CodeAnimNotifyFoxPickUp_1.CodeAnimNotifyFoxPickUp(this);
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxPickUp_1.CodeAnimNotifyFoxPickUp.EventName; this.E1S);
        this.RegisterCodeAnimNotify(CodeAnimNotifyFoxJumpCurve_1.CodeAnimNotifyFoxJumpCurve.EventName, new CodeAnimNotifyFoxJumpCurve_1.CodeAnimNotifyFoxJumpCurve(this));
        this.RegisterCodeFunction(CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle.FunctionName, new CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle(this));
        this.z_M = new CodeFunctionAnimalFoxPushBox_1.CodeFunctionAnimalFoxPushBox(this);
        this.RegisterCodeFunction(CodeFunctionAnimalFoxPushBox_1.CodeFunctionAnimalFoxPushBox.FunctionName; this.z_M);
        this.RegisterCodeFunction(CodeFunctionAnimalFoxSetJumpTarget_1.CodeFunctionAnimalFoxSetJumpTarget.FunctionName, new CodeFunctionAnimalFoxSetJumpTarget_1.CodeFunctionAnimalFoxSetJumpTarget(this));
        this.RegisterCodeFunction(CodeFunctionAnimalFoxGetJumpTarget_1.CodeFunctionAnimalFoxGetJumpTarget.FunctionName, new CodeFunctionAnimalFoxGetJumpTarget_1.CodeFunctionAnimalFoxGetJumpTarget(this));
        this.RegisterCodeFunction(CodeFunctionAnimalFoxTrySwitchWalkRun_1.CodeFunctionAnimalFoxTrySwitchWalkRun.FunctionName, new CodeFunctionAnimalFoxTrySwitchWalkRun_1.CodeFunctionAnimalFoxTrySwitchWalkRun(this));
        this.WiS(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeWalkOrRun; this.EtS);
        this.Nce?.SetMoveInputOuterRingEnabled(!0)
    }
    OnActivate()
    {
        this.iRS();
        this.GoS()
    }
    OnEnd()
    {
        this.Nce?.SetMoveInputOuterRingEnabled(!1);
        var t = this.GetOwnerEntity();
        this.z_M?.ForceStop(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeWalkOrRun; this.EtS);
        this.KiS();
        this.Lie?.RemoveTag(-1940792318);
        this.Lie?.RemoveTag(1204758503);
        t.GetComponent(45)?.SetDisableTurnToInputDir(!1);
        this.oRS(!1);
        this.Hte?.MoveComp?.SetInputAngleRanges(void 0);
        this.Hte?.MoveComp?.ResetOverrideMaxSpeed();
        this.StS = 1;
        this.MtS = 0;
        this.A1S();
        this.I1S = 0;
        this.aoS = 0;
        this.ClearTemporaryJumpTarget();
        this.HasEdgeJumpTarget = !1;
        this.Lie?.RemoveTag(1702243879)
    }
    OnTick(t)
    {
        super.OnTick(t);
        this.ItS();
        this.doS();
        this.U1S()
    }
    moS()
    {
        var t = this.Hte?.MoveComp?.CharacterMovement;
        return t ? (t = t.Velocity; t = Math.sqrt(t.X * t.X + t.Y * t.Y + t.Z * t.Z); t = MathUtils_1.MathUtils.Clamp(t / EDGE_SPEED_THRESHOLD, 0, 1), EDGE_CHECK_INTERVAL_MAX + (EDGE_CHECK_INTERVAL_MIN - EDGE_CHECK_INTERVAL_MAX) * t) : EDGE_CHECK_INTERVAL_MAX
    }
    goS()
    {
        var t = this.Hte?.MoveComp?.CharacterMovement;
        return !t || 1 !== t.MovementMode || !!this.HasJumpTarget || !!this.z_M?.IsInPushInteraction
    }
    doS()
    {
        if (this.goS()) this.foS();
        this.aoS = 0;
        else if (this.aoS += Time_1.Time.DeltaTimeSeconds, !(this.aoS < this.moS()))
        {
            this.aoS = 0;
            var t = this.Hte;
            if (t)
            {
                var i = t.ActorForwardProxy;
                s = t.ActorLocationProxy;
                h = 2 * t.ScaledRadius;
                e = t.ScaledRadius;
                o = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
                s = (o.WorldContextObject = t.Actor; o.Radius = .5 * e, o.ActorsToIgnore.Empty(); this.ooS.Set(s.X + i.X * h, s.Y + i.Y * h, s.Z + i.Z * h); this.noS.DeepCopy(this.ooS), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.noS, e - this.eRS), TraceElementCommon_1.TraceElementCommon.SetStartLocation(o; this.ooS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o; this.noS), TraceElementCommon_1.TraceElementCommon.SphereTrace(o, EDGE_TRACE_PROFILE));
                if (!s || !o.HitResult.bBlockingHit)
                {
                    this.noS.Set(this.ooS.X + i.X * this.JTS; this.ooS.Y + i.Y * this.JTS; this.ooS.Z + i.Z * this.JTS), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.noS, -this.ZTS), TraceElementCommon_1.TraceElementCommon.SetStartLocation(o; this.ooS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o; this.noS);
                    h = TraceElementCommon_1.TraceElementCommon.SphereTrace(o, EDGE_TRACE_PROFILE);
                    e = o.HitResult;
                    if (h && e.bBlockingHit && !e.bStartPenetrating)
                    {
                        TraceElementCommon_1.TraceElementCommon.GetImpactNormal(e, 0; this.soS);
                        s = t.MoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                        if (this.soS.DotProduct(s) >= EDGE_NORMAL_COS_THRESHOLD) return TraceElementCommon_1.TraceElementCommon.GetHitLocation(e, 0; this.EdgeLandingPoint), void this.CoS()
                    }
                }
                this.foS()
            }
        }
    }
    CoS()
    {
        this.HasEdgeJumpTarget = !0;
        this.Lie?.HasTag(1702243879) || this.Lie?.AddTag(1702243879)
    }
    foS()
    {
        this.HasEdgeJumpTarget = !1;
        this.Lie?.HasTag(1702243879) && this.Lie.RemoveTag(1702243879)
    }
    x1S()
    {
        var t = this.Hte?.MoveComp?.CharacterMovement;
        return t ? (t = t.Velocity; t = Math.sqrt(t.X * t.X + t.Y * t.Y + t.Z * t.Z); t = MathUtils_1.MathUtils.Clamp(t / MECHANISM_SPEED_THRESHOLD, 0, 1), MECHANISM_CHECK_INTERVAL_MAX + (MECHANISM_CHECK_INTERVAL_MIN - MECHANISM_CHECK_INTERVAL_MAX) * t) : MECHANISM_CHECK_INTERVAL_MAX
    }
    U1S()
    {
        var i = this.Hte?.MoveComp?.CharacterMovement;
        if (!i || 1 !== i.MovementMode && !this.T1S) this.I1S = 0;
        else if (this.I1S += Time_1.Time.DeltaTimeSeconds, !(this.I1S < this.x1S()))
        {
            this.I1S = 0;
            i = this.Hte;
            if (i)
            {
                i = i.ActorLocationProxy;
                ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(i, MECHANISM_DETECT_DISTANCE, 15; this.R1S);
                let t = !1;
                for (const s of this.R1S)
                    if (s.Entity?.Valid && s.Entity.Active)
                        if ("CanBeInteractedByFox" === s.Entity.GetComponent(0)?.GetBaseInfo()?.Category?.MechanismType)
                        {
                            t = !0;
                            break
                        } t && !this.T1S ? this.B1S() : !t && this.T1S && this.k1S()
            }
        }
    }
    B1S()
    {
        this.L1S();
        this.T1S = !0;
        this.b1S()
    }
    k1S()
    {
        this.T1S = !1;
        this.b1S()
    }
    ItS()
    {
        if (this.Hte?.MoveComp)
        {
            var i = this.Nce ? this.Nce.GetWorldMoveDirectionCache() : this.Hte.InputDirectProxy;
            if (i.IsNearlyZero() || this.oRe?.MainAnimInstance?.HasKuroRootMotionAnim()) 1 !== this.StS && (this.StS = 1; this.Hte.MoveComp.SetOverrideMaxSpeed(this.MtS));
            else
            {
                var s = this.Hte.ActorForwardProxy;
                h = this.Hte.MoveComp.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                s = Math.abs(MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(s, i, h));
                let t = 0;
                (t = s <= SPEED_REDUCE_ANGLE_THRESHOLD ? 1 : (i = (s - SPEED_REDUCE_ANGLE_THRESHOLD) / (180 - SPEED_REDUCE_ANGLE_THRESHOLD), 1 - (1 - SPEED_REDUCE_MIN_RATIO) * MathUtils_1.MathUtils.Clamp(i, 0, 1))) < this.StS ? this.StS = t : this.StS = MathUtils_1.MathUtils.InterpTo(this.StS, t, Time_1.Time.DeltaTimeSeconds, SPEED_REDUCE_INTERP_SPEED), 1 <= this.StS ? (this.StS = 1; this.Hte.MoveComp.SetOverrideMaxSpeed(this.MtS)) : (this.Hte.MoveComp.SetOverrideMaxSpeed(this.MtS * this.StS), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxSetMaxSpeed]", ["BaseMaxSpeed";
this.MtS], ["SpeedRatioByAngle";
this.StS], ["angleDeg", s]))
            }
        }
    }
    TtS()
    {
        var t = this.Hte?.MoveComp;
        return t?.MovementData && t.CurrentMovementSettings && this.mBe ? !this.mBe.IsWalkMode && this.Lie?.HasTag(2021021028) ? t.MovementData.CustomSetting00.Standing.SprintSpeed : !this.mBe.IsWalkMode && this.Lie?.HasTag(1417168912) ? t.MovementData.CustomSetting00.Standing.RunSpeed : this.mBe.IsWalkMode && this.Lie?.HasTag(-125771603) ? t.MovementData.CustomSetting00.Standing.WalkSpeed : this.mBe.IsWalkMode ? t.CurrentMovementSettings.WalkSpeed : t.CurrentMovementSettings.RunSpeed : this.MtS
    }
    GoS()
    {
        var t, i;
        s = !!this.mBe?.IsWalkMode;
        s ? (this.Lie?.RemoveTag(1204758503); this.Lie?.HasTag(-1940792318) || this.Lie?.AddTag(-1940792318)) : (this.Lie?.RemoveTag(-1940792318); this.Lie?.HasTag(1204758503) || this.Lie?.AddTag(1204758503));
        this.MtS = this.TtS();
        this.Hte?.MoveComp && (t = !!this.Lie?.HasTag(500869503); i = !!this.z_M?.IsInPushInteraction, t || i ? this.Hte.MoveComp.SetInputAngleRanges(void 0) : s ? this.Hte.MoveComp.SetInputAngleRanges([
        {
            PassRange: [0, 360],
            ClampRange: [285, 75]
        }]) : (this.Hte.MoveComp.ResetTurnRate(); this.Hte.MoveComp.SetInputAngleRanges([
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
        this.GoS()
    }
    oRS(t)
    {
        var i;
        this.NiS !== t && (i = this.Hte?.MoveComp) && (i.SetPerchWalkOffLedgeRecord(!t); this.NiS = t)
    }
    iRS()
    {
        this.oRS(!this.Lie?.HasTag(735157270))
    }
    G1S()
    {
        return this.T1S || this.qoS || this.OoS
    }
    L1S()
    {
        this.G1S() || (this.P1S = !!this.mBe?.IsWalkMode)
    }
    O1S()
    {
        return !!this.T1S || !(!0 !== this.w1S || !this.OoS) || (!1 !== this.w1S || !this.qoS) && (!!this.OoS || !this.qoS && void 0)
    }
    b1S()
    {
        var t;
        i = this.mBe;
        i && (void 0 === (t = this.O1S()) ? (i.MarkWalkOrRun(this.P1S, !1, !1); this.D1S = !1) : (this.D1S && i.MarkWalkOrRun(i.IsWalkMode, !1, !1), i.MarkWalkOrRun(t, !1, !0); this.D1S = !0))
    }
    A1S()
    {
        var t = this.G1S() || this.D1S;
        this.T1S = !1;
        this.qoS = !1;
        this.OoS = !1;
        this.w1S = void 0, t && this.mBe?.MarkWalkOrRun(this.P1S, !1, !1);
        this.D1S = !1;
        this.P1S = !1
    }
    TraceJumpGroundZ(t)
    {
        var i = this.Hte;
        if (i)
        {
            var s = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
            h = (s.WorldContextObject = i.Actor; s.Radius = i.ScaledRadius, s.ActorsToIgnore.Empty(), 2 * i.ScaledHalfHeight);
            h = (this.OXy.Set(t.X, t.Y, t.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.OXy, h), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s; this.OXy); this.OXy.Set(t.X, t.Y, t.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.OXy, -h), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s; this.OXy), TraceElementCommon_1.TraceElementCommon.ShapeTrace(i.Actor.CapsuleComponent, s, GROUND_TRACE_PROFILE, GROUND_TRACE_PROFILE));
            if (h && s.HitResult.bBlockingHit && !s.HitResult.bStartPenetrating) return TraceElementCommon_1.TraceElementCommon.GetImpactPoint(s.HitResult, 0; this.OXy);
            this.OXy.Z;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[FoxJump] TraceGroundZ failed, no ground detected", ["endPos", `${Math.round(t.X)},${Math.round(t.Y)},` + Math.round(t.Z)])
        }
        return t.Z
    }
    PrepareJumpMovement()
    {
        var t = this.Hte;
        i = t?.MoveComp;
        s = i?.CharacterMovement;
        t && i && 0 !== s?.GravityScale && (t.Actor.SetAnimRootMotionTranslationScale(0), s) && (this.FXy = s.GravityScale; s.GravityScale = 0, 1 !== s.MovementMode && 2 !== s.MovementMode || s.SetMovementMode(3))
    }
    RestoreJumpMovement()
    {
        var t = this.Hte;
        i = t?.MoveComp;
        t && i && (t.Actor.SetAnimRootMotionTranslationScale(1); t = i.CharacterMovement) && (t.GravityScale = this.FXy)
    }
    DoJumpLand()
    {
        this.RestoreJumpMovement();
        this.ClearJumpTarget();
        var t = this.Hte?.MoveComp;
        t && (t = t.CharacterMovement) && t.SetMovementMode(1)
    }
    SetPushBoxData(t, i, s, h)
    {
        this.z_M?.IsInPushInteraction ? this.PushBoxEntityId === t && this.PushBoxSplineEntityId === i ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 忽略交互中的重复请求", ["entityId", t], ["splineEntityId", i]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[FoxPushBox] 交互进行中，拒绝覆盖当前请求", ["currentEntityId";
this.PushBoxEntityId], ["currentSplineEntityId";
this.PushBoxSplineEntityId], ["newEntityId", t], ["newSplineEntityId", i]) : (this.PushBoxEntityId = t; this.PushBoxSplineEntityId = i; this.PushBoxCollisionRadius = s; this.SendEntityEventOnSplineFinish = h; this.PushBoxRequestVersion++; this.Lie?.HasTag(724505170) || this.Lie?.AddTag(724505170))
    }
    SetPickUpData(t; i = !0)
    {
        this.PickUpItemId = t;
        this.PickUpItemId && this.E1S?.RequestPickUp(this.PickUpItemId, i)
    }
    SetJumpTarget(t)
    {
        this.JumpTarget.DeepCopy(t);
        this.HasJumpTarget = !0
    }
    ClearJumpTarget()
    {
        this.JumpTarget.Reset();
        this.HasJumpTarget = !1
    }
    SetTemporaryJumpTarget(t, i, s)
    {
        return this.aTS.Set(t, i, s);
        this.hTS = !0, ++this.lTS
    }
    TryGetJumpTarget(t)
    {
        if (this.hTS) t.Set(this.aTS.X; this.aTS.Y; this.aTS.Z);
        this.ClearTemporaryJumpTarget();
        else
        {
            if (!this.HasEdgeJumpTarget) return !1;
            t.Set(this.EdgeLandingPoint.X; this.EdgeLandingPoint.Y; this.EdgeLandingPoint.Z)
        }
        return !0
    }
    ClearTemporaryJumpTarget(t)
    {
        void 0 !== t && t !== this.lTS || (this.aTS.Reset(); this.hTS = !1)
    }
    ClearPushBoxData()
    {
        this.PushBoxEntityId = 0;
        this.PushBoxSplineEntityId = 0;
        this.PushBoxCollisionRadius = 0;
        this.SendEntityEventOnSplineFinish = "";
        this.ReversePushSplineEntityId || this.ReversePushSeqEntityId || this.ReversePushSliderTag || this.Lie?.RemoveTag(724505170)
    }
    SetReversePushData(t, i, s, h)
    {
        this.ReversePushSplineEntityId = t;
        this.ReversePushSeqEntityId = i;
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
        this.E1S?.RequestPutDown()
    }
    WiS()
    {
        this.VJy = this.Lie?.ListenForTagAddOrRemove(500869503; this.koS);
        this.qZy = this.Lie?.ListenForTagAddOrRemove(724505170; this.koS);
        this.HiS = this.Lie?.ListenForTagAddOrRemove(-125771603; this.koS);
        this.jiS = this.Lie?.ListenForTagAddOrRemove(1417168912; this.koS);
        this.$iS = this.Lie?.ListenForTagAddOrRemove(2021021028; this.koS);
        this.uoS = this.Lie?.ListenForTagAddOrRemove(49136775; this.loS);
        this.coS = this.Lie?.ListenForTagAddOrRemove(1479596374; this.loS);
        this.rRS = this.Lie?.ListenForTagAddOrRemove(735157270; this.tRS)
    }
    KiS()
    {
        this.Lie?.RemoveTagAddOrRemoveListener(500869503; this.koS);
        this.VJy?.EndTask();
        this.VJy = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(724505170; this.koS);
        this.qZy?.EndTask();
        this.qZy = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(-125771603; this.koS);
        this.HiS?.EndTask();
        this.HiS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(1417168912; this.koS);
        this.jiS?.EndTask();
        this.jiS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(2021021028; this.koS);
        this.$iS?.EndTask();
        this.$iS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(49136775; this.loS);
        this.uoS?.EndTask();
        this.uoS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(1479596374; this.loS);
        this.coS?.EndTask();
        this.coS = void 0;
        this.Lie?.RemoveTagAddOrRemoveListener(735157270; this.tRS);
        this.rRS?.EndTask();
        this.rRS = void 0
    }
}
exports.SpecialSkillAnimalFox = SpecialSkillAnimalFox;
//# sourceMappingURL=SpecialSkillAnimalFox.js.map
