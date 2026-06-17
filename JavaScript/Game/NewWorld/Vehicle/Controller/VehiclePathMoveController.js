"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehiclePathMoveController = exports.MoveStateInfo = exports.PathCurveInfo = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    SplineCurve_1 = require("../../../../Core/Utils/Curve/SplineCurve"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    TEMPRORY_SPLINE_CURVE_ID = -1,
    BINARY_SEARCH_DEPTH = 40,
    MOVE_TO_TASK_POSITION_ADJUSTED_TIME = 2e3,
    MOVE_TO_TASK_POSITION_ADJUSTED_DIST = 150;
class PathCurveInfo {
    constructor() {
        this.SplineId = 0, this.SplineConfig = void 0, this.SplineCurve = void 0, this.TimeControlCurve = void 0,
            this.TotalTime = 0, this.TotalLength = 0, this.IsLoop = !1, this.IsCircle = !1, this.BiTangentNormal =
            Vector_1.Vector.Create()
    }
    IsValid() {
        return void 0 !== this.SplineCurve && 0 < this.TotalTime
    }
    GetPathRatioByTimeRatio(t) {
        var e = MathUtils_1.MathUtils.Clamp(t, 0, 1);
        return this.TimeControlCurve?.IsValid() ? this.TimeControlCurve.GetFloatValue(e) : t
    }
    GetTimeRatioByPathRatio(t) {
        var e = MathUtils_1.MathUtils.Clamp(t, 0, 1);
        if (0 === t || 1 === t) return t;
        if (!this.TimeControlCurve?.IsValid()) return t;
        let [i, s, h] = [0, 0, 1];
        for (; i < BINARY_SEARCH_DEPTH && h - s > MathUtils_1.MathUtils.SmallNumber;) {
            var o = .5 * (s + h);
            this.TimeControlCurve.GetFloatValue(o) < e ? s = o : h = o, i++
        }
        return s
    }
    InitFromSplineId(t, e) {
        var i, s = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        return s ? (i = (0, IComponent_1.getComponent)(s.ComponentsData, "SplineComponent")) && i.Option.Points
            ?.length ? i.Option.Type !== IComponent_1.ESplineType.ContinuesVariableSpeedMovement ? (Log_1.Log
                .CheckError() && Log_1.Log.Error("SceneItem", 50,
                    "[PathCurveInfo.InitFromSplineId] 用于初始化载具移动任务的样条不是变速样条", ["SplineId", t], ["Type", i.Option
                        .Type]), !1) : (this.SplineConfig = i.Option, this.SplineConfig.EntireTimePathConfig
                ?.TimePathCurve && "" !== this.SplineConfig.EntireTimePathConfig.TimePathCurve ? (this
                    .TimeControlCurve = ResourceSystem_1.ResourceSystem.Load(this.SplineConfig.EntireTimePathConfig
                        .TimePathCurve, UE.CurveFloat), this.TimeControlCurve?.IsValid() ? (this.SplineId = t, this
                        .TotalTime = this.SplineConfig.EntireTimePathConfig.TotalTime, this.SplineCurve =
                        new SplineCurve_1.SplineCurve, e ? this.SplineCurve.Init(e.SplineCurves.Position, e
                            .SplineCurves.ReparamTable.Points, e.SplineCurves.Rotation, e.SplineCurves.Scale) : this
                        .SplineCurve.InitPoints(this.SplineConfig.Points), s.Transform && this.SplineCurve
                        .SetSplineTransform(s.Transform, !1), this.TotalLength = this.SplineCurve.GetSplineLength(),
                        !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 50,
                            "[PathCurveInfo.InitFromSplineId] 时间路径曲线加载失败", ["SplineId", t], ["Type", i.Option.Type]
                            ), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 50,
                        "[PathCurveInfo.InitFromSplineId] 变速样条未配置时间路径曲线", ["SplineId", t], ["Type", i.Option.Type]),
                    !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 50,
                "[PathCurveInfo.InitFromSplineId] 样条没有启用组件或配置移动点", ["SplineId", t]), !1) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("SceneItem", 50, "[PathCurveInfo.InitFromSplineId] 获取不到样条实体数据", [
                    "SplineEntityId", t
                ]), !1)
    }
}
exports.PathCurveInfo = PathCurveInfo;
class MoveStateInfo {
    constructor() {
        this.ElapsedTime = 0, this.TimeRatio = 0, this.PathRatio = 0, this.PathDeltaSign = 1, this.IsFinish = !1
    }
    DeepCopy() {
        var t = new MoveStateInfo;
        return t.TimeRatio = this.TimeRatio, t.PathRatio = this.PathRatio, t.PathDeltaSign = this.PathDeltaSign, t
            .IsFinish = this.IsFinish, t.ElapsedTime = this.ElapsedTime, t
    }
}
exports.MoveStateInfo = MoveStateInfo;
class VehiclePathMoveTask {
    constructor(t, e, i) {
        this.VehicleEntity = void 0, this.ActorComp = void 0, this.PerformComp = void 0, this.AnimComp = void 0,
            this.AudioComp = void 0, this.CurveInfo = void 0, this.StateInfo = void 0, this.SimulateRotation = !0,
            this.FixedPitch = !1, this.NeedSync = !0, this.KeepForward = !1, this.DynamicGravity = !1, this
            .OnMoveEndHandle = void 0, this.MoveOffset = Vector_1.Vector.Create(), this.VehicleEntity = t, this
            .CurveInfo = e, this.StateInfo = i, this.ActorComp = this.VehicleEntity.GetComponent(1), this
            .PerformComp = this.VehicleEntity.GetComponent(250), this.AudioComp = this.VehicleEntity.GetComponent(
                259), this.AnimComp = this.VehicleEntity.GetComponent(252) ?? this.VehicleEntity.GetComponent(191)
    }
    IsValid() {
        return !!this.CurveInfo?.IsValid() && !!this.VehicleEntity?.Valid
    }
    Update(t) {
        return !(!this.CurveInfo || !this.StateInfo || !this.VehicleEntity?.Valid || (this.UpdateRatio(t), this
            .UpdateGravity(t), this.UpdateTransform(t), this.AudioComp?.UpdateVehicleMoveSound(this
                .ActorComp.SimulatedVelocity.Size(), this.ActorComp.Owner), 0))
    }
    UpdateRatio(t) {
        this.StateInfo && this.CurveInfo?.IsValid() && (this.StateInfo.ElapsedTime += t, this.StateInfo.TimeRatio =
            this.StateInfo.ElapsedTime / this.CurveInfo.TotalTime, this.StateInfo.PathRatio = this.CurveInfo
            .GetPathRatioByTimeRatio(MathUtils_1.MathUtils.Clamp(this.StateInfo.TimeRatio, 0, 1)), this
            .StateInfo.IsFinish = 1 <= this.StateInfo.TimeRatio)
    }
    GetRawUpdateTransform(t) {
        this.CurveInfo && this.StateInfo && (this.CurveInfo.SplineCurve.GetTransformAtRateAlongSpline(this.StateInfo
            .PathRatio, 1, t), this.StateInfo.PathDeltaSign < 0) && (t.GetRotation()
            .Inverse(VehiclePathMoveTask.TmpQuat), t.SetRotation(VehiclePathMoveTask.TmpQuat))
    }
    GetUpdateTransform(t) {
        var e, i;
        this.CurveInfo && this.StateInfo && (this.GetRawUpdateTransform(VehiclePathMoveTask.TmpTrans2), this
            .AdjustMoveOffsetForGravity(VehiclePathMoveTask.TmpVector), e = VehiclePathMoveTask.TmpTrans2
            .GetLocation()
            .AdditionEqual(VehiclePathMoveTask.TmpVector)
            .ToUeVector(), (i = VehiclePathMoveTask.TmpQuat)
            .DeepCopy(VehiclePathMoveTask.TmpTrans2.GetRotation()), this.SimulateRotation || this
            .DynamicGravity || i.DeepCopy(this.ActorComp.ActorQuatProxy), this.SimulateRotation && this
            .FixedPitch && this.HandleFixedPitch(VehiclePathMoveTask.TmpTrans2.GetRotation(), i), t.SetLocation(
                e), t.SetRotation(i))
    }
    UpdateTransform(t) {
        var e, i, s;
        this.StateInfo && this.CurveInfo && (VehiclePathMoveTask.TmpVector.DeepCopy(this.ActorComp
                .ActorGravityDirectProxy), VehiclePathMoveTask.TmpVector.MultiplyEqual(-1), this.CurveInfo
            .SplineCurve?.SetReferenceUp(VehiclePathMoveTask.TmpVector), this.GetUpdateTransform(
                VehiclePathMoveTask.TmpTrans), e = VehiclePathMoveTask.TmpTrans.GetLocation()
            .ToUeVector(), i = VehiclePathMoveTask.TmpTrans.GetRotation()
            .Rotator()
            .ToUeRotator(), s = `VehiclePathMoveController.Update(SplineId:${this.CurveInfo.SplineId})`, this
            .AnimComp.SetLocationAndRotatorWithKeepingModelBuffer(e, i, 0, s))
    }
    HandleFixedPitch(t, e) {
        var i = VehiclePathMoveTask.TmpVector,
            t = (t.GetForwardVector(i), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.ActorComp,
                i), VehiclePathMoveTask.TmpVector2);
        t.DeepCopy(this.ActorComp.ActorGravityDirectProxy), t.UnaryNegation(t), MathUtils_1.MathUtils
            .LookRotationForwardFirst(i, t, e)
    }
    UpdateGravity(t) {
        var e;
        this.CurveInfo && this.StateInfo && this.DynamicGravity && !this.CurveInfo.BiTangentNormal.Equals(Vector_1
                .Vector.ZeroVectorProxy) && (this.GetRawUpdateTransform(VehiclePathMoveTask.TmpTrans), e =
                MathUtils_1.MathUtils.CommonTempVector, VehiclePathMoveTask.TmpTrans.GetRotation()
                .GetForwardVector(e), Vector_1.Vector.CrossProduct(e, this.CurveInfo.BiTangentNormal,
                    VehiclePathMoveTask.TmpVector), VehiclePathMoveTask.TmpVector.Normalize()) && this.PerformComp
            ?.SetGravityDirectForVehicleWithoutRotate(VehiclePathMoveTask.TmpVector)
    }
    JumpToPoint(t) {
        this.CurveInfo && this.StateInfo && (t > this.CurveInfo.SplineConfig.Points.length || (t = this.CurveInfo
            .SplineCurve.GetSplineLengthAtPoint(t) / this.CurveInfo.TotalLength, this.JumpToTargetPathRatio(
                t)))
    }
    JumpToTargetPathRatio(t) {
        this.CurveInfo && this.StateInfo && (t < 0 || 1 < t ? Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle",
            50, "不合法的目标路径进度", ["EntityId", this.VehicleEntity?.Id], ["SplineId", this.CurveInfo.SplineId], [
                "TargetPathRatio", t
            ]) : (this.StateInfo.TimeRatio = this.CurveInfo.GetTimeRatioByPathRatio(t), this.StateInfo
            .ElapsedTime = this.CurveInfo.GetTimeRatioByPathRatio(this.StateInfo.TimeRatio) * this.CurveInfo
            .TotalTime, this.StateInfo.PathRatio = this.CurveInfo.GetPathRatioByTimeRatio(this.StateInfo
                .TimeRatio), this.StateInfo.IsFinish = 1 <= this.StateInfo.TimeRatio))
    }
    CalcOffsetBeforeMove() {
        var t = this.VehicleEntity?.GetComponent(250);
        if (t) switch (t.VehicleType) {
            case "Gongduola":
            case "AutoMoveGongduola":
                this.VehicleEntity.GetComponent(264)
                    ?.GetNormalizedBuoyancyBalanceOffset(this.MoveOffset), this.MoveOffset.X = 0, this
                    .MoveOffset.Y = 0
        }
    }
    AdjustMoveOffsetForGravity(t) {
        var e = this.VehicleEntity?.GetComponent(250);
        if (e) switch (e.VehicleType) {
            case "Gongduola":
            case "AutoMoveGongduola":
                this.VehicleEntity.GetComponent(251)
                    ?.ActorGravityDirectProxy.Multiply(-this.MoveOffset.Z, t)
        }
    }
    EnableDynamicGravity(t) {
        var e, i, s, h;
        !this.CurveInfo?.SplineCurve || (s = this.CurveInfo.SplineCurve.GetSplinePointsNum()) < 3 || this
            .DynamicGravity !== t && (this.DynamicGravity = t) && (t = Vector_1.Vector.Create(), e = Vector_1.Vector
                .Create(), i = Vector_1.Vector.Create(), this.CurveInfo.SplineCurve.GetWorldLocationAtSplinePoint(0,
                    t), this.CurveInfo.SplineCurve.GetWorldLocationAtSplinePoint(s / 2, e), this.CurveInfo
                .SplineCurve.GetWorldLocationAtSplinePoint(s - 1, i), s = Vector_1.Vector.Create(), h = Vector_1
                .Vector.Create(), e.Subtraction(t, s), i.Subtraction(t, h), Vector_1.Vector.CrossProduct(s, h, this
                    .CurveInfo.BiTangentNormal), this.CurveInfo.BiTangentNormal.Normalize())
    }
    GetTransformAtSplineIndex(t, e) {
        this.CurveInfo.SplineCurve.GetTransformAtSplineIndex(t, 1, e)
    }
}
VehiclePathMoveTask.TmpTrans = Transform_1.Transform.Create(), VehiclePathMoveTask.TmpTrans2 = Transform_1.Transform
    .Create(), VehiclePathMoveTask.TmpQuat = Quat_1.Quat.Create(), VehiclePathMoveTask.TmpVector = Vector_1.Vector
    .Create(), VehiclePathMoveTask.TmpVector2 = Vector_1.Vector.Create();
class MotorcyclePathMoveTask extends VehiclePathMoveTask {
    constructor(t, e, i) {
        super(t, e, i), this.HXd = 180, this.TraceLength = 1e3, this.TraceStartOffset = 500, this.yem = 50, this
            .mWi = void 0, this.xrm = Vector_1.Vector.Create(), this.TmpVector = Vector_1.Vector.Create(), this
            .TmpVector1 = Vector_1.Vector.Create(), this.TmpVector2 = Vector_1.Vector.Create(), this.TmpVector3 =
            Vector_1.Vector.Create(), this.TmpRotator = Rotator_1.Rotator.Create(), this.TmpQuat = Quat_1.Quat
            .Create()
    }
    Update(t) {
        return !(!this.CurveInfo || !this.StateInfo || !this.VehicleEntity?.Valid || (this.UpdateRatio(t * this
            .VehicleEntity.TimeDilation), this.UpdateTransform(t * this.VehicleEntity.TimeDilation), 0))
    }
    UpdateTransform(t) {
        var e, i;
        this.StateInfo && this.CurveInfo && (this.GetRawUpdateTransform(VehiclePathMoveTask.TmpTrans), this
            .SimulateRotation ? this.rhm(VehiclePathMoveTask.TmpTrans) : this.KeepForward && this.Jdm(
                VehiclePathMoveTask.TmpTrans), i = this.ActorComp.ActorQuatProxy, t = this.HXd * t, e = Quat_1
            .Quat.AngularDistance(i, VehiclePathMoveTask.TmpTrans.GetRotation()), e = MathCommon_1.MathCommon
            .RadianToDegree(e), t = MathUtils_1.MathUtils.Clamp(t / e, 0, 1), Quat_1.Quat.Slerp(i,
                VehiclePathMoveTask.TmpTrans.GetRotation(), t, VehiclePathMoveTask.TmpQuat), e =
            VehiclePathMoveTask.TmpQuat.Rotator()
            .ToUeRotator(), i = `VehiclePathMoveController.Update(SplineId:${this.CurveInfo.SplineId})`, this
            .AnimComp.SetLocationAndRotatorWithKeepingModelBuffer(VehiclePathMoveTask.TmpTrans.GetLocation()
                .ToUeVector(), e, 0, i))
    }
    wTu() {
        var t = UE.NewObject(UE.TraceSphereElement.StaticClass());
        return t.bIsSingle = !0, t.bIgnoreSelf = !0, t.WorldContextObject = this.ActorComp.Owner, t.Radius = 30, t
            .bTraceComplex = !1, t.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), t
            .AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet), t
    }
    GetTransformAtSplineIndex(t, e) {
        this.CurveInfo.SplineCurve.GetTransformAtSplineIndex(t, 1, e), this.SimulateRotation ? this.rhm(e) : this
            .KeepForward && this.Jdm(VehiclePathMoveTask.TmpTrans)
    }
    rhm(t) {
        var e, i, s, h;
        this.StateInfo && this.CurveInfo && (this.mWi || (this.mWi = this.wTu()), s = this.TraceStartOffset, e =
            this.TraceLength, t.GetRotation()
            .RotateVector(Vector_1.Vector.UpVectorProxy, this.xrm), i = this.TmpVector, this.xrm.GetSafeNormal(
                i), i.MultiplyEqual(s), i.AdditionEqual(t.GetLocation()), s = this.TmpVector2, this.xrm
            .GetSafeNormal(s), s.MultiplyEqual(-e), s.AdditionEqual(t.GetLocation()), TraceElementCommon_1
            .TraceElementCommon.SetStartLocation(this.mWi, i), TraceElementCommon_1.TraceElementCommon
            .SetEndLocation(this.mWi, s), TraceElementCommon_1.TraceElementCommon.SphereTrace(this.mWi,
                "BuildWallSpline")) && this.mWi.HitResult && (e = this.TmpVector, TraceElementCommon_1
            .TraceElementCommon.GetImpactPoint(this.mWi.HitResult, 0, e), i = this.TmpVector1,
            TraceElementCommon_1.TraceElementCommon.GetImpactNormal(this.mWi.HitResult, 0, i), i.Multiply(this
                .yem, this.TmpVector2), e.AdditionEqual(this.TmpVector2), s = this.TmpVector2, this.CurveInfo
            .SplineCurve.GetDirectionAtRateAlongSpline(this.StateInfo.PathRatio, 1, s), s.Normalize(), (i = i)
            .Normalize(), h = this.TmpVector3, Vector_1.Vector.CrossProduct(i, s, h), h.Normalize(), s = UE
            .KismetMathLibrary.MakeRotationFromAxes(s.ToUeVectorOld(), h.ToUeVectorOld(), i.ToUeVectorOld()),
            this.TmpRotator.DeepCopy(s), h = this.TmpRotator.Quaternion(), t.SetLocation(e), t.SetRotation(h))
    }
    Jdm(t) {
        t.GetRotation()
            .RotateVector(Vector_1.Vector.UpVectorProxy, this.TmpVector);
        var e = this.TmpVector3,
            e = (Vector_1.Vector.CrossProduct(this.TmpVector, this.ActorComp.ActorForwardProxy, e), UE
                .KismetMathLibrary.MakeRotationFromAxes(this.ActorComp.ActorForwardProxy.ToUeVectorOld(), e
                    .ToUeVectorOld(), this.TmpVector.ToUeVectorOld())),
            e = (this.TmpRotator.DeepCopy(e), this.TmpRotator.Quaternion());
        t.SetRotation(e)
    }
}
class VehiclePathMoveController extends ControllerBase_1.ControllerBase {
        static TickPriority1(t) {
            var e = t * MathUtils_1.MathUtils.MillisecondToSecond;
            for (const s of this.PendingEndTaskSet) {
                var i = !!s.StateInfo?.IsFinish;
                this.SplineMoveTaskMap.delete(s.VehicleEntity), i && s.CurveInfo?.IsLoop ? this.AddLoopTask(s) : (
                    this.PostRemoveMoveTask(s), s.OnMoveEndHandle && s.OnMoveEndHandle(i))
            }
            this.PendingEndTaskSet.clear();
            for (const h of this.SplineMoveTaskMap.values()) this.PreUpdateTask(e, h), h.Update(e) && !h.StateInfo
                ?.IsFinish || this.PendingEndTaskSet.add(h), this.PostUpdateTask(e, h)
        }
        static AddSplineMoveTask(t) {
            var e;
            t.VehicleEntity?.Valid && t.CurveInfo && t.StateInfo && ((e = this.SplineMoveTaskMap.get(t
                .VehicleEntity)) && !e.StateInfo?.IsFinish || (this.PreAddMoveTask(t), this
                .SplineMoveTaskMap.set(t.VehicleEntity, t)))
        }
        static RemoveSplineMoveTask(t) {
            var e;
            t.GetComponent(1) && (e = this.SplineMoveTaskMap.get(t)) && (this.SplineMoveTaskMap.delete(t), this
                    .PendingEndTaskSet.delete(e), this.PostRemoveMoveTask(e), e.OnMoveEndHandle) && e
                .OnMoveEndHandle(e.StateInfo.IsFinish)
        }
        static PreAddMoveTask(t) {
            var e, t = t.VehicleEntity;
            t && !this.VehicleMoveDisableHandleMap.has(t) && (e = (t.GetComponent(263) ?? t.GetComponent(127))
                .Disable("VehiclePathMoveController.PreAddMoveTask"), this.VehicleMoveDisableHandleMap.set(t,
                e), (e = t.GetComponent(50)) && (e.IsSpecialMove = !0), e = t.GetComponent(253)) && (e
                .IsMovePath = !0)
        }
        static PostRemoveMoveTask(t) {
            var e, i = t.VehicleEntity;
            i && (e = this.VehicleMoveDisableHandleMap.get(i), this.VehicleMoveDisableHandleMap.delete(i), i
                .Valid) && (t.ActorComp.SimulatedVelocity.Reset(), (i.GetComponent(263) ?? i.GetComponent(127))
                    .Enable(e, "VehiclePathMoveController.PostRemoveMoveTask"), (t = i.GetComponent(50)) && (t
                        .IsSpecialMove = !1), e = i.GetComponent(253)) && (e.IsMovePath = !1)
        }
        static PreUpdateTask(t, e) {
            e.ActorComp?.LastActorLocation.DeepCopy(e.ActorComp.ActorLocationProxy), e.ActorComp?.LastActorRotation
                .DeepCopy(e.ActorComp.ActorRotationProxy)
        }
        static PostUpdateTask(t, e) {
            e.ActorComp && (e.ActorComp.ActorLocationProxy.Subtraction(e.ActorComp.LastActorLocation, e.ActorComp
                .SimulatedVelocity), e.ActorComp.SimulatedVelocity.MultiplyEqual(1 / t))
        }
        static GetEntitySplineMoveInfo(t) {
            t = this.SplineMoveTaskMap.get(t);
            if (t?.NeedSync) return {
                SplineId: t.CurveInfo.SplineId,
                State: t.StateInfo.DeepCopy()
            }
        }
        static SyncEntityPathRatio(t, e, i) {
            var s = this.SplineMoveTaskMap.get(t);
            if (s) {
                if (s.CurveInfo.SplineId !== e) return 0 < s.CurveInfo.SplineId ? void(Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Vehicle", 50, "处于非前置样条时收到其他样条的进度", ["PbDataId", s.ActorComp
                        .CreatureData.GetPbDataId()
                    ], ["CreatureId", s.ActorComp.CreatureData.GetCreatureDataId()], ["CurSplineId", s
                        .CurveInfo.SplineId
                    ], ["CurPathRatio", s.StateInfo.PathRatio], ["OtherSplineId", e], ["OtherPathRatio",
                        i
                    ])) : (this.RemoveSplineMoveTask(s.VehicleEntity), void this.SyncEntityPathRatio(t, e,
                    i));
                var e = s.StateInfo.PathRatio,
                    h = (s.JumpToTargetPathRatio(i), s.GetUpdateTransform(this.TmpTrans), MathUtils_1.MathUtils
                        .CommonTempVector.DeepCopy(this.TmpTrans.GetLocation()), MathUtils_1.MathUtils
                        .CommonTempVector.SubtractionEqual(s.ActorComp.ActorLocationProxy), MathUtils_1.MathUtils
                        .CommonTempVector.Size() / s.ActorComp.SimulatedVelocity.Size());
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 50, "同步服务器样条进度", ["PbDataId", s.ActorComp
                        .CreatureData.GetPbDataId()
                    ], ["CreatureId", s.ActorComp.CreatureData.GetCreatureDataId()], ["SplineId", s.CurveInfo
                        .SplineId
                    ], ["CurPathRatio", e], ["OtherPathRatio", i], ["ModelBufferTime", h]), s.AnimComp
                    .SetLocationAndRotatorWithKeepingModelBuffer(this.TmpTrans.GetLocation()
                        .ToUeVector(), this.TmpTrans.GetRotation()
                        .Rotator()
                        .ToUeRotator(), h * MathUtils_1.MathUtils.SecondToMillisecond, "SyncEntityPathRatio")
            } else e = t.GetComponent(251), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 50,
                "样条移动同步失败,当前Entity无样条移动任务", ["PbDataId", e?.CreatureData.GetPbDataId()], ["CreatureId", e
                    ?.CreatureData.GetCreatureDataId()
                ])
        }
        static AddLoopTask(t) {
            var e = t.VehicleEntity?.GetComponent(253);
            t.CurveInfo?.IsCircle && e?.MoveAlongPath({
                SplineId: t.CurveInfo.SplineId
            })
        }
        static CreateMoveTaskFromSplineId(t, e) {
            var i = new PathCurveInfo;
            if (i.InitFromSplineId(e, void 0)) return (e = new VehiclePathMoveTask(t, i, new MoveStateInfo))
                .CalcOffsetBeforeMove(), e
        }
        static CreateMotorcycleMoveTaskFromSplineId(t, e) {
            var i = new PathCurveInfo,
                s = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(e, t.Id, 1);
            if (i.InitFromSplineId(e, s)) return (e = new MotorcyclePathMoveTask(t, i, new MoveStateInfo))
                .CalcOffsetBeforeMove(), e
        }
        static MoveToTaskPositionAdjusted(t, e, i) {
            var s = t.GetComponent(1),
                t = t.GetComponent(252) ?? t.GetComponent(191);
            s && t && (i.Subtraction(e, this.TmpVector1), i = GravityUtils_1.GravityUtils.GetZnInGravityForActor(s,
                    this.TmpVector1), Math.abs(i) < MOVE_TO_TASK_POSITION_ADJUSTED_DIST && GravityUtils_1
                .GravityUtils.AddZnInGravityForActor(s, e, i), t.SetLocationAndRotatorWithKeepingModelBuffer(s
                    .ActorLocation, s.ActorRotation, MOVE_TO_TASK_POSITION_ADJUSTED_TIME, "CreateMoveToTask"))
        }
        static CreateMoveToTask(t, e, i) {
            var s = t.GetComponent(1);
            if (s && i) {
                var h, o = Vector_1.Vector.Create(),
                    a = (o.DeepCopy(s.ActorForwardProxy), Vector_1.Vector.Create()),
                    s = (a.DeepCopy(s.ActorLocationProxy), Vector_1.Vector.Create()),
                    r = (e.GetRotation()
                        .GetForwardVector(s), Vector_1.Vector.Create());
                if (r.DeepCopy(e.GetLocation()), this.MoveToTaskPositionAdjusted(t, a, r), !a.Equals(r)) return e =
                    Vector_1.Vector.Dist(a, r), h = Vector_1.Vector.Create(), o.Multiply(e, h), o = Vector_1
                    .Vector.Create(), s.Multiply(e, o), s = {
                        Position: a,
                        ArriveTangent: h,
                        LeaveTangent: h,
                        LineType: IComponent_1.ESplineLine.CurveCustomTangent,
                        Rotation: void 0
                    }, a = {
                        Position: r,
                        ArriveTangent: o,
                        LeaveTangent: o,
                        LineType: IComponent_1.ESplineLine.CurveCustomTangent,
                        Rotation: void 0
                    }, (h = new SplineCurve_1.SplineCurve)
                    .InitPoints([s, a]), (r = new PathCurveInfo)
                    .SplineCurve = h, r.SplineId = TEMPRORY_SPLINE_CURVE_ID, r.TotalTime = e / i, r
                    .TotalLength = h.GetSplineLength(), o = new MoveStateInfo, (s = new VehiclePathMoveTask(t,
                        r, o))
                    .CalcOffsetBeforeMove(), s
            }
        }
        static CreateMotorcycleMoveToTask(t, e, i) {
            var s = t.GetComponent(251);
            if (s && i) {
                var h, o, a = Vector_1.Vector.Create(),
                    r = (a.DeepCopy(s.ActorForwardProxy), Vector_1.Vector.Create()),
                    n = (r.DeepCopy(s.ActorLocationProxy), Vector_1.Vector.Create()),
                    l = (e.GetRotation()
                        .GetForwardVector(n), Vector_1.Vector.Create());
                if (l.DeepCopy(e.GetLocation()), !r.Equals(l)) return h = Vector_1.Vector.Dist(r, l), o = Vector_1
                    .Vector.Create(), a.Multiply(h, o), a = Vector_1.Vector.Create(), n.Multiply(h, a), n = {
                        Position: r,
                        ArriveTangent: o,
                        LeaveTangent: o,
                        LineType: IComponent_1.ESplineLine.CurveCustomTangent,
                        Rotation: void 0
                    }, (r = new SplineCurve_1.InterpCurvePointQuat(5))
                    .InVal = 0, r.OutVal.DeepCopy(s.ActorQuatProxy), r.LeaveTangent.DeepCopy(r.OutVal), r
                    .ArriveTangent.DeepCopy(r.OutVal), o = {
                        Position: l,
                        ArriveTangent: a,
                        LeaveTangent: a,
                        LineType: IComponent_1.ESplineLine.CurveCustomTangent,
                        Rotation: void 0
                    }, (s = new SplineCurve_1.InterpCurvePointQuat(5))
                    .InVal = 1, s.OutVal.DeepCopy(e.GetRotation()), s.LeaveTangent.DeepCopy(s.OutVal), s
                    .ArriveTangent.DeepCopy(s.OutVal), (l = new SplineCurve_1.SplineCurve)
                    .InitPoints([n, o], [r, s]), (a = new PathCurveInfo)
                    .SplineCurve = l, a.SplineId = TEMPRORY_SPLINE_CURVE_ID, a.TotalTime = h / i, a
                    .TotalLength = l.GetSplineLength(), e = new MoveStateInfo, new MotorcyclePathMoveTask(t, a,
                        e)
            }
        }
        static GetMovingSplineId(t) {
            t = this.SplineMoveTaskMap.get(t);
            return t ? Math.abs(t.CurveInfo.SplineId) : 0
        }
        static FindNearestNextPoint(t, i) {
            var s = t.GetComponent(1);
            if (!s) return 0;
            let h = 0,
                o = Number.MAX_VALUE;
            var a = s.ActorLocationProxy,
                r = Vector_1.Vector.Create(),
                n = Vector_1.Vector.Create();
            for (let e = 0; e < i.WorldPositionList.length - 1; e++) {
                r.DeepCopy(i.WorldPositionList[e]), n.DeepCopy(i.WorldPositionList[e + 1]), this.TmpVector1.Set(n.X,
                    n.Y, n.Z), this.TmpVector1.SubtractionEqual(r);
                var l = this.TmpVector1.Size();
                if (this.TmpVector2.Set(a.X, a.Y, a.Z), this.TmpVector2.SubtractionEqual(n), !(0 < this.TmpVector1
                        .DotProduct(this.TmpVector2))) {
                    this.TmpVector2.Set(a.X, a.Y, a.Z), this.TmpVector2.SubtractionEqual(r);
                    let t = !1;
                    if (this.TmpVector1.DotProduct(this.TmpVector2) < 0) {
                        if (0 !== e) continue;
                        t = !0
                    }
                    this.TmpVector1.DotProduct(s.ActorForwardProxy) < 0 || (this.TmpVector1.CrossProduct(this
                        .TmpVector2, this.TmpVector1), (l = this.TmpVector1.Size() / l) < o && (o = l, h =
                        t ? e : e + 1))
                }
            }
            if (o === Number.MAX_VALUE)
                for (let t = 0; t < i.WorldPositionList.length; t++) {
                    var e = Vector_1.Vector.DistSquared(a, i.WorldPositionList[t]);
                    e < o && (h = t, o = e)
                }
            return h
        }
    }(exports.VehiclePathMoveController = VehiclePathMoveController)
    .SplineMoveTaskMap = new Map, VehiclePathMoveController.PendingEndTaskSet = new Set, VehiclePathMoveController
    .VehicleMoveDisableHandleMap = new Map, VehiclePathMoveController.TmpVector1 = Vector_1.Vector.Create(),
    VehiclePathMoveController.TmpVector2 = Vector_1.Vector.Create(), VehiclePathMoveController.TmpTrans = Transform_1
    .Transform.Create();
//# sourceMappingURL=VehiclePathMoveController.js.map
