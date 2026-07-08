"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var h;
    r = arguments.length;
    o = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (o = (r < 3 ? h(o) : 3 < r ? h(e, i, o) : h(e, i)) || o);
    return 3 < r && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleMoveComponent = void 0;
const puerts_1 = require("puerts");
Log_1 = require("../../../../Core/Common/Log");
Stats_1 = require("../../../../Core/Common/Stats");
Time_1 = require("../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../../GameSettings/GameSettingsManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
LogReportController_1 = require("../../../Module/LogReport/LogReportController");
LogReportDefine_1 = require("../../../Module/LogReport/LogReportDefine");
GravityUtils_1 = require("../../../Utils/GravityUtils");
CharacterDriveVehicleComponent_1 = require("../../Character/Common/Component/CharacterDriveVehicleComponent");
VehicleMoveComponent_1 = require("../Common/VehicleMoveComponent");
VehiclePathMoveController_1 = require("../Controller/VehiclePathMoveController");
BRAKE_FORWARD_SPEED_THRESHOLD = 200;
BRAKE_RIGHT_SPEED_THRESHOLD = 500;
BACK_TIME_THRESHOLD = 100;
SIDE_SLIDE_SPEED_THRESHOLD = 200;
DRIFT_INPUT_X_THRESHOLD = -MathUtils_1.MathUtils.SmallNumber;
DRIFT_INPUT_Y_THRESHOLD = .5;
DRIFT_SPEED_THRESHOLD = 500;
CHECK_ALLOW_SOAR_PERIOD = 200;
CHECK_ALLOW_SOAR_HEIGHT_THRESHOLD = 100;
ALLOW_SOAR_HEIGHT = 800;
tmpTrans = Transform_1.Transform.Create();
tmpQuat = Quat_1.Quat.Create();
tmpQuat2 = Quat_1.Quat.Create();
tmpVector = Vector_1.Vector.Create();
leftTurn90 = Rotator_1.Rotator.Create(0, -90, 0).Quaternion();
driftModelTagMap = new Map([[1, 1278819615]]);
motorSubStateTagMap = new Map([[0, 902684215], [2, -841206964], [1, 1312234607], [4, 208160357], [3, -936354967], [5, -1809415382]]);
let MotorcycleMoveComponent = class MotorcycleMoveComponent extends VehicleMoveComponent_1.VehicleMoveComponent
{
    constructor()
    {
        super(...arguments);
        this.$zo = void 0;
        this.ph_ = void 0;
        this.Ydl = Vector_1.Vector.Create();
        this.XQf = Transform_1.Transform.Create();
        this.iig = (0, puerts_1.$ref)(void 0);
        this.rig = new Set;
        this.oig = new Set;
        this.$dv = 0;
        this.iCu = 0;
        this.rCu = !1;
        this.S2f = !1;
        this.DBf = 0;
        this.UBf = 0;
        this.xBf = Vector_1.Vector.Create();
        this.M2f = !1;
        this.E2f = !1;
        this.sav = !1;
        this.Aom = 1;
        this.oop = 0;
        this.rOp = Vector_1.Vector.Create();
        this.nop = !1;
        this.ahf = 0;
        this.hhf = 0;
        this.lhf = !1;
        this._hf = new Array;
        this.uhf = new Array;
        this.sop = new Array;
        this.chf = 0;
        this.yvg = void 0;
        this.o1v = void 0;
        this.OnSkill = t =>
        {
            var e;
            this.ActorComp?.IsAutonomousProxy && ((e = new LogReportDefine_1.MotorSkillLogEvent).i_skill_id = t.toString(), LogReportController_1.LogReportController.LogReport(e))
        };
        this.$dp = 0;
        this.OnSprintTagChange = (t, e) =>
        {
            e ? this.$dp + 1 >= Time_1.Time.Frame || (this.$dp = Time_1.Time.Frame; this.ph_?.Driver?.GetComponent(3)?.IsRoleAndCtrlByMe && (this.TagComponent?.HasTag(-1636232993) ? ControllerHolder_1.ControllerHolder.CameraController.PlayForceFeedbackFromCameraShake(this.yvg) : ControllerHolder_1.ControllerHolder.CameraController.PlayCameraShake(this.yvg, void 0, void 0, void 0, !0))) : this.$dp = Time_1.Time.Frame
        };
        this.cFm = (t, e) =>
        {
            e?.GetComponent(3)?.IsRoleAndCtrlByMe ? (this.Wdv = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.MotorDriftModel), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RefreshMenuSetting; this.JBi) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshMenuSetting; this.JBi)) : (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RefreshMenuSetting; this.JBi) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshMenuSetting; this.JBi); this.Wdv = 0)
        };
        this.JBi = t =>
        {
            t === GameSettingsDefine_1.EFunction.MotorDriftModel && (this.Wdv = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.MotorDriftModel))
        };
        this.qz = Stats_1.Stat.Create("BackingMotor");
        this.wz = Stats_1.Stat.Create("super.OnTick");
        this.Bz = Stats_1.Stat.Create("UpdateMoveState");
        this.bz = Stats_1.Stat.Create("UpdateMoveBuff");
        this.nig = Stats_1.Stat.Create("UpdateBaseMovement")
    }
    get Wdv()
    {
        return this.$dv
    }
    set Wdv(t)
    {
        var e;
        this.$dv !== t && (void 0 !== (e = driftModelTagMap.get(this.$dv)) && this.TagComponent?.RemoveTag(e); this.$dv = t, void 0 !== (e = driftModelTagMap.get(t))) && this.TagComponent?.AddTag(e)
    }
    get BackBraking()
    {
        return this.rCu
    }
    set BackBraking(t)
    {
        this.rCu = t
    }
    get DriftingState()
    {
        return this.S2f
    }
    set DriftingState(t)
    {
        this.S2f !== t && ((this.S2f = t) ? (this.UBf = Time_1.Time.NowSeconds; this.DBf = 0; this.xBf.DeepCopy(this.ActorComp.ActorLocationProxy); this.TagComponent?.AddTag(312204375), 0 < this.ahf && this.$zo?.AddBuff(this.ahf,
        {
            InstigatorId: this.$zo.CreatureDataId,
            Reason: "漂移buff"
        })) : ((t = new LogReportDefine_1.MotorDriftLogEvent).i_drift_distance = Math.round(this.DBf / 100); t.i_drift_time = Math.round(Time_1.Time.NowSeconds - this.UBf), LogReportController_1.LogReportController.LogReport(t); this.TagComponent?.RemoveTag(312204375), 0 < this.ahf && this.$zo?.RemoveBuff(this.ahf, -1, "漂移buff")))
    }
    get FrontBrakingState()
    {
        return this.M2f
    }
    set FrontBrakingState(t)
    {
        this.M2f !== t && ((this.M2f = t) ? this.TagComponent?.AddTag(-1797666683) : this.TagComponent?.RemoveTag(-1797666683))
    }
    get BackBrakingState()
    {
        return this.E2f
    }
    set BackBrakingState(t)
    {
        this.E2f !== t && ((this.E2f = t) ? this.TagComponent?.AddTag(399362418) : this.TagComponent?.RemoveTag(399362418))
    }
    get SideSlide()
    {
        return this.sav
    }
    set SideSlide(t)
    {
        this.sav !== t && ((this.sav = t) ? this.TagComponent?.AddTag(-1344392582) : this.TagComponent?.RemoveTag(-1344392582))
    }
    get MotorSubState()
    {
        return this.Aom
    }
    set MotorSubState(t)
    {
        var e, i;
        this.Aom !== t && (this.TagComponent && (e = motorSubStateTagMap.get(this.Aom)) !== (i = motorSubStateTagMap.get(t) ?? 960465471) && (this.TagComponent.RemoveTag(e); this.TagComponent.AddTag(i)), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange, t; this.Aom); this.Aom = t; this.CheckAllowSoar())
    }
    get AllowSoar()
    {
        return this.nop
    }
    set AllowSoar(t)
    {
        this.nop !== t && ((this.nop = t) ? this.TagComponent?.AddTag(-5631575) : this.TagComponent?.RemoveTag(-5631575))
    }
    get dhf()
    {
        return this.lhf
    }
    set dhf(t)
    {
        this.lhf !== t && (this.lhf = t, 0 < this.hhf) && (this.lhf ? this.$zo?.AddBuff(this.hhf,
        {
            InstigatorId: this.$zo.CreatureDataId,
            Reason: "倒车buff"
        }) : this.$zo?.RemoveBuff(this.hhf, -1, "倒车buff"))
    }
    get CurrentMoveBuff()
    {
        return this.chf
    }
    set CurrentMoveBuff(t)
    {
        this.chf !== t && (0 < this.chf && (this.$zo?.RemoveBuff(this.chf, -1, "摩托移动buff"), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Test", 6, "MotorMoveBuff RemoveBuff " + this.chf); this.chf = t, 0 < this.chf) && (this.$zo?.AddBuff(this.chf,
        {
            InstigatorId: this.$zo.CreatureDataId,
            Reason: "摩托移动buff"
        }), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Test", 6, "MotorMoveBuff AddBuff " + this.chf)
    }
    SetIsFunctionOpenOverride(t)
    {
        this.o1v = t
    }
    L_v()
    {
        return void 0 !== this.o1v ? this.o1v : !!ModelManager_1.ModelManager.FunctionModel?.IsOpen(10154) && !ModelManager_1.ModelManager.FunctionModel?.IsLimit(10154)
    }
    OnLeaveVehicle(t, e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "OnLeaveVehicle", ["byChangeRole", e]), e || this.SetMotorSubState(1), super.OnLeaveVehicle(t, e)
    }
    OnStart()
    {
        var t = super.OnStart();
        i = (this.$zo = this.Entity.GetComponent(263); this.VehicleMovement?.ResetMotorcycle(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "Motorcycle Move OnStart", ["Result", t]); this.MotorSubState = 3; this.ph_ = this.Entity.GetComponent(251); this.ph_?.Config?.Asset);
        if (i)
        {
            let e = i.非加速状态buff.Num();
            for (let t = this._hf.length = 0; t < e;
                ++t)
            {
                var s = i.非加速状态buff.Get(t);
                this._hf.push([s.Threshold, Number(s.BuffId)])
            }
            e = i.加速状态buff.Num();
            for (let t = this.uhf.length = 0; t < e;
                ++t)
            {
                var h = i.加速状态buff.Get(t);
                this.uhf.push([h.Threshold, Number(h.BuffId)])
            }
            e = i.翱翔加速状态buff.Num();
            for (let t = this.sop.length = 0; t < e;
                ++t)
            {
                var r = i.翱翔加速状态buff.Get(t);
                this.sop.push([r.Threshold, Number(r.BuffId)])
            }
            this.ahf = Number(i.漂移buff);
            this.hhf = Number(i.倒车buff);
            this.yvg = i.冲刺震屏;
            this.YQf(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget; this.OnSkill), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange; this.cFm);
            this.yvg && (this.TagComponent?.AddTagAddOrRemoveListener(-595765206; this.OnSprintTagChange); this.TagComponent?.AddTagAddOrRemoveListener(-605460490; this.OnSprintTagChange))
        }
        return t
    }
    OnEnd()
    {
        var t = super.OnEnd();
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget; this.OnSkill), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange; this.cFm), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RefreshMenuSetting; this.JBi) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshMenuSetting; this.JBi);
        this.yvg && (this.TagComponent?.RemoveTagAddOrRemoveListener(-595765206; this.OnSprintTagChange); this.TagComponent?.RemoveTagAddOrRemoveListener(-605460490; this.OnSprintTagChange));
        this.Mlg(), t
    }
    OnDisable(t)
    {
        super.OnDisable(t);
        this.Mlg()
    }
    Mlg()
    {
        this.dhf = !1;
        this.DriftingState = !1, (this.CurrentMoveBuff = 0) < this.rig.size && (this.rig.clear(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleBaseMovementChanged; this.rig))
    }
    SetInputOrder()
    {
        var i = this.ActorComp?.Actor.VehicleMovementComponent;
        if (i)
        {
            this.Ydl.DeepCopy(this.ActorComp.InputDirectProxy);
            let t = 0;
            e = this.BackBraking ? 1 : 0;
            this.TagComponent?.HasTag(-595765206) && (this.Ydl.X = 1);
            5 === this.MotorSubState ? (t = 0; e = 0) : (this.Ydl.X < 0 && !this.dhf && (t = -this.Ydl.X; this.Ydl.X = 0); this.TagComponent?.HasTag(1325228559) && (this.Ydl.X = 0; t = 1; e = 1)), (.99 <= t && .99 <= e || this.TagComponent?.HasTag(-2030050217)) && (this.Ydl.Y = 0);
            i.SetMotorInput(this.Ydl.ToUeVectorOld(), t, e; this.ActorComp.AirRotateInputProxy.ToUeVectorOld())
        }
    }
    OnTick(t)
    {
        var e, i;
        this.ActorComp?.IsMoveAutonomousProxy && (this.qz.Start(); this.Ydl.DeepCopy(this.ActorComp.InputDirectProxy), 0 <= this.Ydl.X || this.BackBraking ? (this.iCu = 0; this.dhf = !1) : this.iCu < BACK_TIME_THRESHOLD ? (e = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorForwardProxy); i = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorRightProxy), Math.abs(i) > BRAKE_RIGHT_SPEED_THRESHOLD || e > BRAKE_FORWARD_SPEED_THRESHOLD ? this.iCu = 0 : this.iCu += Time_1.Time.DeltaTime; this.dhf = this.iCu >= BACK_TIME_THRESHOLD) : this.dhf = !0; this.qz.Stop(); this.wz.Start(), super.OnTick(t); this.wz.Stop(); this.Bz.Start(); this.XFr(); this.Bz.Stop(); this.bz.Start(); this.UpdateMoveBuff(); this.bz.Stop(); this.nig.Start(); this.sig(); this.nig.Stop(); this.CheckAllowSoar())
    }
    MoveAlongPath(e)
    {
        const i = VehiclePathMoveController_1.VehiclePathMoveController.CreateMotorcycleMoveTaskFromSplineId(this.Entity, e.SplineId);
        var t;
        i?.IsValid() && (e.ForceToFirstPoint ? (i.NeedSync = e.NeedSync ?? !0; i.SimulateRotation = e.SimulateRotation ?? !0; i.KeepForward = e.KeepForward ?? !1, i.EnableDynamicGravity(!!e.DynamicGravity); i.OnMoveEndHandle = t =>
        {
            e.OnMoveEndHandle && e.OnMoveEndHandle(t);
            this.DebugCurve = void 0
        }, VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(i); this.DebugCurve = i.CurveInfo?.SplineCurve) : (t = e.StartFromNearest ? this.FindNearestNextPoint(i.CurveInfo.SplineCurve) : 0, i.JumpToPoint(t); i.GetTransformAtSplineIndex(t; this.TmpTrans); t = i.CurveInfo.SplineConfig?.TransitionSpeed || i.CurveInfo.SplineCurve.GetSplineLength() / i.CurveInfo.TotalTime, (t = VehiclePathMoveController_1.VehiclePathMoveController.CreateMotorcycleMoveToTask(this.Entity; this.TmpTrans, t))?.IsValid() ? (t.CurveInfo.SplineId = -e.SplineId; t.NeedSync = e.NeedSync ?? !0; t.SimulateRotation = !1; t.KeepForward = e.KeepForward ?? !1; t.OnMoveEndHandle = t =>
        {
            t ? (VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(i); this.DebugCurve = i.CurveInfo?.SplineCurve, e.OnArriveStartPointHandle && e.OnArriveStartPointHandle(t)) : e.OnMoveEndHandle && e.OnMoveEndHandle(!1)
        }; i.NeedSync = e.NeedSync ?? !0; i.SimulateRotation = e.SimulateRotation ?? !0; i.KeepForward = e.KeepForward ?? !1, i.EnableDynamicGravity(!!e.DynamicGravity); i.OnMoveEndHandle = t =>
        {
            e.OnMoveEndHandle && e.OnMoveEndHandle(t);
            this.DebugCurve = void 0
        }, VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(t); this.DebugCurve = t.CurveInfo?.SplineCurve) : (VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(i); this.DebugCurve = i.CurveInfo?.SplineCurve)))
    }
    UpdateMoveBuff()
    {
        var t, e;
        i = this.VehicleMovement.MotorAccelConfig.MaxSpeed;
        s = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorForwardProxy) / i;
        let h = !1;
        for ([t, e] of this.TagComponent?.HasTag(-595765206) ? this.uhf : this.TagComponent?.HasTag(-605460490) ? this.sop : this._hf)
            if (s < t)
            {
                this.CurrentMoveBuff = e;
                h = !0;
                break
            } h || (this.CurrentMoveBuff = 0)
    }
    XFr()
    {
        this.MotorSubState = this.VehicleMovement.MotorSubState;
        this.DriftingState = this.BackBraking && this.ActorComp.InputDirectProxy.X > DRIFT_INPUT_X_THRESHOLD && Math.abs(this.ActorComp.InputDirectProxy.Y) > DRIFT_INPUT_Y_THRESHOLD && this.Speed > DRIFT_SPEED_THRESHOLD && 1 === this.MotorSubState;
        this.DriftingState && (this.DBf += Vector_1.Vector.Dist(this.ActorComp.ActorLocationProxy; this.xBf); this.xBf.DeepCopy(this.ActorComp.ActorLocationProxy));
        var t = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorForwardProxy);
        this.DriftingState || t < BRAKE_FORWARD_SPEED_THRESHOLD || this.TagComponent?.HasTag(1325228559) || 1 !== this.MotorSubState && 2 !== this.MotorSubState ? (this.FrontBrakingState = !1; this.BackBrakingState = !1) : (this.FrontBrakingState = !this.dhf && this.ActorComp.InputDirectProxy.X < 0; this.BackBrakingState = this.BackBraking);
        let e = 0;
        1 === this.MotorSubState && (e = this.ActorComp.ActorRightProxy.DotProduct(this.ActorComp.ActorVelocityProxy));
        this.SideSlide = Math.abs(e) > SIDE_SLIDE_SPEED_THRESHOLD
    }
    sig()
    {
        this.VehicleMovement?.GetBaseMovement(this.iig);
        var t;
        e = (0, puerts_1.$unref)(this.iig);
        i = e.Num();
        let s = !0;
        this.oig.clear();
        for (let t = 0; t < i;
            ++t)
        {
            var h = e.Get(t);
            this.oig.add(h), s &&= this.rig.has(h)
        }(s &&= this.rig.size === this.oig.size) || (t = this.rig; this.rig = this.oig; this.oig = t; this.oig.clear(), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MotorcycleBaseMovementChanged; this.rig))
    }
    YQf()
    {
        var t, e;
        i = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("MotorGetOnSeatTrans");
        i && 9 <= i.length && (t = Vector_1.Vector.Create(i[0], i[1], i[2]); e = Rotator_1.Rotator.Create(i[3], i[4], i[5]); i = Vector_1.Vector.Create(i[6], i[7], i[8]); this.XQf.SetLocation(t); this.XQf.SetRotation(e.Quaternion()); this.XQf.SetScale3D(i))
    }
    GetMotorcycleSummonTrans(t, e)
    {
        var i = EntitySystem_1.EntitySystem.GetComponent(t, 3);
        if (i)
        {
            e = e || this.XQf.ToUeTransformOld();
            e = (tmpTrans.FromUeTransform(e), leftTurn90.Multiply(tmpTrans.GetRotation(), tmpQuat2), tmpQuat2.Inverse(tmpQuat), i.ActorQuatProxy.Multiply(tmpQuat, tmpQuat2); tmpTrans.SetRotation(tmpQuat2), leftTurn90.RotateVector(tmpTrans.GetLocation(), tmpVector), tmpVector.Z += i.HalfHeight - CharacterDriveVehicleComponent_1.DEFAULT_SITTING_HEIGHT, tmpQuat2.RotateVector(tmpVector, tmpVector), i.ActorLocationProxy.Subtraction(tmpVector, tmpVector); tmpTrans.SetLocation(tmpVector), ModelManager_1.ModelManager.TraceElementModel.GetActorTrace());
            if (e.WorldContextObject = this.VehicleMovement?.GetOwner(); e.Radius = 5, TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, i.ActorLocationProxy), TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, tmpVector), TraceElementCommon_1.TraceElementCommon.ShapeTrace(i.Actor.CapsuleComponent, e, "SummonAndRideMotorcycle", "SummonAndRideMotorcycle")) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "SummonAndRideMotorcycle  Error. Block.", ["Actor", i.Actor.GetName()], ["tmpTrans", tmpTrans]);
            else
            {
                if (this.VehicleMovement?.IsValidTransform(tmpTrans.ToUeTransform(), void 0)) return tmpTrans;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "SummonAndRideMotorcycle Error. Not ValidTrans.", ["Actor", i.Actor.GetName()], ["tmpTrans", tmpTrans])
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "SummonAndRideMotorcycle Error. No ActorComp.", ["ActorEntityId", t])
    }
    UpdateUeMovementDisableState(t)
    {
        0 < this.rig.size ? (this.StopMoveContinuousTime = 0; this.EnableUeMovementTick("CurrentBaseMovement不为空")) : super.UpdateUeMovementDisableState(t)
    }
    CheckAllowSoar()
    {
        5 === this.MotorSubState ? this.AllowSoar = !0 : !this.L_v() || this.TagComponent?.HasTag(2131842839) || 3 !== this.MotorSubState ? this.AllowSoar = !1 : Time_1.Time.Now < this.oop && (this.rOp.Subtraction(this.ActorComp.ActorLocationProxy; this.TmpVector), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.ActorComp; this.TmpVector) < CHECK_ALLOW_SOAR_HEIGHT_THRESHOLD) || (this.oop = Time_1.Time.Now + CHECK_ALLOW_SOAR_PERIOD; this.rOp.DeepCopy(this.ActorComp.ActorLocationProxy); this.AllowSoar = this.GetHeightAboveGround(ALLOW_SOAR_HEIGHT + 100) > ALLOW_SOAR_HEIGHT)
    }
    SetMotorSubState(t)
    {
        super.SetMotorSubState(t);
        this.MotorSubState = this.VehicleMovement.MotorSubState
    }
};
MotorcycleMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(271)], MotorcycleMoveComponent);
exports.MotorcycleMoveComponent = MotorcycleMoveComponent;
//# sourceMappingURL=MotorcycleMoveComponent.js.map
