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
        this.TwM = !0;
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
        this.loS = (i, t) =>
        {
            i = 1479596374 === i;
            t ? (this.L1S(), i ? this.OoS = !0 : this.qoS = !0; this.w1S = i) : (i ? this.OoS = !1 : this.qoS = !1; this.w1S === i && (this.OoS ? this.w1S = !0 : this.qoS ? this.w1S = !1 : this.w1S = void 0));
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
        var i = this.GetOwnerEntity();
        this.Lie = i.GetComponent(225);
        this.Hte = i.GetComponent(3);
        this.Nce = i.GetComponent(70);
        this.mBe = i.GetComponent(193);
        this.oRe = i.GetComponent(195);
        i.GetComponent(45)?.SetDisableTurnToInputDir(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "SpecialSkillAnimalFox");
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
    OnEnable()
    {
        super.OnEnable();
        this.TwM = !0;
        this.GoS()
    }
    OnDisable()
    {
        this.TwM = !1;
        this.Nce?.SetInputAngleRanges(void 0), super.OnDisable()
    }
    OnEnd()
    {
        this.TwM = !1;
        this.Nce?.SetInputAngleRanges(void 0);
        this.Nce?.SetMoveInputOuterRingEnabled(!1);
        var i = this.GetOwnerEntity();
        this.z_M?.ForceStop();
        this.E1S?.Clear(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeWalkOrRun; this.EtS);
        this.KiS();
        this.Lie?.RemoveTag(-1940792318);
        this.Lie?.RemoveTag(1204758503);
        i.GetComponent(45)?.SetDisableTurnToInputDir(!1);
        this.oRS(!1);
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
    OnTick(i)
    {
        super.OnTick(i);
        this.ItS();
        this.doS();
        this.U1S()
    }
    moS()
    {
        var i = this.Hte?.MoveComp?.CharacterMovement;
        return i ? (i = i.Velocity; i = Math.sqrt(i.X * i.X + i.Y * i.Y + i.Z * i.Z); i = MathUtils_1.MathUtils.Clamp(i / EDGE_SPEED_THRESHOLD, 0, 1), EDGE_CHECK_INTERVAL_MAX + (EDGE_CHECK_INTERVAL_MIN - EDGE_CHECK_INTERVAL_MAX) * i) : EDGE_CHECK_INTERVAL_MAX
    }
    goS()
    {
        var i = this.Hte?.MoveComp?.CharacterMovement;
        return !i || 1 !== i.MovementMode || !!this.HasJumpTarget || !!this.z_M?.IsInPushInteraction
    }
    doS()
    {
        if (this.goS()) this.foS();
        this.aoS = 0;
        else if (this.aoS += Time_1.Time.DeltaTimeSeconds, !(this.aoS < this.moS()))
        {
            this.aoS = 0;
            var i = this.Hte;
            if (i)
            {
                var t = i.ActorForwardProxy;
                s = i.ActorLocationProxy;
                h = 2 * i.ScaledRadius;
                e = i.ScaledRadius;
                o = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
                s = (o.WorldContextObject = i.Actor; o.Radius = .5 * e, o.ActorsToIgnore.Empty(); this.ooS.Set(s.X + t.X * h, s.Y + t.Y * h, s.Z + t.Z * h); this.noS.DeepCopy(this.ooS), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.noS, e - this.eRS), TraceElementCommon_1.TraceElementCommon.SetStartLocation(o; this.ooS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o; this.noS), TraceElementCommon_1.TraceElementCommon.SphereTrace(o, EDGE_TRACE_PROFILE));
                if (!s || !o.HitResult.bBlockingHit)
                {
                    this.noS.Set(this.ooS.X + t.X * this.JTS; this.ooS.Y + t.Y * this.JTS; this.ooS.Z + t.Z * this.JTS), GravityUtils_1.GravityUtils.AddZnInGravityForActor(i; this.noS, -this.ZTS), TraceElementCommon_1.TraceElementCommon.SetStartLocation(o; this.ooS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(o; this.noS);
                    h = TraceElementCommon_1.TraceElementCommon.SphereTrace(o, EDGE_TRACE_PROFILE);
                    e = o.HitResult;
                    if (h && e.bBlockingHit && !e.bStartPenetrating)
                    {
                        TraceElementCommon_1.TraceElementCommon.GetImpactNormal(e, 0; this.soS);
                        s = i.MoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy;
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
        var i = this.Hte?.MoveComp?.CharacterMovement;
        return i ? (i = i.Velocity; i = Math.sqrt(i.X * i.X + i.Y * i.Y + i.Z * i.Z); i = MathUtils_1.MathUtils.Clamp(i / MECHANISM_SPEED_THRESHOLD, 0, 1), MECHANISM_CHECK_INTERVAL_MAX + (MECHANISM_CHECK_INTERVAL_MIN - MECHANISM_CHECK_INTERVAL_MAX) * i) : MECHANISM_CHECK_INTERVAL_MAX
    }
    U1S()
    {
        var t = this.Hte?.MoveComp?.CharacterMovement;
        if (!t || 1 !== t.MovementMode && !this.T1S) this.I1S = 0;
        else if (this.I1S += Time_1.Time.DeltaTimeSeconds, !(this.I1S < this.x1S()))
        {
            this.I1S = 0;
            t = this.Hte;
            if (t)
            {
                t = t.ActorLocationProxy;
                ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(t, MECHANISM_DETECT_DISTANCE, 15; this.R1S);
                let i = !1;
                for (const s of this.R1S)
                    if (s.Entity?.Valid && s.Entity.Active)
                        if ("CanBeInteractedByFox" === s.Entity.GetComponent(0)?.GetBaseInfo()?.Category?.MechanismType)
                        {
                            i = !0;
                            break
                        } i && !this.T1S ? this.B1S() : !i && this.T1S && this.k1S()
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
            var t = this.Nce ? this.Nce.GetWorldMoveDirectionCache() : this.Hte.InputDirectProxy;
            if (t.IsNearlyZero() || this.oRe?.MainAnimInstance?.HasKuroRootMotionAnim()) 1 !== this.StS && (this.StS = 1; this.Hte.MoveComp.SetOverrideMaxSpeed(this.MtS));
            else
            {
                var s = this.Hte.ActorForwardProxy;
                h = this.Hte.MoveComp.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                s = Math.abs(MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(s, t, h));
                let i = 0;
                (i = s <= SPEED_REDUCE_ANGLE_THRESHOLD ? 1 : (t = (s - SPEED_REDUCE_ANGLE_THRESHOLD) / (180 - SPEED_REDUCE_ANGLE_THRESHOLD), 1 - (1 - SPEED_REDUCE_MIN_RATIO) * MathUtils_1.MathUtils.Clamp(t, 0, 1))) < this.StS ? this.StS = i : this.StS = MathUtils_1.MathUtils.InterpTo(this.StS, i, Time_1.Time.DeltaTimeSeconds, SPEED_REDUCE_INTERP_SPEED), 1 <= this.StS ? (this.StS = 1; this.Hte.MoveComp.SetOverrideMaxSpeed(this.MtS)) : (this.Hte.MoveComp.SetOverrideMaxSpeed(this.MtS * this.StS), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxSetMaxSpeed]", ["BaseMaxSpeed";
this.MtS], ["SpeedRatioByAngle";
this.StS], ["angleDeg", s]))
            }
        }
    }
    TtS()
    {
        var i = this.Hte?.MoveComp;
        return i?.MovementData && i.CurrentMovementSettings && this.mBe ? !this.mBe.IsWalkMode && this.Lie?.HasTag(2021021028) ? i.MovementData.CustomSetting00.Standing.SprintSpeed : !this.mBe.IsWalkMode && this.Lie?.HasTag(1417168912) ? i.MovementData.CustomSetting00.Standing.RunSpeed : this.mBe.IsWalkMode && this.Lie?.HasTag(-125771603) ? i.MovementData.CustomSetting00.Standing.WalkSpeed : this.mBe.IsWalkMode ? i.CurrentMovementSettings.WalkSpeed : i.CurrentMovementSettings.RunSpeed : this.MtS
    }
    GoS()
    {
        var i, t;
        s = !!this.mBe?.IsWalkMode;
        s ? (this.Lie?.RemoveTag(1204758503); this.Lie?.HasTag(-1940792318) || this.Lie?.AddTag(-1940792318)) : (this.Lie?.RemoveTag(-1940792318); this.Lie?.HasTag(1204758503) || this.Lie?.AddTag(1204758503));
        this.MtS = this.TtS();
        this.TwM && this.Nce && this.Hte?.MoveComp && (i = !!this.Lie?.HasTag(500869503); t = !!this.z_M?.IsInPushInteraction, i || t ? this.Nce.SetInputAngleRanges(void 0) : s ? this.Nce.SetInputAngleRanges([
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
        this.GoS()
    }
    oRS(i)
    {
        var t;
        this.NiS !== i && (t = this.Hte?.MoveComp) && (t.SetPerchWalkOffLedgeRecord(!i); this.NiS = i)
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
        var i;
        t = this.mBe;
        t && (void 0 === (i = this.O1S()) ? (t.MarkWalkOrRun(this.P1S, !1, !1); this.D1S = !1) : (this.D1S && t.MarkWalkOrRun(t.IsWalkMode, !1, !1), t.MarkWalkOrRun(i, !1, !0); this.D1S = !0))
    }
    A1S()
    {
        var i = this.G1S() || this.D1S;
        this.T1S = !1;
        this.qoS = !1;
        this.OoS = !1;
        this.w1S = void 0, i && this.mBe?.MarkWalkOrRun(this.P1S, !1, !1);
        this.D1S = !1;
        this.P1S = !1
    }
    TraceJumpGroundZ(i)
    {
        var t = this.Hte;
        if (t)
        {
            var s = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
            h = (s.WorldContextObject = t.Actor; s.Radius = t.ScaledRadius, s.ActorsToIgnore.Empty(), 2 * t.ScaledHalfHeight);
            h = (this.OXy.Set(i.X, i.Y, i.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.OXy, h), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s; this.OXy); this.OXy.Set(i.X, i.Y, i.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t; this.OXy, -h), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s; this.OXy), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor.CapsuleComponent, s, GROUND_TRACE_PROFILE, GROUND_TRACE_PROFILE));
            if (h && s.HitResult.bBlockingHit && !s.HitResult.bStartPenetrating) return TraceElementCommon_1.TraceElementCommon.GetImpactPoint(s.HitResult, 0; this.OXy);
            this.OXy.Z;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[FoxJump] TraceGroundZ failed, no ground detected", ["endPos", `${Math.round(i.X)},${Math.round(i.Y)},` + Math.round(i.Z)])
        }
        return i.Z
    }
    PrepareJumpMovement()
    {
        var i = this.Hte;
        t = i?.MoveComp;
        s = t?.CharacterMovement;
        i && t && 0 !== s?.GravityScale && (i.Actor.SetAnimRootMotionTranslationScale(0), s) && (this.FXy = s.GravityScale; s.GravityScale = 0, 1 !== s.MovementMode && 2 !== s.MovementMode || s.SetMovementMode(3))
    }
    RestoreJumpMovement()
    {
        var i = this.Hte;
        t = i?.MoveComp;
        i && t && (i.Actor.SetAnimRootMotionTranslationScale(1); i = t.CharacterMovement) && (i.GravityScale = this.FXy)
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
        this.z_M?.IsInPushInteraction ? this.PushBoxEntityId === i && this.PushBoxSplineEntityId === t ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxPushBox] 忽略交互中的重复请求", ["entityId", i], ["splineEntityId", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 43, "[FoxPushBox] 交互进行中，拒绝覆盖当前请求", ["currentEntityId";
this.PushBoxEntityId], ["currentSplineEntityId";
this.PushBoxSplineEntityId], ["newEntityId", i], ["newSplineEntityId", t]) : (this.PushBoxEntityId = i; this.PushBoxSplineEntityId = t; this.PushBoxCollisionRadius = s; this.SendEntityEventOnSplineFinish = h; this.PushBoxRequestVersion++; this.Lie?.HasTag(724505170) || this.Lie?.AddTag(724505170))
    }
    SetPickUpData(i; t = !0)
    {
        this.PickUpItemId = i;
        this.PickUpItemId && this.E1S?.RequestPickUp(this.PickUpItemId, t)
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
        return this.aTS.Set(i, t, s);
        this.hTS = !0, ++this.lTS
    }
    TryGetJumpTarget(i)
    {
        if (this.hTS) i.Set(this.aTS.X; this.aTS.Y; this.aTS.Z);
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
        void 0 !== i && i !== this.lTS || (this.aTS.Reset(); this.hTS = !1)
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
