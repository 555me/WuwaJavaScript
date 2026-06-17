"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    EntitySystem_1 = require("../../Core/Entity/EntitySystem"),
    ResourceSystem_1 = require("../../Core/Resource/ResourceSystem"),
    SplineCurve_1 = require("../../Core/Utils/Curve/SplineCurve"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    Global_1 = require("../Global"),
    GlobalData_1 = require("../GlobalData"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CharacterUnifiedStateTypes_1 = require(
        "../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    SkillBehaviorCondition_1 = require(
        "../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorCondition"),
    SkillBehaviorMisc_1 = require("../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorMisc"),
    ColorUtils_1 = require("../Utils/ColorUtils"),
    GravityUtils_1 = require("../Utils/GravityUtils"),
    WorldGlobal_1 = require("../World/WorldGlobal"),
    queryExtent = new UE.VectorDouble(1, 1, 500),
    angles = [0, 270, 90, 180],
    MIN_MOVE_DISTANCE = 50,
    MIN_MOVE_DISTANCE_SQUARED = MIN_MOVE_DISTANCE * MIN_MOVE_DISTANCE,
    MIN_UPDATE_SPLINE_LENGTH = 100,
    MIN_UPDATE_SPLINE_LENGTH_SQUARED = MIN_UPDATE_SPLINE_LENGTH * MIN_UPDATE_SPLINE_LENGTH,
    PROFILE_KEY = "TsAnimNotifyStateCurveMove",
    INVALID_LAST_LOCATION_THRESHOLD_SQUARED = 1e6,
    DEBUG_RADIUS = 30,
    DEBUG_DURATION = 5,
    DEBUG_SEGMENTS = 10;
class PositionBranchTargetParams {
    constructor() {
        this.CharActorComp = void 0, this.CharUnifiedComp = void 0, this.CharSkillComp = void 0, this
            .TargetActorComp = void 0, this.TargetCharActorComp = void 0, this.NowTime = -0, this.TotalTime = -0,
            this.SocketName = "", this.LastLocation = Vector_1.Vector.Create(), this.InitLocation = Vector_1.Vector
            .Create(), this.TargetOffset = Vector_1.Vector.Create(), this.TargetPos = Vector_1.Vector.Create(), this
            .LastTargetPos = Vector_1.Vector.Create(), this.TargetVec = Vector_1.Vector.Create(), this
            .AlongStraightLine = !1, this.AllowMovement = !1, this.CanSetActorTargetPos = !1, this.FlyingMove = !1,
            this.LastSplineDistance = 0
    }
    RefreshTarget(t, i, s, e) {
        if (this.TargetActorComp?.Entity?.Valid || (this.TargetActorComp = void 0, this.TargetCharActorComp =
                void 0), this.LastLocation.DeepCopy(this.CharActorComp.LastActorLocation), 3 === e) this
            .TargetActorComp = this.CharActorComp, this.TargetCharActorComp = this.CharActorComp, this.SocketName =
            i;
        else switch (s) {
            case 0:
                this.TargetActorComp = this.CharActorComp, this.TargetCharActorComp = this.CharActorComp, this
                    .SocketName = i;
                break;
            case 1:
                var h = this.CharSkillComp?.GetSkillTargetForAns();
                if (!h?.Valid) return !1;
                if (this.TargetActorComp?.Entity?.Valid && h.Id === this.TargetActorComp.Entity.Id) return !0;
                this.TargetActorComp = h.Entity.GetComponent(1), this.TargetCharActorComp = h.Entity
                    .GetComponent(3), this.SocketName = this.CharSkillComp.SkillTargetSocket;
                break;
            case 2:
                h = this.DVd(t, e);
                if (!h?.Valid) return !1;
                if (this.TargetActorComp?.Entity?.Valid && this.TargetActorComp.Entity.Id === h.Id) return !0;
                this.TargetActorComp = h.GetComponent(1), this.TargetCharActorComp = h.GetComponent(3), this
                    .SocketName = i
        }
        return !0
    }
    DVd(t, i) {
        let s = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(this.CharActorComp
            .Entity.Id, t);
        return 2 === i ? s ? ModelManager_1.ModelManager.CreatureModel?.GetEntity(s)
            ?.Entity : void 0 : (s = s || ControllerHolder_1.ControllerHolder.BlackboardController
                .GetEntityIdByEntity(this.CharActorComp.Entity.Id, t)) ? EntitySystem_1.EntitySystem.Get(s) : void 0
    }
    Clear() {
        this.CharActorComp = void 0, this.CharUnifiedComp = void 0, this.CharSkillComp = void 0, this
            .TargetActorComp = void 0, this.TargetCharActorComp = void 0, this.SocketName = ""
    }
}
class TsAnimNotifyStateCurveMove extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.DebugMode = !1, this.技能条件 = void 0, this.技能条件公式 = void 0, this.无视障碍阻挡 = !1,
            this.运动轨迹曲线 = void 0, this.持续更新目标位置 = !1, this.位置基准目标 = 0, this.基于目标骨骼位置 = void 0, this.目标参数 =
            void 0, this.目标参数类型 = 0, this.偏移方向基准 = 0, this.偏移基准消除重力分量 = !1, this.目标位置偏移 = void 0, this.位置修正 = !
            1, this.位置修正配置 = void 0, this.运动位置曲线 = void 0, this.运动过程朝向 = 0, this.自动更新运动轨迹曲线关键点 = !1, this
            .运动轨迹曲线关键点 = void 0, this.运动轨迹曲线插值ReparamTable = void 0, this.终点贴地检测 = !1, this.终点贴地检测距离 = 1e3, this
            .最大位移距离 = 3e3, this.最大移动速度 = -1, this.SkillBehaviorCondition = void 0, this
            .SkillBehaviorConditionFormula = "", this.IgnoreObstacle = !1, this.SplineCurves = void 0, this
            .ContinuallyUpdateTargetPosition = !1, this.PositionDatumTarget = 0, this.TargetSocketPosition =
            "None", this.TargetParam = "None", this.TargetParamType = 0, this.OffsetDirectionDatum = 0, this
            .ProjectionGravityDirection = !1, this.TargetPositionOffset = void 0, this
            .MakePositionCorrection = !1, this.PositionCorrectionConfig = void 0, this.MovementPositionCurve =
            void 0, this.MovementProcessDirection = 0, this.EndLocationDetection = !1, this
            .EndLocationDetectionDist = 1e3, this.MaxMoveDistance = 3e3, this.MaxMoveSpeed = -1, this
            .TmpVector = void 0, this.TmpVector2 = void 0, this.TmpVector3 = void 0, this.TmpVector4 = void 0,
            this.TmpRotator = void 0, this.TmpQuat = void 0, this.TmpQuat2 = void 0, this.TmpTransform = void 0,
            this.InitCacheVar = !1, this.ParamPool = void 0, this.ParamMap = void 0
    }
    Constructor() {
        this.SkillBehaviorCondition = void 0, this.SkillBehaviorConditionFormula = "", this.IgnoreObstacle = !1,
            this.SplineCurves = void 0, this.ContinuallyUpdateTargetPosition = !1, this.PositionDatumTarget = 0,
            this.TargetSocketPosition = "None", this.TargetParam = "None", this.TargetParamType = 0, this
            .OffsetDirectionDatum = 0, this.ProjectionGravityDirection = !1, this.TargetPositionOffset = void 0,
            this.MakePositionCorrection = !1, this.PositionCorrectionConfig = void 0, this
            .MovementPositionCurve = void 0, this.MovementProcessDirection = 0, this.EndLocationDetection = !1,
            this.EndLocationDetectionDist = 1e3, this.MaxMoveDistance = 3e3, this.MaxMoveSpeed = -1, this
            .TmpVector = void 0, this.TmpVector2 = void 0, this.TmpVector3 = void 0, this.TmpVector4 = void 0,
            this.TmpRotator = void 0, this.TmpQuat = void 0, this.TmpQuat2 = void 0, this.TmpTransform = void 0,
            this.InitCacheVar = !1, this.ParamPool = void 0, this.ParamMap = void 0
    }
    EditorUpdateSplineCurve() {
        var t;
        this.自动更新运动轨迹曲线关键点 && this.运动轨迹曲线 && (t = this.运动轨迹曲线.AssetPathName.toString() + "_C", ResourceSystem_1
            .ResourceSystem.LoadAsync(t, UE.Class, t => {
                var i = UE.EditorOperations.GetDefaultObject(t)
                    .SplinePointsMap;
                0 < (this.运动轨迹曲线关键点?.Num() ?? 0) && this.运动轨迹曲线关键点?.Empty();
                for (let t = 0; t < i.Num(); t++) this.运动轨迹曲线关键点.Add(i.Get(t));
                0 < (this.运动轨迹曲线插值ReparamTable?.Num() ?? 0) && this.运动轨迹曲线插值ReparamTable?.Empty(), this
                    .SplineCurves || (this.SplineCurves = new SplineCurve_1.SplineCurve), this
                    .SplineCurves.Init(this.运动轨迹曲线关键点);
                for (const e of this.SplineCurves.ReparamTable) {
                    var s = new UE.InterpCurvePointFloat(e.InVal, e.OutVal, e.ArriveTangent, e
                        .LeaveTangent, 0);
                    this.运动轨迹曲线插值ReparamTable.Add(s)
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                    "运动轨迹曲线关键点,曲线插值ReparamTable更新成功")
            }))
    }
    Initialize() {
        this.SkillBehaviorCondition = this.技能条件, this.SkillBehaviorConditionFormula = this.技能条件公式?.toString() ??
            "", this.IgnoreObstacle = this.无视障碍阻挡, this.ContinuallyUpdateTargetPosition = this.持续更新目标位置, this
            .PositionDatumTarget = this.位置基准目标, this.TargetSocketPosition = this.基于目标骨骼位置?.toString() ?? "None",
            this.TargetParam = this.目标参数?.toString() ?? "None", this.TargetParamType = this.目标参数类型 ?? 0, this
            .OffsetDirectionDatum = this.偏移方向基准, this.ProjectionGravityDirection = this.偏移基准消除重力分量, this
            .MakePositionCorrection = this.位置修正, this.PositionCorrectionConfig = this.位置修正配置, this
            .MovementPositionCurve = this.运动位置曲线, this.MovementProcessDirection = this.运动过程朝向, this
            .EndLocationDetection = this.终点贴地检测, this.EndLocationDetectionDist = this.终点贴地检测距离, this
            .MaxMoveDistance = this.最大位移距离, this.MaxMoveSpeed = this.最大移动速度, this.运动轨迹曲线关键点 && !this
            .SplineCurves && (this.SplineCurves = new SplineCurve_1.SplineCurve), this.目标位置偏移 && (this
                .TargetPositionOffset ? this.TargetPositionOffset.DeepCopy(this.目标位置偏移) : this
                .TargetPositionOffset = this.目标位置偏移 ? Vector_1.Vector.Create(this.目标位置偏移) : void 0)
    }
    InitCacheVariable() {
        this.InitCacheVar || (this.InitCacheVar = !0, this.TmpVector = Vector_1.Vector.Create(), this
            .TmpVector2 = Vector_1.Vector.Create(), this.TmpVector3 = Vector_1.Vector.Create(), this
            .TmpVector4 = Vector_1.Vector.Create(), this.TmpRotator = Rotator_1.Rotator.Create(), this
            .TmpQuat = Quat_1.Quat.Create(), this.TmpQuat2 = Quat_1.Quat.Create(), this.TmpTransform =
            Transform_1.Transform.Create(), this.ParamMap = new Map, this.ParamPool = [])
    }
    InitCharacterParam(i, s) {
        var e = i.Entity.GetComponent(45);
        if (e) {
            let t = this.ParamMap.get(i.Entity.Id);
            return (t = t || (this.ParamPool.length ? this.ParamPool.pop() : new PositionBranchTargetParams))
                .InitLocation.DeepCopy(i.ActorLocationProxy), t.CharActorComp = i, t.CharUnifiedComp = i.Entity
                .GetComponent(189), t.CharSkillComp = e, t.RefreshTarget(this.TargetParam, this
                    .TargetSocketPosition, this.PositionDatumTarget, this.TargetParamType), t
                .LastSplineDistance = 0, t.NowTime = 0, t.TotalTime = s, t.FlyingMove = 1 !== t.CharActorComp
                .MoveComp.CharacterMovement?.MovementMode && 2 !== t.CharActorComp.MoveComp.CharacterMovement
                ?.MovementMode, this.ParamMap.set(i.Entity.Id, t), t.TargetActorComp || Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("Movement", 42, "TsAnimNotifyStateCurveMove.InitCharacterParam没有目标"), t
        }
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 42,
            "TsAnimNotifyStateCurveMove.InitCharacterParam没有技能组件", ["Actor", i.Actor.GetName()])
    }
    CheckUseCondition(t) {
        var i, s;
        return 0 === (this.SkillBehaviorCondition?.Num() ?? 0) || (i = (t = t.CharacterActorComponent.Entity)
            .GetComponent(45), s = t.GetComponent(45)
            ?.CurrentSkill, i && s ? (t = {
                Entity: t,
                SkillComponent: i,
                Skill: s
            }, !!SkillBehaviorCondition_1.SkillBehaviorCondition.SatisfyGroup(this
                .SkillBehaviorCondition, this.SkillBehaviorConditionFormula, t) || (Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("Movement", 42,
                "TsAnimNotifyStateCurveMove.CheckUseCondition不满足使用条件"), !1)) : (Log_1.Log.CheckWarn() &&
                Log_1.Log.Warn("Movement", 42, "TsAnimNotifyStateCurveMove.CheckUseCondition没有技能组件"), !1))
    }
    K2_NotifyBegin(t, i, s) {
        if (!GlobalData_1.GlobalData.GameInstance) return this.EditorUpdateSplineCurve(), !1;
        this.InitCacheVariable();
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        var e = t.CharacterActorComponent;
        if (!e) return !1;
        this.Initialize();
        s = this.InitCharacterParam(e, s);
        if (!s) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42,
            "TsAnimNotifyStateCurveMove初始化角色参数失败"), !1;
        if (s.AllowMovement) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42,
            "TsAnimNotifyStateCurveMove正在移动中"), !1;
        if (this.SplineCurves?.Init(this.运动轨迹曲线关键点, this.运动轨迹曲线插值ReparamTable), this.SkillBehaviorCondition && !
            this.CheckUseCondition(t)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42,
            "TsAnimNotifyStateCurveMove不满足技能使用条件"), !1;
        s.TargetOffset.DeepCopy(this.目标位置偏移), this.GetTargetPos(s, s.TargetPos), s.LastTargetPos.DeepCopy(s
            .TargetPos);
        var t = this.GetTowardVector(s, s.TargetVec);
        return t < MIN_MOVE_DISTANCE || s.TargetVec.SizeSquared2D() < MIN_MOVE_DISTANCE_SQUARED ? (Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("Movement", 42, "TsAnimNotifyStateCurveMove距离异常，不移动", [
                    "CurrentLocation", s.CharActorComp.ActorLocationProxy
                ], ["TargetPos", s.TargetPos], ["dist", t], ["distSquared2D", s.TargetVec.SizeSquared2D()]), !1
                ) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "TsAnimNotifyStateCurveMove移动", [
                    "CurrentLocation", s.CharActorComp.ActorLocationProxy
                ], ["TargetPos", s.TargetPos], ["dist", t], ["distSquared2D", s.TargetVec.SizeSquared2D()]),
                this.IgnoreObstacle && (t = e.Entity.GetComponent(192)) && t.SetStepHeight(s.CharActorComp
                    .HalfHeight), this.运动轨迹曲线关键点 && this.SplineCurves && this.InitSplineTransform(s) ? (Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "TsAnimNotifyStateCurveMove.曲线移动"), s
                    .AlongStraightLine = !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                    "TsAnimNotifyStateCurveMove.直线移动"), s.AlongStraightLine = !0), s.AllowMovement = !0)
    }
    K2_NotifyTick(t, i, s) {
        if (s < MathUtils_1.MathUtils.KindaSmallNumber) return !1;
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        t = t.CharacterActorComponent, t = this.ParamMap.get(t.Entity.Id);
        if (!t || !t.AllowMovement) return !1;
        if (t.CharSkillComp?.IsSkillMontageInvalid(i.GetName())) return !1;
        if (t.CanSetActorTargetPos = !1, !this.SplineCurves || t.AlongStraightLine) return !!t
            .AlongStraightLine && (t.RefreshTarget(this.TargetParam, this.TargetSocketPosition, this
                    .PositionDatumTarget, this.TargetParamType), t.TargetActorComp ? (this.MoveToTarget(s,
                    t), t.LastLocation.DeepCopy(t.CharActorComp.ActorLocationProxy)) : Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Movement", 42, "TsAnimNotifyStateCurveMove.直线移动无目标"), t
                .NowTime += s, !0);
        if (t.RefreshTarget(this.TargetParam, this.TargetSocketPosition, this.PositionDatumTarget, this
                .TargetParamType), t.TargetActorComp ? (this.MoveToTargetAlongSpline(s, t), t.LastLocation
                .DeepCopy(t.CharActorComp.ActorLocationProxy)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Movement", 42, "TsAnimNotifyStateCurveMove.沿样条移动无目标"), t.NowTime += s, this.DebugMode) {
            var e = this.SplineCurves.GetSplinePointsNum();
            for (let t = 0; t < e; t++) this.SplineCurves.GetWorldLocationAtSplinePoint(t, this.TmpVector), this
                .DebugDraw(this.TmpVector.ToUeVector(), ColorUtils_1.ColorUtils.LinearYellow)
        }
        return !0
    }
    K2_NotifyEnd(t, i) {
        var s, e, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t = t.CharacterActorComponent, !!(s = this.ParamMap
            .get(t.Entity.Id))) && (this.IgnoreObstacle && (e = t.Entity.GetComponent(192)) && e
            .ResetStepHeight(), s.AllowMovement = !1, this.IgnoreObstacle && (s.CanSetActorTargetPos &&
                Vector_1.Vector.Dist(s.TargetPos, s.CharActorComp.ActorLocationProxy) > MIN_MOVE_DISTANCE &&
                (s.CharActorComp.SetActorLocation(s.TargetPos.ToUeVector(),
                    "TsAnimNotifyStateCurveMove.技能曲线移动穿越障碍物结束", !1), Log_1.Log.CheckWarn()) && Log_1.Log
                .Warn("Movement", 42, "技能曲线移动穿越障碍物结束SetActorLocation到终点"), s.CanSetActorTargetPos = !1),
            this.ParamMap.delete(t.Entity.Id), s.Clear(), this.ParamPool.push(s), !0)
    }
    InitSplineTransform(t) {
        var i = this.SplineCurves?.GetSplineLength();
        if (!i) return !1;
        var s = t.TargetVec.Size(),
            e = this.SplineCurves.GetSplinePointsNum(),
            e = (this.SplineCurves.GetWorldLocationAtSplinePoint(0, this.TmpVector3), this.SplineCurves
                .GetWorldLocationAtSplinePoint(e - 1, this.TmpVector2), this.TmpVector3.SubtractionEqual(this
                    .TmpVector2), this.TmpVector3.Size());
        if (i < MIN_UPDATE_SPLINE_LENGTH || s < MIN_UPDATE_SPLINE_LENGTH || e < 1) return Log_1.Log
        .CheckError() && Log_1.Log.Error("Movement", 42, "TsAnimNotifyStateCurveMove.样条总长度太短", ["splineLen",
                i
            ], ["distance", s], ["splineLineLength", e]), !1;
        this.TmpVector.DeepCopy(Vector_1.Vector.ForwardVectorProxy), MathUtils_1.MathUtils
            .LookRotationForwardFirst(t.TargetVec, Vector_1.Vector.UpVectorProxy, this.TmpQuat), MathUtils_1
            .MathUtils.LookRotationForwardFirst(this.TmpVector3, Vector_1.Vector.UpVectorProxy, this.TmpQuat2),
            this.TmpQuat2.Inverse(this.TmpQuat2), this.TmpQuat.RotateVector(this.TmpVector, this.TmpVector),
            this.TmpQuat2.RotateVector(this.TmpVector, this.TmpVector), this.TmpVector.UnaryNegation(this
                .TmpVector), this.TmpVector.Z = -this.TmpVector.Z, this.TmpVector.ToOrientationQuat(this
                .TmpQuat2);
        var h = s / e,
            h = (this.TmpVector2.DeepCopy(this.SplineCurves.SplineTransform.GetScale3D()), h > MathUtils_1
                .MathUtils.KindaSmallNumber && this.TmpVector2.MultiplyEqual(h), this.DebugMode && (Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Movement", 42, "InitSplineTransform", ["InitLocation", t
                        .InitLocation
                    ], ["this.TmpQuat2", this.TmpQuat2], ["this.TmpVector", this.TmpVector], ["scale", h]), this
                    .DebugDraw(t.TargetPos.ToUeVector(), ColorUtils_1.ColorUtils.LinearBlack, 40)), this
                .TmpTransform.Set(t.InitLocation, this.TmpQuat2, this.TmpVector2), this.SplineCurves
                .SetSplineTransform(this.TmpTransform, !1), this.SplineCurves.GetWorldLocationAtSplinePoint(0,
                    this.TmpVector), Vector_1.Vector.DistSquared(this.TmpVector, t.InitLocation)),
            o = Vector_1.Vector.DistSquared(this.TmpVector, t.CharActorComp.ActorLocationProxy);
        return h > MIN_UPDATE_SPLINE_LENGTH_SQUARED || o > MIN_UPDATE_SPLINE_LENGTH_SQUARED ? (Log_1.Log
            .CheckError() && Log_1.Log.Error("Movement", 42, "初始点位置和样条第一个点位置距离太远了。", ["样条点和初始点距离Squared",
                h], ["样条点和当前坐标距离Squared", o], ["startLocation", this.TmpVector], ["ActorLocation", t
                    .CharActorComp?.ActorLocationProxy
                ]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "样条移动", ["Location", t
            .CharActorComp.ActorLocationProxy
        ], ["TargetPos", t.TargetPos], ["splineLen", i], ["distance", s], ["splineLineLength", e]), !0)
    }
    GetTargetPos(t, i) {
        if (3 === this.TargetParamType) {
            var s = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(t
                .CharActorComp.Entity.Id, this.TargetParam);
            if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42,
                "TsAnimNotifyStateCurveMove 传入目标黑板类型为坐标点，但是黑板里没有这个Vector", ["EntityId", t.CharActorComp
                    .Entity.Id
                ], ["Key", this.TargetParam], ["Value", s]), void i.DeepCopy(t.CharActorComp
                .ActorLocationProxy);
            i.Set(s.X, s.Y, s.Z)
        } else {
            if (!t.RefreshTarget(this.TargetParam, this.TargetSocketPosition, this.PositionDatumTarget, this
                    .TargetParamType)) return void i.DeepCopy(t.CharActorComp.ActorLocationProxy);
            t.SocketName && t.TargetCharActorComp?.Actor ? i.FromUeVector(t.TargetCharActorComp.Actor.Mesh
                .D_GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName(t.SocketName))) : i.DeepCopy(t
                .TargetActorComp.ActorLocationProxy)
        }
        if (this.TargetPositionOffset) {
            switch (this.DebugMode && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                    "目标位置偏移前目标点坐标 ", ["TargetPos", i]), this.DebugDraw(i.ToUeVector(), new UE.LinearColor(1,
                    .5, 0, 0))), t.TargetOffset.DeepCopy(this.TargetPositionOffset), this.TmpVector.Reset(),
                this.OffsetDirectionDatum) {
                case 0:
                    t.CharActorComp && this.TmpVector.DeepCopy(t.CharActorComp.ActorForwardProxy);
                    break;
                case 2:
                    t.CharActorComp && (3 === this.TargetParamType ? (this.TmpVector.DeepCopy(i), this.TmpVector
                        .SubtractionEqual(t.CharActorComp.ActorLocationProxy)) : t.TargetActorComp && (
                        this.TmpVector.DeepCopy(t.TargetActorComp.ActorLocationProxy), this.TmpVector
                        .SubtractionEqual(t.CharActorComp.ActorLocationProxy)));
                    break;
                case 1:
                    3 === this.TargetParamType ? Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42,
                        "TsAnimNotifyStateCurveMove 传入目标黑板类型为坐标点，偏移方向基准不应该选TargetPosition", ["EntityId", t
                            .CharActorComp.Entity.Id
                        ], ["Key", this.TargetParam]) : t.TargetActorComp && this.TmpVector.DeepCopy(t
                        .TargetActorComp.ActorForwardProxy)
            }
            this.TmpVector.IsNearlyZero() || (this.ProjectionGravityDirection && GravityUtils_1.GravityUtils
                    .ConvertToPlanarVectorForActor(t.CharActorComp, this.TmpVector), this.TmpVector.Normalize(),
                    this.TmpVector.Rotation(this.TmpRotator), this.TmpRotator.Quaternion(this.TmpQuat), this
                    .TmpQuat.RotateVector(t.TargetOffset, t.TargetOffset)), i.AdditionEqual(t.TargetOffset),
                this.EndLocationDetection && t.CharActorComp && this.DetectFloor(t.CharActorComp, i)
        }
    }
    DetectFloor(t, i) {
        var s = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
        s.WorldContextObject = t.Actor, s.Radius = t.ScaledRadius, this.DebugMode && s.SetDrawDebugTrace(2), s
            .ActorsToIgnore.Empty(), s.ActorsToIgnore.Add(t.Actor);
        for (const e of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) s.ActorsToIgnore.Add(e);
        return this.TmpVector.DeepCopy(i), TraceElementCommon_1.TraceElementCommon.SetStartLocation(s, this
                .TmpVector), this.TmpVector.DeepCopy(i), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t,
                this.TmpVector, -this.EndLocationDetectionDist), TraceElementCommon_1.TraceElementCommon
            .SetEndLocation(s, this.TmpVector), TraceElementCommon_1.TraceElementCommon.ShapeTrace(t.Actor
                .CapsuleComponent, s, PROFILE_KEY, PROFILE_KEY) ? (TraceElementCommon_1.TraceElementCommon
                .GetHitLocation(s.HitResult, 0, i), GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, i, t
                    .ScaledHalfHeight), this.DebugMode && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement",
                    42, "终点检测地面 ", ["TargetPos", i]), this.DebugDraw(i.ToUeVector(), ColorUtils_1.ColorUtils
                    .LinearCyan), s.SetDrawDebugTrace(0)), !0) : (this.DebugMode && s.SetDrawDebugTrace(0), !1)
    }
    PositionCorrection(e, h, o) {
        if (this.MakePositionCorrection && this.PositionCorrectionConfig && 0 === this.PositionCorrectionConfig
            .ActionType) {
            var r = e.CharActorComp;
            let i = h.ToUeVector(),
                t = r.ActorForward;
            var a, n = this.TmpVector2;
            if (n.DeepCopy(i), this.PositionCorrectionConfig.LocationOffset && !this.PositionCorrectionConfig
                .LocationOffset.IsNearlyZero(MathUtils_1.MathUtils.KindaSmallNumber)) {
                switch (this.PositionCorrectionConfig.LocationType) {
                    case 0:
                        break;
                    case 1:
                        e.CharSkillComp && e.CharSkillComp.SkillTarget && ([i, t] = (0, SkillBehaviorMisc_1
                                .getLocationAndDirection)(e.CharSkillComp.SkillTarget.Entity.GetComponent(1)
                                .Owner), i = e.CharSkillComp.GetTargetTransform()
                            .GetLocation());
                        break;
                    case 2:
                        var _ = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(
                                36)
                            .GetCurrentTarget();
                        _ && ([i, t] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(_.Entity.GetComponent(1)
                            .Owner));
                        break;
                    case 3:
                        [i, t] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(Global_1.Global
                        .BaseCharacter);
                        break;
                    case 4:
                        e.CharActorComp && (_ = ModelManager_1.ModelManager.CreatureModel.GetEntity(e
                                .CharActorComp.Entity.GetComponent(0)
                                .GetSummonerId())
                            ?.Entity?.GetComponent(1), [i, t] = (0, SkillBehaviorMisc_1
                                .getLocationAndDirection)(_.Owner));
                        break;
                    case 5:
                        [i, t] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(ModelManager_1.ModelManager
                            .CameraModel.MainModel.FightCamera.GetComponent(4)
                            .CameraActor);
                        break;
                    case 6:
                        e.CharActorComp && (_ = ControllerHolder_1.ControllerHolder.BlackboardController
                            .GetVectorValueByEntity(e.CharActorComp.Entity.Id, this.TargetParam), i =
                            WorldGlobal_1.WorldGlobal.ToUeVector(_));
                        break;
                    case 7:
                        e.CharActorComp && (_ = ControllerHolder_1.ControllerHolder.BlackboardController
                            .GetIntValueByEntity(e.CharActorComp.Entity.Id, this.TargetParam), (_ =
                                EntitySystem_1.EntitySystem.Get(_))
                            ?.Valid) && ([i, t] = (0, SkillBehaviorMisc_1.getLocationAndDirection)(_
                            .GetComponent(183)
                            .Owner))
                }
                switch (this.PositionCorrectionConfig.LocationForwardType) {
                    case 0:
                        break;
                    case 1:
                        t = r.Actor.D_GetActorForwardVector();
                        break;
                    case 2:
                        var v = r.ActorLocation.op_Subtraction(i);
                        t.Set(v.X, v.Y, 0);
                        break;
                    case 3:
                        v = i.op_Subtraction(Global_1.Global.CharacterCameraManager.D_GetCameraLocation());
                        t.Set(v.X, v.Y, 0)
                }
                n.DeepCopy(i);
                var l = new UE.TransformDouble(t.Rotation(), i, Vector_1.Vector.OneVectorDouble),
                    c = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.PositionCorrectionConfig
                        .LocationOffset);
                i = l.TransformPositionNoScale(c), this.DebugMode && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Movement", 42, "位置基准偏移", ["startLocation", n], ["targetLocation", i], ["direction", t],
                    ["LocationOffset", this.PositionCorrectionConfig.LocationOffset])
            }
            if (this.PositionCorrectionConfig.Restrict) {
                let t = r.ActorLocation;
                switch (this.PositionCorrectionConfig.RestrictType) {
                    case 0:
                        t = Global_1.Global.BaseCharacter.D_K2_GetActorLocation();
                        break;
                    case 1:
                        break;
                    case 2:
                        r.Entity.GetComponent(0)
                            .IsMonster() && (a = r.GetInitLocation(), t.Set(a.X, a.Y, a.Z))
                }
                l = i.op_Subtraction(t)
                    .Size();
                l > this.PositionCorrectionConfig.RestrictDistance && (c = this.PositionCorrectionConfig
                        .RestrictDistance / l, MathUtils_1.MathUtils.LerpVector(t, i, c, i), this.DebugMode) &&
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "限制距离", ["center", t], [
                        "distance", l
                    ], ["targetLocation", i], ["rate", c])
            }
            let s = this.TmpVector3;
            if (s.DeepCopy(i), this.PositionCorrectionConfig.BestSpot) {
                switch (this.PositionCorrectionConfig.Strategy) {
                    case 0:
                        var M = (0, SkillBehaviorMisc_1.traceWall)(r, n, s, this.PositionCorrectionConfig
                            .DebugTrace);
                        if (!M) return;
                        s = M[1];
                        break;
                    case 2: {
                        let t = !1;
                        this.TmpVector4.Reset();
                        var L = this.TmpVector,
                            T = this.TmpVector4;
                        s.Subtraction(n, L);
                        for (const g of angles) {
                            L.RotateAngleAxis(g, Vector_1.Vector.UpVectorProxy, T), n.Addition(T, s);
                            var u = (0, SkillBehaviorMisc_1.traceWall)(r, n, s, this.PositionCorrectionConfig
                                .DebugTrace);
                            if (!u) return;
                            if (!u[0]) {
                                t = !0, s = u[1];
                                break
                            }
                        }
                        if (t) break;
                        return
                    }
                }
                l = (0, SkillBehaviorMisc_1.traceGroundWithGravity)(r, s, this.PositionCorrectionConfig
                    .DebugTrace);
                if (!l[0]) return;
                s = l[1], e.CanSetActorTargetPos = !0, this.DebugMode && Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Movement", 42, "最佳落脚点", ["targetLocation", i])
            }
            i = s.ToUeVector(), 0 < this.PositionCorrectionConfig.Navigation && !UE.NavigationSystemV1
                .D_K2_ProjectPointToNavigation(GlobalData_1.GlobalData.World, i, void 0, void 0, void 0,
                    queryExtent) ? (c = (0, puerts_1.$ref)(void 0), UE.NavigationSystemV1
                    .D_K2_GetRandomLocationInNavigableRadius(GlobalData_1.GlobalData.World, i, c, this
                        .PositionCorrectionConfig.Navigation) && o.DeepCopy((0, puerts_1.$unref)(c)), e
                    .CanSetActorTargetPos = !0) : (this.TmpVector.DeepCopy(i), this.TmpVector.SubtractionEqual(
                        n), h.Addition(this.TmpVector, o), this.DebugMode && Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Movement", 42, "加偏移量到最终坐标上", ["targetLocation", i], ["startLocationVec2", n], [
                        "this.TmpVector", this.TmpVector
                    ], ["targetPos", h], ["outPos", o]))
        }
    }
    GetTowardVector(t, i) {
        if (this.MakePositionCorrection && this.PositionCorrectionConfig && (this.DebugMode && (Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Movement", 42, "修正前目标点坐标 ", ["TargetPos", t.TargetPos], [
                        "CurrentDistance", Vector_1.Vector.Dist(t.CharActorComp.ActorLocationProxy, t
                            .TargetPos)
                    ]), this.DebugDraw(t.TargetPos.ToUeVector(), new UE.LinearColor(1, .5, 1, 0), 35)), this
                .PositionCorrection(t, t.LastTargetPos, t.TargetPos)), t.CharUnifiedComp?.PositionState ===
            CharacterUnifiedStateTypes_1.ECharPositionState.Ground && Vector_1.Vector.DistSquared2D(t.TargetPos,
                t.CharActorComp.ActorLocationProxy) < 1) return -1;
        this.DebugMode && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "位置修正后目标点坐标", ["TargetPos",
                t.TargetPos
            ], ["CurrentDistance", Vector_1.Vector.Dist(t.CharActorComp.ActorLocationProxy, t
                .TargetPos)]), this.DebugDraw(t.TargetPos.ToUeVector(), ColorUtils_1.ColorUtils.LinearRed,
                40)), t.TargetPos.Subtraction(t.CharActorComp.ActorLocationProxy, this.TmpVector), t.TargetPos
            .Subtraction(t.LastLocation, this.TmpVector2);
        var s = this.TmpVector.DotProduct(this.TmpVector2),
            e = this.TmpVector.Size();
        return e > this.MaxMoveDistance ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42,
            "目标点距离太远了，不动", ["dist", e], ["current", t.CharActorComp.ActorLocationProxy], ["TargetPos", t
                .TargetPos
            ]), -1) : (i.DeepCopy(this.TmpVector), s < 0 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "Movement", 42, "和上一次移动相比在后退"), -1) : e)
    }
    GetRate(t, i) {
        let s = 1;
        t = i.NowTime + t;
        return 1 < (s = i.TotalTime <= t ? 1 : this.MovementPositionCurve ? this.MovementPositionCurve
            .GetFloatValue(i.NowTime / i.TotalTime) : MathUtils_1.MathUtils.GetCubicValue(i.NowTime / i
                .TotalTime)) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "rate > 1", [
            "params.NowTime", i.NowTime
        ], ["params.TotalTime", i.TotalTime]), 1) : s
    }
    MoveToTarget(i, s) {
        s.TargetPos.DeepCopy(s.LastTargetPos), this.ContinuallyUpdateTargetPosition && (s.LastTargetPos
            .DeepCopy(s.TargetPos), this.GetTargetPos(s, s.TargetPos));
        var t = this.GetTowardVector(s, s.TargetVec),
            e = this.GetRate(i, s);
        if (!(e <= 0 || t < 0 || s.TargetVec.IsNearlyZero())) {
            Vector_1.Vector.Lerp(s.InitLocation, s.TargetPos, e, s.TargetVec), s.TargetVec.Subtraction(s
                    .CharActorComp.ActorLocationProxy, this.TmpVector3), this.DebugMode && UE
                .KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, s.CharActorComp
                    .ActorLocation, s.TargetVec.ToUeVector(), this.TmpVector3.Size(), ColorUtils_1.ColorUtils
                    .LinearWhite), s.TargetVec.DeepCopy(this.TmpVector3);
            let t = s.TargetVec.Size();
            if (this.MaxMoveSpeed > MathUtils_1.MathUtils.KindaSmallNumber && (t = Math.min(t, i * this
                    .MaxMoveSpeed)), !(s.CharUnifiedComp?.PositionState === CharacterUnifiedStateTypes_1
                    .ECharPositionState.Ground && t < 1) && (this.TmpVector3.Normalize(), this.TmpVector3
                    .MultiplyEqual(t), s.LastLocation.Subtraction(s.CharActorComp.ActorLocationProxy, this
                        .TmpVector), this.TmpVector.SizeSquared() > INVALID_LAST_LOCATION_THRESHOLD_SQUARED && (
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42, "LastLocation太远，很危险，无视掉", [
                            "Actor", s.CharActorComp?.Actor.GetName()
                        ], ["Last", s.LastLocation], ["ActorLast", s.CharActorComp?.LastActorLocation], [
                            "Now", s.CharActorComp?.ActorLocationProxy
                        ], ["this.TargetVec", s.TargetVec], ["this.TmpVector", this.TmpVector], [
                            "this.TmpVector3", this.TmpVector3
                        ]), this.TmpVector3.Reset()), this.DebugMode && (Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Movement", 42, "TsAnimNotifyStateCurveMove.MoveToTarget", ["rate", e], [
                            "maxDist", t
                        ], ["MoveVec", this.TmpVector3], ["ActorLocation", s.CharActorComp
                            .ActorLocationProxy
                        ], ["LastTargetPos", s.LastTargetPos], ["TargetVec", s.TargetVec]), this.TmpVector2
                        .DeepCopy(s.CharActorComp.ActorLocationProxy), this.TmpVector2.AdditionEqual(this
                            .TmpVector3), this.DebugDraw(this.TmpVector2.ToUeVector(), ColorUtils_1.ColorUtils
                            .LinearWhite)), this.TmpVector.DeepCopy(this.TmpVector3), s.FlyingMove ? (s
                        .CharActorComp.AddActorWorldOffset(this.TmpVector.ToUeVector(),
                            "TsAnimNotifyStateCurveMove直线移动.AddActorWorldOffset", !0), s.CharActorComp
                        .ResetAllCachedTime()) : s.CharActorComp.MoveComp.MoveCharacter(this.TmpVector, i,
                        "TsAnimNotifyStateCurveMove直线移动"), 1 !== e)) switch (this.MovementProcessDirection) {
                case 2:
                    s.TargetPos.Subtraction(s.CharActorComp.ActorLocationProxy, this.TmpVector), MathUtils_1
                        .MathUtils.LookRotationUpFirst(this.TmpVector, Vector_1.Vector.UpVectorProxy, this
                            .TmpQuat), this.TmpQuat.Rotator(this.TmpRotator), s.CharActorComp
                        .SetActorRotation(this.TmpRotator.ToUeRotator(),
                            "TsAnimNotifyStateCurveMove.TowardsTarget", !1);
                    break;
                case 1:
                    s.TargetPos.Subtraction(s.InitLocation, this.TmpVector), MathUtils_1.MathUtils
                        .LookRotationUpFirst(this.TmpVector, Vector_1.Vector.UpVectorProxy, this.TmpQuat),
                        this.TmpQuat.Rotator(this.TmpRotator), s.CharActorComp.SetActorRotation(this
                            .TmpRotator.ToUeRotator(), "TsAnimNotifyStateCurveMove.AlongTrack", !1)
            }
        }
    }
    MoveToTargetAlongSpline(i, s) {
        s.TargetPos.DeepCopy(s.LastTargetPos), this.ContinuallyUpdateTargetPosition && (s.LastTargetPos
            .DeepCopy(s.TargetPos), this.GetTargetPos(s, s.TargetPos));
        var e = this.GetTowardVector(s, s.TargetVec),
            h = this.GetRate(i, s);
        if (!(h <= 0 || e < 0)) {
            this.ContinuallyUpdateTargetPosition && 0 < h && (r = this.SplineCurves.GetSplinePointsNum(), this
                    .SplineCurves.GetWorldLocationAtSplinePoint(r - 1, this.TmpVector), 100 < (a = Vector_1
                        .Vector.DistSquared(this.TmpVector, s.TargetPos))) && a <
                INVALID_LAST_LOCATION_THRESHOLD_SQUARED && (this.SplineCurves.SetLocationAtSplinePoint(r - 1, s
                    .TargetPos, 1, !0), this.DebugMode) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement",
                    42, "SetLocationAtSplinePoint ", ["changeDist", a], ["TargetPos", s.TargetPos], [
                        "SplinePoint", this.TmpVector
                    ]);
            var o, r = this.SplineCurves.GetSplineLength(),
                a = r * h,
                n = i * this.MaxMoveSpeed,
                a = (s.LastSplineDistance = a, n > MathUtils_1.MathUtils.KindaSmallNumber && (o = s
                        .LastSplineDistance + n, s.LastSplineDistance = Math.min(a, o)), this.SplineCurves
                    .GetTransformAtDistanceAlongSpline(Math.min(s.LastSplineDistance, this.SplineCurves
                        .GetSplineLength() - 1), 1, this.TmpTransform), this.TmpTransform.GetLocation());
            this.TmpVector.DeepCopy(a), this.TmpVector.SubtractionEqual(s.CharActorComp.ActorLocationProxy),
                this.DebugMode && UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, s
                    .CharActorComp.ActorLocation, a.ToUeVector(), this.TmpVector.Size(), ColorUtils_1.ColorUtils
                    .LinearWhite);
            let t = this.TmpVector.Size();
            if (n > MathUtils_1.MathUtils.KindaSmallNumber && (t = Math.min(t, n)), !(s.CharUnifiedComp
                    ?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && t < 1) && (
                    this.TmpVector.Normalize(), this.TmpVector.MultiplyEqual(t), this.DebugMode && (Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("Movement", 42,
                            "TsAnimNotifyStateCurveMove.MoveToTargetAlongSpline", ["MoveVec", this.TmpVector], [
                                "MoveVecSize", this.TmpVector?.Size()
                            ], ["dist", e], ["rate", h], ["SplineLength", r], ["this.TargetVec", s.TargetVec], [
                                "this.TargetPos", s.TargetPos
                            ]), this.DebugDraw(a.ToUeVector(), ColorUtils_1.ColorUtils.LinearWhite)), s
                    .LastLocation.Subtraction(s.CharActorComp.ActorLocationProxy, this.TmpVector2), this
                    .TmpVector2.SizeSquared() > INVALID_LAST_LOCATION_THRESHOLD_SQUARED && (Log_1.Log
                        .CheckWarn() && Log_1.Log.Warn("Movement", 42, "LastLocation太远，很危险，无视掉", ["Actor", s
                            .CharActorComp?.Actor.GetName()
                        ], ["Last", s.LastLocation], ["ActorLast", s.CharActorComp?.LastActorLocation], [
                            "Now", s.CharActorComp?.ActorLocationProxy
                        ], ["this.TargetVec", s.TargetVec], ["this.TmpVector", this.TmpVector]), this.TmpVector
                        .Reset()), s.FlyingMove ? (s.CharActorComp.AddActorWorldOffset(this.TmpVector
                            .ToUeVector(), "TsAnimNotifyStateCurveMove沿样条移动.AddActorWorldOffset", !0), s
                        .CharActorComp.ResetAllCachedTime()) : s.CharActorComp.MoveComp.MoveCharacter(this
                        .TmpVector, i, "TsAnimNotifyStateCurveMove沿样条移动"), 1 !== h)) switch (this
                .MovementProcessDirection) {
                case 2:
                    s.TargetPos.Subtraction(s.CharActorComp.ActorLocationProxy, this.TmpVector), MathUtils_1
                        .MathUtils.LookRotationUpFirst(this.TmpVector, s.CharActorComp.ActorUpProxy, this
                            .TmpQuat), this.TmpQuat.Rotator(this.TmpRotator), s.CharActorComp
                        .SetActorRotation(this.TmpRotator.ToUeRotator(),
                            "TsAnimNotifyStateCurveMove.TowardsTarget", !1);
                    break;
                case 1:
                    this.TmpQuat.FromUeQuat(this.TmpTransform.GetRotation()), this.TmpRotator.DeepCopy(this
                        .TmpQuat.Rotator()), s.CharActorComp.SetActorRotation(this.TmpRotator
                        .ToUeRotator(), "TsAnimNotifyStateCurveMove.AlongTrack", !1)
            }
        }
    }
    DebugDraw(t, i, s = DEBUG_RADIUS, e = DEBUG_DURATION) {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t, s, DEBUG_SEGMENTS, i, e)
    }
    GetNotifyName() {
        return "曲线定点位移"
    }
}
exports.default = TsAnimNotifyStateCurveMove;
//# sourceMappingURL=TsAnimNotifyStateCurveMove.js.map
