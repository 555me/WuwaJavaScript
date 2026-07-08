"use strict";
var __decorate = this && this.__decorate || function (t, i, s, h)
{
    var e;
    o = arguments.length;
    r = o < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, h);
    else
        for (var n = t.length - 1; 0 <= n; n--)(e = t[n]) && (r = (o < 3 ? e(r) : 3 < o ? e(i, s, r) : e(i, s)) || r);
    return 3 < o && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseSplineMoveComponent = exports.SplineMoveParams = exports.INVALID_TIME_KEY = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
CurveUtils_1 = require("../../../../Core/Utils/Curve/CurveUtils");
PowerCurve3_1 = require("../../../../Core/Utils/Curve/PowerCurve3");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
GravityUtils_1 = require("../../../Utils/GravityUtils");
MAX_OFFSET_INCREASE = 1e5;
HEIGHT_LIMIT = 1e5;
AUTO_PILOT_ROUTE_ID = exports.INVALID_TIME_KEY = -1;
class SplineMoveParams
{
    constructor()
    {
        this.Id = 0;
        this.Config = void 0;
        this.Entity = void 0;
        this.AllowInherit = !1;
        this.MarkInherited = !1;
        this.Spline = void 0;
        this.aHm = 0;
        this.hHm = 0;
        this.Type = "PathLine";
        this.MaxOffsetDist = 0;
        this.OnlyForward = !1;
        this.xbm = !1;
        this.InputLimitAngle = 0;
        this.InputLimitCos = 0;
        this.InputLimitSin = 0;
        this.LayerVerticalLimit = HEIGHT_LIMIT;
        this.AutoExitSplineDist = 0;
        this.UseSplineGravity = !1;
        this.AdjustFacingType = void 0;
        this.ConfigDaPath = void 0;
        this.IsAdaptiveClimbInput = !1;
        this.IsDisableStopAnim = !1;
        this.IsAllowEarlyExitClimb = !1;
        this.AdjustFacingLimit = 0;
        this.AdjustFacingLimitCurve = void 0;
        this.AdjustFacingLimitPitchSin = Math.sin(60 * MathUtils_1.MathUtils.DegToRad);
        this.EdgeLimitCurve = CurveUtils_1.CurveUtils.DefaultLinear;
        this.IsDelayClear = !1;
        this.EarliestLeaveTime = 0;
        this.NeedLimitSoarTransform = !1;
        this.MaxSoarSplineSpeed = 0;
        this.SoarFriction = 0;
        this.SoarSprintLimit = 0;
        this.PredictDist = 2e3;
        this.InputCorrectionBaseAngle = 30;
        this.InputCorrectionCurve = void 0;
        this.AutoDriveStandbyTime = 0;
        this.AutoSprint = !1;
        this.DisableAutoForward = !1;
        this.AutopilotRoute = void 0;
        this.CurrentRouteIndex = 0;
        this.KeyOfAutopilotRoute = new Array
    }
    get CurrentMaxOffset()
    {
        return this.aHm
    }
    set CurrentMaxOffset(t)
    {
        this.aHm = t;
        this.hHm = t * t
    }
    get CurrentMaxOffsetSquared()
    {
        return this.hHm
    }
    get OnlyPositiveMove()
    {
        return this.OnlyForward || this.xbm
    }
    InitBase(t, i, s)
    {
        switch (this.Id = t; this.Config = i; this.Entity = s; this.Type = i.Type; this.MaxOffsetDist = i.MaxOffsetDistance ?? 0; this.OnlyForward = i.IsOneWay ?? !1; this.AutoExitSplineDist = i.AutoExitDistance ?? 0; this.UseSplineGravity = i.DynamicGravity ?? !1; this.LayerVerticalLimit = i.LayerVerticalLimit ?? HEIGHT_LIMIT, i.Type)
        {
            case "RacingTrack":
                this.InputLimitAngle = i.DirectionAngleLimit;
                this.InputLimitCos = Math.cos(this.InputLimitAngle * MathUtils_1.MathUtils.DegToRad);
                this.InputLimitSin = Math.sin(this.InputLimitAngle * MathUtils_1.MathUtils.DegToRad);
                break;
            case "SlideTrack":
                this.InputLimitAngle = i.DirectionAngleLimit;
                this.EdgeLimitCurve = new PowerCurve3_1.PowerCurve3(i.EdgeLimitCurveFactor);
                break;
            case "PathLine":
                if (this.AdjustFacingType = i.FacingConfig?.Type, i.FacingConfig) switch (i.FacingConfig.Type)
                {
                    case 0:
                        this.AdjustFacingLimit = i.FacingConfig.YawOffset ?? 0;
                        break;
                    case 1:
                        this.AdjustFacingLimit = i.FacingConfig.Yaw ?? 0
                }
                this.ConfigDaPath = i.SplineMoveConfigDaPath;
                this.IsAdaptiveClimbInput = i.IsAdaptiveClimbInput ?? !1;
                this.IsDisableStopAnim = i.IsDisableStopAnim ?? !1;
                this.IsAllowEarlyExitClimb = i.IsAllowEarlyExitClimb ?? !1;
                break;
            case "AirPassage":
                var h = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)?.Entity?.GetComponent(298);
                h?.SplineData ? (this.MaxSoarSplineSpeed = h.SplineData.SpeedLimit; this.MaxOffsetDist = h.SplineData.MovableRadius; this.SoarFriction = h.SplineData.Resistance; this.SoarSprintLimit = h.SplineData.SprintSpeedLimit) : (this.MaxSoarSplineSpeed = 3e3; this.SoarFriction = .5; this.SoarSprintLimit = 0);
                this.NeedLimitSoarTransform = !!i.Limit, i.Limit && (this.InputLimitAngle = i.Limit.DirectionAngleLimit; this.EdgeLimitCurve = new PowerCurve3_1.PowerCurve3(i.Limit.EdgeLimitCurveFactor));
                break;
            case "MotorcycleTrack":
                this.MaxOffsetDist <= 0 && (this.MaxOffsetDist = 1);
                this.AdjustFacingLimit = 0 <= i.ForwardAngleLimit ? i.ForwardAngleLimit : 180, void 0 !== i.LongitudinalAngleLimit && (this.AdjustFacingLimitPitchSin = Math.sin(MathUtils_1.MathUtils.DegToRad * i.LongitudinalAngleLimit)), void 0 !== i.CorrectionPredictionDistance ? this.PredictDist = i.CorrectionPredictionDistance : this.PredictDist = 2e3;
                this.InputCorrectionBaseAngle = i.InputCorrectionBaseAngle ?? 30, i.ForwardAngleLimitCurve && (this.AdjustFacingLimitCurve = ResourceSystem_1.ResourceSystem.Load(i.ForwardAngleLimitCurve, UE.CurveFloat));
                this.InputCorrectionCurve = ResourceSystem_1.ResourceSystem.Load(i.InputCorrectionCurve, UE.CurveFloat);
                this.AutoDriveStandbyTime = void 0 !== i.AutomaticDrive?.StandbyTime ? i.AutomaticDrive.StandbyTime : -1;
                this.DisableAutoForward = i.DisableAutoForward ?? !1
        }
        this.CurrentMaxOffset = this.MaxOffsetDist + MAX_OFFSET_INCREASE, "AirPassage" === this.Type ? this.EarliestLeaveTime = Time_1.Time.NowSeconds + 1 : "MotorcycleTrack" === this.Type && this.UseSplineGravity ? this.EarliestLeaveTime = Time_1.Time.NowSeconds + .5 : this.EarliestLeaveTime = Time_1.Time.NowSeconds
    }
    InitByAutoPilotRoute(i, t)
    {
        this.Id = AUTO_PILOT_ROUTE_ID;
        this.Entity = t;
        this.AutopilotRoute = i;
        this.Spline = i.RoadSpline;
        this.Type = "MotorcycleTrack";
        this.CurrentMaxOffset = 0;
        this.UpdateRouteParamsByIndex(0);
        this.CurrentMaxOffset += MAX_OFFSET_INCREASE;
        this.OnlyForward = !1;
        this.xbm = !0;
        this.LayerVerticalLimit = HEIGHT_LIMIT;
        this.AdjustFacingLimit = 180;
        this.AdjustFacingLimitPitchSin = Math.sin(60 * MathUtils_1.MathUtils.DegToRad);
        this.PredictDist = 2e3;
        this.AdjustFacingLimitCurve = void 0;
        this.InputCorrectionCurve = void 0;
        this.EarliestLeaveTime = Time_1.Time.NowSeconds;
        var s = i.RoadSegmentInfos.Num();
        for (let t = 0; t < s;
            ++t)
        {
            var h = i.RoadSegmentInfos.Get(t);
            this.KeyOfAutopilotRoute.push(h.StartKey)
        }
    }
    UpdateParamsByTimeKey(s)
    {
        if (this.AutopilotRoute)
        {
            let t = 0;
            i = this.KeyOfAutopilotRoute.length;
            for (; 1 < i - t;)
            {
                var h = t + i >> 1;
                this.KeyOfAutopilotRoute[h] <= s ? t = h : i = h
            }
            this.UpdateRouteParamsByIndex(t)
        }
    }
    UpdateRouteParamsByIndex(t)
    {
        this.CurrentRouteIndex = t;
        t = this.AutopilotRoute.RoadSegmentInfos.Get(t).RoadInfo;
        this.MaxOffsetDist = t.Width / 2;
        this.AutoSprint = MathUtils_1.MathUtils.IsNearlyEqual(t.PavedRoadConfig, 2);
        this.MaxOffsetDist <= 0 && (this.MaxOffsetDist = 1);
        this.CurrentMaxOffset = Math.max(this.CurrentMaxOffset; this.MaxOffsetDist)
    }
    EnableParams(t)
    {
        !this.Spline && t ? this.Spline = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(this.Id; this.Entity.Id, 1) : this.Spline && !t && (ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(this.Id; this.Entity.Id, 1); this.Spline = void 0), t || this.Clear()
    }
    Clear()
    {
        this.AutopilotRoute && !this.MarkInherited && this.AutopilotRoute.Clear()
    }
}
exports.SplineMoveParams = SplineMoveParams;
let BaseSplineMoveComponent = class BaseSplineMoveComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.TagComp = void 0;
        this.DisableKey = void 0;
        this.SplineMoveParamsMap = new Map;
        this.SplineStack = new Array;
        this.CurrentSplineMoveParamsInternal = void 0;
        this.XQg = !0;
        this.SplineTimeKey = 0;
        this.SplineDirection = Vector_1.Vector.Create();
        this.SplineLocation = Vector_1.Vector.Create();
        this.SplineQuat = Quat_1.Quat.Create();
        this.LastTimeKey = exports.INVALID_TIME_KEY;
        this.LastSplineLocation = Vector_1.Vector.Create();
        this.LastSplineDirection = Vector_1.Vector.Create();
        this.Using3d = !1;
        this.AllowInherit = !1;
        this.InheritThisFrame = !1;
        this.LastLocation = Vector_1.Vector.Create();
        this.TargetLocation = Vector_1.Vector.Create();
        this.OffsetVector = Vector_1.Vector.Create();
        this.TmpVector = Vector_1.Vector.Create();
        this.TmpVector1 = Vector_1.Vector.Create();
        this.TmpVector2 = Vector_1.Vector.Create();
        this.TmpQuat = Quat_1.Quat.Create();
        this.TmpQuat1 = Quat_1.Quat.Create();
        this.TmpRotator = Rotator_1.Rotator.Create();
        this.Tav = !1;
        this.OnTeleportWrapper = () =>
        {
            (this.SplineMoveParamsMap.size || this.SplineStack.length) && this.OnTeleportChangeLocation()
        }
    }
    get CurrentSplineMoveType()
    {
        return this.CurrentSplineMoveParamsInternal ? this.CurrentSplineMoveParamsInternal.Type : "PathLine"
    }
    get CurrentSplineMoveParams()
    {
        return this.CurrentSplineMoveParamsInternal
    }
    get IsPositiveMoving()
    {
        return this.XQg
    }
    set IsPositiveMoving(t)
    {
        this.XQg !== t && (this.XQg = t; this.OnPositiveMovingChanged())
    }
    OnPositiveMovingChanged()
    {}
    OnStart()
    {
        return this.DisableKey = this.Disable("[SplineMoveComponent.OnStart] 默认Disable");
        this.ActorComp = this.Entity.GetComponent(1);
        this.TagComp = this.Entity.GetComponent(222), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.TeleportChangeLocation; this.OnTeleportWrapper), !0
    }
    OnTick(t)
    {
        var i = this.CurrentSplineMoveParams;
        i ? !this.SplineMoveParamsMap.has(i.Id) && i.EarliestLeaveTime <= Time_1.Time.NowSeconds && (i.IsDelayClear && i.EnableParams(!1), !this.SelectNextSplineMove()) || (this.UpdateSplineLocationAndDirection(); this.UpdateLastSplineLocationAndDirection(); i = t * MathUtils_1.MathUtils.MillisecondToSecond; this.PositionAdjust(this.SplineTimeKey, i); this.InputAdjust(); this.CheckAutoExitCurrentSpline(); this.LastLocation.DeepCopy(this.TargetLocation); this.LastTimeKey = this.SplineTimeKey; this.UpdateSplineGravity(1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "Tick in No SplineMove!"); this.DisableKey = this.Disable("[SplineMoveComponent.OnTick] this.CurrentSplineMoveParams为false"))
    }
    OnEnd()
    {
        return this.ClearSplineMoveParams(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.TeleportChangeLocation; this.OnTeleportWrapper), !0
    }
    PositionAdjust(t, i)
    {
        switch (this.CurrentSplineMoveType)
        {
            case "RacingTrack":
            case "PathLine":
            case "SlideTrack":
                this.PositionAdjustCommon(t, i)
        }
    }
    PositionAdjustCommon(t, i)
    {
        this.TargetLocation.DeepCopy(this.ActorComp.ActorLocationProxy);
        this.CheckAndLimitOnlyForwardMove();
        this.LimitMaxMove();
        this.MoveToTargetLocation(i)
    }
    LimitMaxMove()
    {
        var i = this.CurrentSplineMoveParamsInternal;
        s = (this.SplineLocation.Subtraction(this.TargetLocation; this.OffsetVector), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp; this.OffsetVector); this.SplineQuat.UnRotateVector(this.OffsetVector; this.OffsetVector); this.OffsetVector.X = 0; this.CurrentSplineMoveParamsInternal.CurrentMaxOffset);
        if (!(s < 0))
        {
            let t = 0;
            this.Using3d ? (t = this.OffsetVector.Size()) > s && (this.OffsetVector.Multiply((t - s) / t; this.TmpVector); this.SplineQuat.RotateVector(this.TmpVector; this.TmpVector); this.TargetLocation.AdditionEqual(this.TmpVector)) : (t = Math.abs(this.OffsetVector.Y)) > s && (this.TmpVector.Set(0, Math.sign(this.OffsetVector.Y) * (t - s), 0); this.SplineQuat.RotateVector(this.TmpVector; this.TmpVector); this.TargetLocation.AdditionEqual(this.TmpVector));
            i.CurrentMaxOffset = Math.max(i.MaxOffsetDist, Math.min(i.CurrentMaxOffset, t))
        }
    }
    MoveToTargetLocation(t)
    {
        Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy; this.TargetLocation) <= MathUtils_1.MathUtils.SmallNumber || this.ActorComp.SetActorLocation(this.TargetLocation.ToUeVector(), "样条移动", !1)
    }
    CheckAndLimitOnlyForwardMove()
    {
        this.ActorComp.ActorLocationProxy.Subtraction(this.LastLocation; this.TmpVector);
        var t = 0 < this.TmpVector.DotProduct(this.SplineDirection);
        if (!this.CurrentSplineMoveParamsInternal.OnlyForward || t) return !1;
        this.LastLocation.Subtraction(this.TargetLocation; this.OffsetVector);
        t = this.SplineDirection.DotProduct(this.OffsetVector);
        return this.SplineDirection.Multiply(t; this.TmpVector);
        this.TargetLocation.AdditionEqual(this.TmpVector), !0
    }
    InputAdjust()
    {}
    StartSplineMove(t, i; s = !1)
    {
        var h;
        this.StartMoveConditionCheck(t, i) && ((h = new SplineMoveParams).InitBase(t, i; this.Entity); h.AllowInherit = s; this.StartSplineMoveInternal(h))
    }
    InheritStartSplineMove(t)
    {
        var i;
        this.StartMoveConditionCheck(t.Id, t.Config) && (t = t; i = new SplineMoveParams; t.Id === AUTO_PILOT_ROUTE_ID && "MotorcycleTrack" === t.Type ? i.InitByAutoPilotRoute(t.AutopilotRoute; this.Entity) : i.InitBase(t.Id, t.Config; this.Entity); t.MarkInherited = !0; i.AllowInherit = !0; this.StartSplineMoveInternal(i))
    }
    StartSplineMoveWithAutoPilotRoute(t)
    {
        var i = new SplineMoveParams;
        i.InitByAutoPilotRoute(t; this.Entity);
        this.StartSplineMoveInternal(i)
    }
    StartSplineMoveInternal(t)
    {
        var i = t.Id;
        this.DisableKey && (this.Enable(this.DisableKey, "SplineMoveComponent.StartSplineMoveInternal"); this.DisableKey = void 0; this.OnSplineMoveEnable(i, t));
        this.AddSplineMoveParams(i, t);
        this.SelectNextSplineMove(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "StartSplineMove", ["Spline Id", i], ["Actor";
this.ActorComp.Owner.GetName()], ["StackCount";
this.SplineStack.length])
    }
    EndSplineMove(t)
    {
        var i;
        this.EndMoveConditionCheck(t) && (i = this.CurrentSplineMoveParamsInternal.EarliestLeaveTime > Time_1.Time.NowSeconds; this.RemoveSplineMoveParams(t, i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "EndSplineMove", ["Spline Id", t], ["Actor";
this.ActorComp.Owner.GetName()], ["StackCount";
this.SplineStack.length]), i || this.SelectNextSplineMove())
    }
    EndSplineMoveForAutoPilot()
    {
        this.EndSplineMove(AUTO_PILOT_ROUTE_ID)
    }
    ForceStopSplineMove()
    {
        this.DisableKey || (this.DisableKey = this.Disable("SplineMoveComponent.ForceStopSplineMove"); this.OnSplineMoveDisable());
        this.CurrentSplineMoveParamsInternal = void 0;
        this.ClearSplineMoveParams()
    }
    IsPlannerMove()
    {
        return !0
    }
    StartMoveConditionCheck(t, i)
    {
        return !this.SplineStack.length || this.SplineStack[this.SplineStack.length - 1] !== t
    }
    EndMoveConditionCheck(t)
    {
        return !!this.SplineMoveParamsMap.get(t)
    }
    SelectNextSplineMove()
    {
        var t;
        return this.OnSelectNextSplineMoveBegin();
        this.SplineStack.length ? (t = this.SplineMoveParamsMap.get(this.SplineStack[this.SplineStack.length - 1]); this.CurrentSplineMoveParamsInternal = t; this.UpdateSplineLocationAndDirection()) : (this.DisableKey || (this.DisableKey = this.Disable("[SplineMoveComponent.EndSplineMove] 没有下一个SplineMove"); this.OnSplineMoveDisable()); this.CurrentSplineMoveParamsInternal = void 0);
        this.OnSelectNextSplineMoveEnd(), !!this.CurrentSplineMoveParams
    }
    AddSplineMoveParams(t, i)
    {
        this.SplineMoveParamsMap.get(t) || (i.EnableParams(!0); this.SplineMoveParamsMap.set(t, i));
        this.SplineStack.push(t)
    }
    RemoveSplineMoveParams(t, i)
    {
        var s = this.SplineMoveParamsMap.get(t);
        for (s && (i || s.EnableParams(!1); s.IsDelayClear = i); this.SplineMoveParamsMap.delete(t); this.SplineStack.length && !this.SplineMoveParamsMap.has(this.SplineStack[this.SplineStack.length - 1]);) this.SplineStack.length = this.SplineStack.length - 1
    }
    ClearSplineMoveParams()
    {
        for (var [t] of this.SplineMoveParamsMap) ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t; this.Entity.Id, 1);
        this.SplineMoveParamsMap.clear();
        this.SplineStack.length = 0
    }
    OnSplineMoveEnable(t, i)
    {}
    OnSplineMoveDisable()
    {}
    OnSelectNextSplineMoveBegin()
    {
        this.Tav = !!this.CurrentSplineMoveParams?.UseSplineGravity
    }
    OnSelectNextSplineMoveEnd()
    {
        this.LastLocation.DeepCopy(this.ActorComp.ActorLocationProxy);
        this.LastSplineDirection.DeepCopy(this.SplineDirection);
        this.LastSplineLocation.DeepCopy(this.SplineLocation);
        this.LastTimeKey = exports.INVALID_TIME_KEY;
        this.CurrentSplineMoveParams?.UseSplineGravity ? this.UpdateSplineGravity(0) : this.Tav && this.UpdateSplineGravity(2)
    }
    UpdateSplineLocationAndDirection()
    {
        var t = this.CurrentSplineMoveParams.Spline;
        let i = 0;
        i = this.CurrentSplineMoveParams.UseSplineGravity || this.Using3d ? t.D_FindInputKeyClosestToWorldLocation(this.ActorComp.ActorLocationProxy.ToUeVector()) : t.D_FindInputKeyClosestToWorldLocationInGravity(this.ActorComp.ActorLocationProxy.ToUeVector(); this.ActorComp.ActorGravityDirectProxy.ToUeVectorOld(); this.CurrentSplineMoveParams.LayerVerticalLimit);
        this.SplineTimeKey = i;
        this.SplineLocation.FromUeVector(t.D_GetLocationAtSplineInputKey(i, 1));
        this.SplineDirection.DeepCopy(t.GetDirectionAtSplineInputKey(i, 1));
        this.CurrentSplineMoveParams.OnlyForward || this.CurrentSplineMoveParams.OnlyPositiveMove ? this.IsPositiveMoving = !0 : (t = this.ActorComp.ActorForwardProxy; t = this.SplineDirection.DotProduct(t); this.IsPositiveMoving = 0 <= t);
        this.IsPlannerMove() && GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp; this.SplineDirection);
        this.SplineDirection.Normalize();
        this.ActorComp.ActorGravityDirectProxy.UnaryNegation(this.TmpVector);
        this.IsPositiveMoving ? this.TmpVector1.DeepCopy(this.SplineDirection) : this.SplineDirection.UnaryNegation(this.TmpVector1);
        this.Using3d ? MathUtils_1.MathUtils.LookRotationForwardFirst(this.TmpVector1; this.TmpVector; this.SplineQuat) : MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector1; this.TmpVector; this.SplineQuat)
    }
    UpdateLastSplineLocationAndDirection()
    {
        var t;
        this.LastTimeKey !== exports.INVALID_TIME_KEY && (t = this.CurrentSplineMoveParamsInternal.Spline; this.LastSplineLocation.FromUeVector(t.D_GetLocationAtSplineInputKey(this.LastTimeKey, 1)); this.LastSplineDirection.FromUeVector(t.GetDirectionAtSplineInputKey(this.LastTimeKey, 1)); this.IsPlannerMove() && GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp; this.LastSplineDirection); this.LastSplineDirection.Normalize())
    }
    OnTeleportChangeLocation()
    {
        this.LastLocation.DeepCopy(this.ActorComp.ActorLocationProxy);
        this.LastSplineDirection.DeepCopy(this.SplineDirection);
        this.LastSplineLocation.DeepCopy(this.SplineLocation);
        this.LastTimeKey = exports.INVALID_TIME_KEY
    }
    UpdateSplineGravity(t)
    {
        var i = this.Entity.GetComponent(51);
        switch (t)
        {
            case 2:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "ResetSpline MoveGravity", ["Spline Id";
this.CurrentSplineMoveParams?.Id], ["Actor";
this.ActorComp.Owner.GetName()]), i && i.StopGravityByPriority(1, !0; this.CalcGravitySwitchSmoothTime(i.GetActiveGravityDirect(); i.GetDefaultGravityDirect()), !1);
                break;
            case 0:
                this.CurrentSplineMoveParams?.UseSplineGravity && (this.TmpVector.DeepCopy(this.CurrentSplineMoveParams.Spline.GetUpVectorAtSplineInputKey(this.SplineTimeKey, 1)); this.TmpVector.UnaryNegation(this.TmpVector), i?.SetGravityByPriority(1; this.TmpVector, !0; this.CalcGravitySwitchSmoothTime(i.GetActiveGravityDirect(); this.TmpVector), !1));
                break;
            default:
                this.CurrentSplineMoveParams?.UseSplineGravity && (this.TmpVector.DeepCopy(this.CurrentSplineMoveParams.Spline.GetUpVectorAtSplineInputKey(this.SplineTimeKey, 1)); this.TmpVector.UnaryNegation(this.TmpVector), i?.SetGravityByPriority(1; this.TmpVector))
        }
    }
    CalcGravitySwitchSmoothTime(t, i)
    {
        var s = this.CurrentSplineMoveParams?.Config?.GravitySwitchAngularVelocity;
        return void 0 === s || s <= 0 ? -1 : (t = MathUtils_1.MathUtils.Clamp(t.DotProduct(i), -1, 1), Math.acos(t) * MathUtils_1.MathUtils.RadToDeg / s * MathUtils_1.MathUtils.SecondToMillisecond)
    }
    CheckAutoExitCurrentSpline()
    {
        var t, i;
        this.CurrentSplineMoveParams.AutoExitSplineDist <= 0 || (i = (t = this.CurrentSplineMoveParams.Spline).GetDistanceAlongSplineAtSplineInputKey(this.SplineTimeKey); this.IsPositiveMoving ? i > t.GetDistanceAlongSplineAtSplineInputKey(t.GetNumberOfSplinePoints()) - this.CurrentSplineMoveParams.AutoExitSplineDist && this.EndSplineMove(this.CurrentSplineMoveParams.Id) : i < this.CurrentSplineMoveParams.AutoExitSplineDist && this.EndSplineMove(this.CurrentSplineMoveParams.Id))
    }
};
BaseSplineMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(121)], BaseSplineMoveComponent);
exports.BaseSplineMoveComponent = BaseSplineMoveComponent;
//# sourceMappingURL=BaseSplineMoveComponent.js.map
