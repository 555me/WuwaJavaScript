"use strict";
var __decorate = this && this.__decorate || function(t, e, i, s) {
    var r, o = arguments.length,
        h = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(r = t[n]) && (h = (o < 3 ? r(h) : 3 < o ? r(e, i, h) : r(e, i)) || h);
    return 3 < o && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleMoveComponent = void 0;
const puerts_1 = require("puerts"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LogReportController_1 = require("../../../Module/LogReport/LogReportController"),
    LogReportDefine_1 = require("../../../Module/LogReport/LogReportDefine"),
    CharacterDriveVehicleComponent_1 = require("../../Character/Common/Component/CharacterDriveVehicleComponent"),
    VehicleMoveComponent_1 = require("../Common/VehicleMoveComponent"),
    VehiclePathMoveController_1 = require("../Controller/VehiclePathMoveController"),
    BRAKE_FORWARD_SPEED_THRESHOLD = 200,
    BRAKE_RIGHT_SPEED_THRESHOLD = 500,
    BACK_TIME_THRESHOLD = 100,
    DRIFT_INPUT_X_THRESHOLD = -MathUtils_1.MathUtils.SmallNumber,
    DRIFT_INPUT_Y_THRESHOLD = .5,
    DRIFT_SPEED_THRESHOLD = 500,
    tmpTrans = Transform_1.Transform.Create(),
    tmpQuat = Quat_1.Quat.Create(),
    tmpQuat2 = Quat_1.Quat.Create(),
    tmpVector = Vector_1.Vector.Create(),
    leftTurn90 = Rotator_1.Rotator.Create(0, -90, 0).Quaternion(),
    motorSubStateTagMap = new Map([
        [0, 902684215],
        [2, -1024257441],
        [1, -1024257441],
        [4, -1024257441],
        [3, -1330336472]
    ]);
let MotorcycleMoveComponent = class MotorcycleMoveComponent extends VehicleMoveComponent_1.VehicleMoveComponent {
    constructor() {
        super(...arguments), this.Nce = void 0, this.$zo = void 0, this.Ydl = Vector_1.Vector.Create(), this.oVf = Transform_1.Transform.Create(), this.VHf = (0, puerts_1.$ref)(void 0), this.HHf = new Set, this.jHf = new Set, this.iCu = 0, this.rCu = !1, this.uAf = !1, this.yLf = 0, this.SLf = 0, this.MLf = Vector_1.Vector.Create(), this.cAf = !1, this.dAf = !1, this.Aom = 1, this.bnf = 0, this.Rnf = 0, this.wnf = !1, this.Lnf = new Array, this.Pnf = new Array, this.Anf = 0, this.OnSkill = t => {
            var e;
            this.ActorComp?.IsAutonomousProxy && ((e = new LogReportDefine_1.MotorSkillLogEvent).i_skill_id = t.toString(), LogReportController_1.LogReportController.LogReport(e))
        }, this.qz = Stats_1.Stat.Create("BackingMotor"), this.wz = Stats_1.Stat.Create("super.OnTick"), this.Bz = Stats_1.Stat.Create("UpdateMoveState"), this.bz = Stats_1.Stat.Create("UpdateMoveBuff"), this.$Hf = Stats_1.Stat.Create("UpdateBaseMovement")
    }
    get BackBraking() {
        return this.rCu
    }
    set BackBraking(t) {
        this.rCu = t
    }
    get DriftingState() {
        return this.uAf
    }
    set DriftingState(t) {
        this.uAf !== t && ((this.uAf = t) ? (this.SLf = Time_1.Time.NowSeconds, this.yLf = 0, this.MLf.DeepCopy(this.ActorComp.ActorLocationProxy), this.TagComponent?.AddTag(312204375), 0 < this.bnf && this.$zo?.AddBuff(this.bnf, {
            InstigatorId: this.$zo.CreatureDataId,
            Reason: "漂移buff"
        })) : ((t = new LogReportDefine_1.MotorDriftLogEvent).i_drift_distance = Math.round(this.yLf / 100), t.i_drift_time = Math.round(Time_1.Time.NowSeconds - this.SLf), LogReportController_1.LogReportController.LogReport(t), this.TagComponent?.RemoveTag(312204375), 0 < this.bnf && this.$zo?.RemoveBuff(this.bnf, -1, "漂移buff")))
    }
    get FrontBrakingState() {
        return this.cAf
    }
    set FrontBrakingState(t) {
        this.cAf !== t && ((this.cAf = t) ? this.TagComponent?.AddTag(-1797666683) : this.TagComponent?.RemoveTag(-1797666683))
    }
    get BackBrakingState() {
        return this.dAf
    }
    set BackBrakingState(t) {
        this.dAf !== t && ((this.dAf = t) ? this.TagComponent?.AddTag(399362418) : this.TagComponent?.RemoveTag(399362418))
    }
    get MotorSubState() {
        return this.Aom
    }
    set MotorSubState(t) {
        var e, i;
        this.Aom !== t && (this.TagComponent && (e = motorSubStateTagMap.get(this.Aom)) !== (i = motorSubStateTagMap.get(t)) && (this.TagComponent.RemoveTag(e), this.TagComponent.AddTag(i)), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange, t, this.Aom), this.Aom = t)
    }
    get Dnf() {
        return this.wnf
    }
    set Dnf(t) {
        this.wnf !== t && (this.wnf = t, 0 < this.Rnf) && (this.wnf ? this.$zo?.AddBuff(this.Rnf, {
            InstigatorId: this.$zo.CreatureDataId,
            Reason: "倒车buff"
        }) : this.$zo?.RemoveBuff(this.Rnf, -1, "倒车buff"))
    }
    get CurrentMoveBuff() {
        return this.Anf
    }
    set CurrentMoveBuff(t) {
        this.Anf !== t && (0 < this.Anf && (this.$zo?.RemoveBuff(this.Anf, -1, "摩托移动buff"), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Test", 6, "MotorMoveBuff RemoveBuff " + this.Anf), this.Anf = t, 0 < this.Anf) && (this.$zo?.AddBuff(this.Anf, {
            InstigatorId: this.$zo.CreatureDataId,
            Reason: "摩托移动buff"
        }), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Test", 6, "MotorMoveBuff AddBuff " + this.Anf)
    }
    OnStart() {
        var t = super.OnStart(),
            i = (this.Nce = this.Entity.GetComponent(264), this.$zo = this.Entity.GetComponent(257), this.VehicleMovement?.ResetMotorcycle(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "Motorcycle Move OnStart", ["Result", t]), this.TagComponent.AddTag(-1024257441), this.Entity.GetComponent(246)?.Config?.Asset);
        if (i) {
            let e = i.非加速状态buff.Num();
            for (let t = this.Lnf.length = 0; t < e; ++t) {
                var s = i.非加速状态buff.Get(t);
                this.Lnf.push([s.Threshold, Number(s.BuffId)])
            }
            e = i.加速状态buff.Num();
            for (let t = this.Pnf.length = 0; t < e; ++t) {
                var r = i.加速状态buff.Get(t);
                this.Pnf.push([r.Threshold, Number(r.BuffId)])
            }
            this.bnf = Number(i.漂移buff), this.Rnf = Number(i.倒车buff), this.nVf(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.OnSkill)
        }
        return t
    }
    OnEnd() {
        var t = super.OnEnd();
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.OnSkill), this.TKf(), t
    }
    OnDisable(t) {
        super.OnDisable(t), this.TKf()
    }
    TKf() {
        this.Dnf = !1, this.DriftingState = !1, (this.CurrentMoveBuff = 0) < this.HHf.size && (this.HHf.clear(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.HHf))
    }
    SetInputOrder() {
        var i = this.ActorComp?.Actor.VehicleMovementComponent;
        if (i) {
            this.Ydl.DeepCopy(this.ActorComp.InputDirectProxy);
            let t = 0,
                e = this.BackBraking ? 1 : 0;
            this.TagComponent?.HasTag(-595765206) && (this.Ydl.X = 1), this.Ydl.X < 0 && !this.Dnf && (t = -this.Ydl.X, this.Ydl.X = 0), this.TagComponent?.HasTag(1325228559) && (this.Ydl.X = 0, t = 1, e = 1), (.99 <= t && .99 <= e || this.TagComponent?.HasTag(-2030050217)) && (this.Ydl.Y = 0), this.Nce ? (this.TmpVector.DeepCopy(this.Nce.MotorInputCache), Info_1.Info.IsPcInputModel() && !Info_1.Info.IsInGamepad() && (this.TmpVector.X = Math.min(0, this.TmpVector.X) + this.Nce.AirRotateInput), i.SetMotorInput(this.Ydl.ToUeVectorOld(), t, e, this.TmpVector.ToUeVectorOld())) : i.SetMotorInput(this.Ydl.ToUeVectorOld(), t, e, this.Ydl.ToUeVectorOld())
        }
    }
    OnTick(t) {
        var e, i;
        this.qz.Start(), this.Ydl.DeepCopy(this.ActorComp.InputDirectProxy), 0 <= this.Ydl.X || this.BackBraking ? (this.iCu = 0, this.Dnf = !1) : this.iCu < BACK_TIME_THRESHOLD ? (e = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorForwardProxy), i = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorRightProxy), Math.abs(i) > BRAKE_RIGHT_SPEED_THRESHOLD || e > BRAKE_FORWARD_SPEED_THRESHOLD ? this.iCu = 0 : this.iCu += Time_1.Time.DeltaTime, this.Dnf = this.iCu >= BACK_TIME_THRESHOLD) : this.Dnf = !0, this.qz.Stop(), this.wz.Start(), super.OnTick(t), this.wz.Stop(), this.Bz.Start(), this.XFr(), this.Bz.Stop(), this.bz.Start(), this.UpdateMoveBuff(), this.bz.Stop(), this.$Hf.Start(), this.WHf(), this.$Hf.Stop()
    }
    MoveAlongPath(e) {
        const i = VehiclePathMoveController_1.VehiclePathMoveController.CreateMotorcycleMoveTaskFromSplineId(this.Entity, e.SplineId);
        var t;
        i?.IsValid() && (e.ForceToFirstPoint ? (i.NeedSync = e.NeedSync ?? !0, i.SimulateRotation = e.SimulateRotation ?? !0, i.KeepForward = e.KeepForward ?? !1, i.EnableDynamicGravity(!!e.DynamicGravity), i.OnMoveEndHandle = t => {
            e.OnMoveEndHandle && e.OnMoveEndHandle(t), this.DebugCurve = void 0
        }, VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(i), this.DebugCurve = i.CurveInfo?.SplineCurve) : (t = e.StartFromNearest ? this.FindNearestNextPoint(i.CurveInfo.SplineCurve) : 0, i.JumpToPoint(t), i.GetTransformAtSplineIndex(t, this.TmpTrans), t = i.CurveInfo.SplineConfig?.TransitionSpeed || i.CurveInfo.SplineCurve.GetSplineLength() / i.CurveInfo.TotalTime, (t = VehiclePathMoveController_1.VehiclePathMoveController.CreateMotorcycleMoveToTask(this.Entity, this.TmpTrans, t))?.IsValid() ? (t.CurveInfo.SplineId = -e.SplineId, t.NeedSync = e.NeedSync ?? !0, t.SimulateRotation = !1, t.KeepForward = e.KeepForward ?? !1, t.OnMoveEndHandle = t => {
            t ? (VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(i), this.DebugCurve = i.CurveInfo?.SplineCurve, e.OnArriveStartPointHandle && e.OnArriveStartPointHandle(t)) : e.OnMoveEndHandle && e.OnMoveEndHandle(!1)
        }, i.NeedSync = e.NeedSync ?? !0, i.SimulateRotation = e.SimulateRotation ?? !0, i.KeepForward = e.KeepForward ?? !1, i.EnableDynamicGravity(!!e.DynamicGravity), i.OnMoveEndHandle = t => {
            e.OnMoveEndHandle && e.OnMoveEndHandle(t), this.DebugCurve = void 0
        }, VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(t), this.DebugCurve = t.CurveInfo?.SplineCurve) : (VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(i), this.DebugCurve = i.CurveInfo?.SplineCurve)))
    }
    UpdateMoveBuff() {
        var t, e, i = this.VehicleMovement.MotorAccelConfig.MaxSpeed,
            s = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorForwardProxy) / i;
        let r = !1;
        for ([t, e] of this.TagComponent?.HasTag(-595765206) ? this.Pnf : this.Lnf)
            if (s < t) {
                this.CurrentMoveBuff = e, r = !0;
                break
            } r || (this.CurrentMoveBuff = 0)
    }
    XFr() {
        this.MotorSubState = this.VehicleMovement.MotorSubState, this.DriftingState = this.BackBraking && this.ActorComp.InputDirectProxy.X > DRIFT_INPUT_X_THRESHOLD && Math.abs(this.ActorComp.InputDirectProxy.Y) > DRIFT_INPUT_Y_THRESHOLD && this.Speed > DRIFT_SPEED_THRESHOLD && 1 === this.MotorSubState, this.DriftingState && (this.yLf += Vector_1.Vector.Dist(this.ActorComp.ActorLocationProxy, this.MLf), this.MLf.DeepCopy(this.ActorComp.ActorLocationProxy));
        var t = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorForwardProxy);
        this.DriftingState || t < BRAKE_FORWARD_SPEED_THRESHOLD || this.TagComponent?.HasTag(1325228559) || 1 !== this.MotorSubState && 2 !== this.MotorSubState ? (this.FrontBrakingState = !1, this.BackBrakingState = !1) : (this.FrontBrakingState = !this.Dnf && this.ActorComp.InputDirectProxy.X < 0, this.BackBrakingState = this.BackBraking)
    }
    WHf() {
        this.VehicleMovement?.GetBaseMovement(this.VHf);
        var t, e = (0, puerts_1.$unref)(this.VHf),
            i = e.Num();
        let s = !0;
        this.jHf.clear();
        for (let t = 0; t < i; ++t) {
            var r = e.Get(t);
            this.jHf.add(r), s &&= this.HHf.has(r)
        }(s &&= this.HHf.size === this.jHf.size) || (t = this.HHf, this.HHf = this.jHf, this.jHf = t, this.jHf.clear(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleBaseMovementChanged, this.HHf))
    }
    nVf() {
        var t, e, i = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("MotorGetOnSeatTrans");
        i && 9 <= i.length && (t = Vector_1.Vector.Create(i[0], i[1], i[2]), e = Rotator_1.Rotator.Create(i[3], i[4], i[5]), i = Vector_1.Vector.Create(i[6], i[7], i[8]), this.oVf.SetLocation(t), this.oVf.SetRotation(e.Quaternion()), this.oVf.SetScale3D(i))
    }
    GetMotorcycleSummonTrans(t, e) {
        var i = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        if (i) {
            e = e || this.oVf.ToUeTransformOld(), e = (tmpTrans.FromUeTransform(e), leftTurn90.Multiply(tmpTrans.GetRotation(), tmpQuat2), tmpQuat2.Inverse(tmpQuat), i.ActorQuatProxy.Multiply(tmpQuat, tmpQuat2), tmpTrans.SetRotation(tmpQuat2), leftTurn90.RotateVector(tmpTrans.GetLocation(), tmpVector), tmpVector.Z += i.HalfHeight - CharacterDriveVehicleComponent_1.DEFAULT_SITTING_HEIGHT, tmpQuat2.RotateVector(tmpVector, tmpVector), i.ActorLocationProxy.Subtraction(tmpVector, tmpVector), tmpTrans.SetLocation(tmpVector), ModelManager_1.ModelManager.TraceElementModel.GetActorTrace());
            if (e.WorldContextObject = this.VehicleMovement?.GetOwner(), e.Radius = 5, TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, i.ActorLocationProxy), TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, tmpVector), TraceElementCommon_1.TraceElementCommon.ShapeTrace(i.Actor.CapsuleComponent, e, "SummonAndRideMotorcycle", "SummonAndRideMotorcycle")) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "SummonAndRideMotorcycle  Error. Block.", ["Actor", i.Actor.GetName()], ["tmpTrans", tmpTrans]);
            else {
                if (this.VehicleMovement?.IsValidTransform(tmpTrans.ToUeTransform(), void 0)) return tmpTrans;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "SummonAndRideMotorcycle Error. Not ValidTrans.", ["Actor", i.Actor.GetName()], ["tmpTrans", tmpTrans])
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "SummonAndRideMotorcycle Error. No ActorComp.", ["ActorEntityId", t])
    }
    UpdateUeMovementDisableState(t) {
        0 < this.HHf.size ? (this.StopMoveContinuousTime = 0, this.EnableUeMovementTick("CurrentBaseMovement不为空")) : super.UpdateUeMovementDisableState(t)
    }
};
MotorcycleMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(265)], MotorcycleMoveComponent), exports.MotorcycleMoveComponent = MotorcycleMoveComponent;
//# sourceMappingURL=MotorcycleMoveComponent.js.map