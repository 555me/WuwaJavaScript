"use strict";
var __decorate = this && this.__decorate || function (t, i, e, o) {
    var s, r = arguments.length,
        a = r < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, e) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (a = (r < 3 ? s(a) : 3 < r ? s(i, e, a) : s(i, e)) ||
            a);
    return 3 < r && a && Object.defineProperty(i, e, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleRailMoveComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Queue_1 = require("../../../../../Core/Container/Queue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    InputEnums_1 = require("../../../../Input/InputEnums"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    GameplayCueController_1 = require(
        "../../../Character/Common/Component/Abilities/GameplayCueSFX/Controller/GameplayCueController"),
    MotorcycleRailComponent_1 = require("../../../Common/Component/MotorcycleRailComponent"),
    MotorcycleAccelerateAlongRailMoveData_1 = require("./MotorcycleAccelerateAlongRailMoveData"),
    MotorcycleJumpAlongRailMoveData_1 = require("./MotorcycleJumpAlongRailMoveData"),
    MotorcycleJumpFromRailMoveData_1 = require("./MotorcycleJumpFromRailMoveData"),
    MotorcycleJumpToRailMoveData_1 = require("./MotorcycleJumpToRailMoveData"),
    MotorcycleRailMoveConfigs_1 = require("./MotorcycleRailMoveConfigs"),
    MotorcycleRailMoveDefine_1 = require("./MotorcycleRailMoveDefine"),
    MotorcycleRailMoveUtils_1 = require("./MotorcycleRailMoveUtils"),
    MotorcycleSimpleMoveToRailMoveData_1 = require("./MotorcycleSimpleMoveToRailMoveData"),
    MotorcycleSwitchRailMoveData_1 = require("./MotorcycleSwitchRailMoveData"),
    LOG_THRESHOLD_MOVE_TOO_FAR_DIST_SQUARED = 25e4,
    LOG_THRESHOLD_DELTA_TIME_TOO_BIG = 1,
    MORTOR_MAX_SPEED = 3500;
let MotorcycleRailMoveComponent = class MotorcycleRailMoveComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.WRm = !1, this.QRm = void 0, this.KRm = new Queue_1.Queue, this.EIe = void 0,
            this.Hte = void 0, this.ph_ = void 0, this.Lie = void 0, this.aeu = void 0, this.$zo = void 0, this
            .B_g = void 0, this.qEf = !1, this.OEf = void 0, this.$Qm = void 0, this.png =
            new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig, this.L8f = void 0, this.w8f = new Map,
            this.FEf = ResourceSystem_1.ResourceSystem.InvalidId, this.Cag = t => {
                if (this.$Qm && this.WRm) {
                    t = this.vng.BasicRailMoveConfig.ClientEventHandlers.get(t.TagId);
                    if (t)
                        for (var [i, e] of t.ModifyCues) e ? this.pag(i) : this.vag(i)
                }
            }, this.yag = new Map, this.GetRailMoveConfigUeData = t => {
                let i = this.w8f.get(t);
                if (!i) {
                    if (this.L8f || this.Org(!1), !(i = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.L8f,
                            t))) return void(Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39,
                        "[MotorcycleRailMoveComponent] 查询摩托滑轨配置失败", ["PbDataId", this.Entity
                            .GetComponent(0)
                            ?.GetPbDataId()
                        ], ["RowName", t]));
                    this.w8f.set(t, i)
                }
                return i
            }, this.NEf = t => {
                if (this.L8f && this.Hte?.IsAutonomousProxy) switch (t) {
                    case this.vng.JumpAlongRailConfig.SkillId:
                        this.VEf();
                        break;
                    case this.vng.SwitchRailConfig.SkillId:
                        this.HEf();
                        break;
                    case this.vng.JumpOffRailConfig.SkillId:
                        this.jEf();
                        break;
                    case this.vng.JumpToRailConfig.SkillId:
                        this.$Ef();
                        break;
                    default:
                        this.QRm && this.KRm.Size && (this.vng.BasicRailMoveConfig.AllowUseSkillIds.has(
                            t) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39,
                                "[MotorcycleRailMoveComponent] 尝试使用滑轨中不允许的技能，自动退出摩托滑轨", ["PbDataId",
                                    this.Entity.GetComponent(0)
                                    ?.GetPbDataId()
                                ], ["SkillId", t]), this.SetClearAllRailMoveAndTickImmediately()))
                }
            }, this.OnVehicleBeenEntered = t => {}, this.OnVehicleBeenLeaved = t => {
                t.IsDriver && this.SetClearAllRailMoveAndTickImmediately()
            }, this.QYf = void 0, this.zxg = !1, this.Grg = void 0, this.WEf = (t, i, e, o = !1) => {
                var s;
                this.Hte && (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                        MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) && Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("MotorRailMove", 39,
                        "[MotorcycleRailMoveComponent] VehicleRailMoveUpdater", ["PbDataId", this.Entity
                            .GetComponent(0)
                            ?.GetPbDataId()
                        ], ["Dist", this.QYf?.GetLocation() && t ? Vector_1.Vector.Dist(this.QYf
                            .GetLocation(), t) : void 0]), (t || i) && (s = this.QYf?.GetLocation(), this
                        .QYf || (this.QYf = Transform_1.Transform.Create(this.Hte.ActorQuatProxy, this.Hte
                            .ActorLocationProxy, Vector_1.Vector.OneVectorProxy)), t && s && Vector_1.Vector
                        .DistSquared(s, t) > LOG_THRESHOLD_MOVE_TOO_FAR_DIST_SQUARED && (ModelManager_1
                            .ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1
                                .MOTOR_RAIL_MOVE_DEBUG_KEY) ? Log_1.Log.CheckError() && Log_1.Log.Error(
                                "MotorRailMove", 39,
                                "[MotorcycleRailMoveComponent] VehicleRailMove too far!", ["PbDataId", this
                                    .Entity.GetComponent(0)
                                    ?.GetPbDataId()
                                ], ["OldLoc", s], ["NewLoc", t], ["Dist", Vector_1.Vector.Dist(s, t)]) :
                            Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39,
                                "[MotorcycleRailMoveComponent] VehicleRailMove too far!", ["PbDataId", this
                                    .Entity.GetComponent(0)
                                    ?.GetPbDataId()
                                ], ["OldLoc", s], ["NewLoc", t], ["Dist", Vector_1.Vector.Dist(s, t)])),
                        t && this.QYf.SetLocation(t), i) && this.QYf.SetRotation(i.Quaternion()), this.zxg =
                    o, e) && (this.Grg || (this.Grg = Vector_1.Vector.Create()), e.GetClampedToSize(0,
                        MORTOR_MAX_SPEED, this.Grg), this.Grg.Equals(e) || Log_1.Log.CheckDebug() && Log_1
                    .Log.Debug("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 设置速度过大，限制在区间内", [
                        "PbDataId", this.Entity.GetComponent(0)
                        ?.GetPbDataId()
                    ], ["OriginVelocitySize", e.Size()], ["OriginVelocity", e]))
            }, this.QEf = (t, i, e) => {
                return !!this.Hte && (t && t.DeepCopy(this.QYf?.GetLocation() ?? this.Hte.ActorLocationProxy),
                    i && i.DeepCopy(this.QYf?.GetRotation()
                        .Rotator() ?? this.Hte.ActorRotationProxy), !e || !(!this.QRm?.GetVelocity(e) && ((
                            t = this.Hte?.Actor?.VehicleMovementComponent)
                        ?.IsValid() ? (e.FromUeVector(t.Velocity), 0) : !(i = this.Hte.Owner
                            ?.D_GetVelocity()) || (e.FromUeVector(i), 0))))
            }
    }
    GetIsInRailMoveMode() {
        return this.WRm
    }
    get vng() {
        return this.$Qm?.GetRailMoveConfig() ?? this.png
    }
    yng(t) {
        t !== this.$Qm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39,
            "[MotorcycleRailMoveComponent] 更新当前轨道", ["PbDataId", this.Entity.GetComponent(0)
                ?.GetPbDataId()
            ], ["OldRailSplineId", this.$Qm?.GetRailSplineId()], ["NewRailSplineId", t
            ?.GetRailSplineId()]), this.$Qm && this.Sng(), this.$Qm = t, this.$Qm) && this.Mng()
    }
    Mng() {
        if (this.$Qm) {
            for (var [t, i] of this.vng.BasicRailMoveConfig.ModifyVehicleTagsOnEnterRail) this.TPm(t, i);
            for (var [e, o] of this.vng.BasicRailMoveConfig.ModifyVehicleBuffsOnEnterRail) this.VCg(e, o,
                "摩托入轨修改Buff");
            for (var [s, r] of this.vng.BasicRailMoveConfig.ModifyDriverPlayerTagsOnEnterRail) this.ZRm(s, r);
            for (var [a, h] of this.vng.BasicRailMoveConfig.ModifyDriverBuffsOnEnterRail) this.HCg(a, h,
                "摩托入轨修改Buff");
            var l = this.$Qm.GetRailCreatureDataId();
            l && this.Eng(l)
        }
    }
    Sng() {
        if (this.$Qm) {
            for (var [t, i] of this.vng.BasicRailMoveConfig.ModifyVehicleTagsOnLeaveRail) this.TPm(t, i);
            for (var [e, o] of this.vng.BasicRailMoveConfig.ModifyVehicleBuffsOnLeaveRail) this.VCg(e, o,
                "摩托离轨修改Buff");
            for (var [s, r] of this.vng.BasicRailMoveConfig.ModifyDriverPlayerTagsOnLeaveRail) this.ZRm(s, r);
            for (var [a, h] of this.vng.BasicRailMoveConfig.ModifyDriverBuffsOnLeaveRail) this.HCg(a, h,
                "摩托离轨修改Buff");
            var l = this.$Qm.GetRailCreatureDataId();
            l && this.Ing(l), this.A8f(this.vng.BasicRailMoveConfig.AutoEnterRailCdAfterLeaveRail *
                CommonDefine_1.MILLIONSECOND_PER_SECOND)
        }
    }
    Ing(i) {
        var t = Protocol_1.Aki.Protocol.MNm.create();
        t.F4n = i, t.TNm = Protocol_1.Aki.Protocol.bNm.Proto_MotorSliderInteractType_NormalExit, Net_1.Net.Call(
            25867, t, t => {
                t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error(
                    "MotorRailMove", 39, "[MotorcycleRailMoveComponent] 请求退出旧轨道失败", ["PbDataId", this
                        .Entity.GetComponent(0)
                        ?.GetPbDataId()
                    ], ["OldRailCreatureDataId", i], ["ErrorCode", t?.Q4n])
            })
    }
    Eng(i) {
        var t = Protocol_1.Aki.Protocol.MNm.create();
        t.F4n = i, t.TNm = Protocol_1.Aki.Protocol.bNm.Proto_MotorSliderInteractType_Enter, Net_1.Net.Call(
            25867, t, t => {
                t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || (Log_1.Log.CheckError() && Log_1.Log
                    .Error("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 请求进入新轨道失败", ["PbDataId",
                        this.Entity.GetComponent(0)
                        ?.GetPbDataId()
                    ], ["NewRailCreatureDataId", i], ["ErrorCode", t?.Q4n]), this.$Qm
                    ?.GetRailCreatureDataId() === i && this.SetFinishCurrentRailMove())
            })
    }
    pag(i) {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(this.Entity.Id);
        if (e) {
            e = this.aeu?.AddCue(i, {
                Instigator: e
            });
            if (void 0 !== e && e !== GameplayCueController_1.INSTANT_CUE_HANDLE) {
                let t = this.yag.get(i);
                t || (t = new Set, this.yag.set(i, t)), t.add(e)
            }
        }
    }
    vag(t) {
        var i = this.yag.get(t);
        if (i) {
            for (const e of i) this.aeu?.RemoveCueByHandle(e);
            this.yag.delete(t)
        }
    }
    Sag() {
        for (const t of this.yag.values())
            for (const i of t) this.aeu?.RemoveCueByHandle(i);
        this.yag.clear()
    }
    UpdateDefaultRailMoveConfig() {
        MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.UpdateRailMoveConfig(MotorcycleRailMoveDefine_1
            .DEFAULT_MOTOR_RAIL_MOVE_CONFIG_NAME, this.png, this.GetRailMoveConfigUeData)
    }
    Org(t = !0) {
        if (this.FEf !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem
                .CancelAsyncLoad(this.FEf), this.FEf = ResourceSystem_1.ResourceSystem.InvalidId), !this.L8f) {
            const e = MotorcycleRailMoveDefine_1.DT_MOTOR_RAIL_MOVE_CONFIG_PATH;
            if (t) {
                let i = !1;
                t = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.DataTable, t => {
                    i = !0, t ? (this.L8f = t, this.FEf !== ResourceSystem_1.ResourceSystem.InvalidId &&
                            (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.FEf), this.FEf =
                                ResourceSystem_1.ResourceSystem.InvalidId)) : Log_1.Log.CheckError() &&
                        Log_1.Log.Error("MotorRailMove", 39,
                            "[MotorcycleRailMoveComponent] 加载轨道移动配置DT表失败", ["PbDataId", this.Entity
                                .GetComponent(0)
                                ?.GetPbDataId()
                            ], ["DtPath", e])
                });
                i || t === ResourceSystem_1.ResourceSystem.InvalidId || (this.FEf = t)
            } else {
                t = ResourceSystem_1.ResourceSystem.Load(e, UE.DataTable);
                t ? this.L8f = t : Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39,
                    "[MotorcycleRailMoveComponent] 加载轨道移动配置DT表失败", ["PbDataId", this.Entity.GetComponent(0)
                        ?.GetPbDataId()
                    ], ["DtPath", e])
            }
        }
    }
    OnInitData(t) {
        return this.Org(!0), !0
    }
    OnInit(t) {
        return this.Hte = this.Entity.GetComponent(251), this.EIe = this.Entity.GetComponent(0), !0
    }
    OnActivate() {
        this.UpdateDefaultRailMoveConfig(), this.ph_ = this.Entity.GetComponent(254), this.Lie = this.Entity
            .GetComponent(258), this.aeu = this.Entity.GetComponent(242), this.$zo = this.Entity.GetComponent(
                261), this.B_g = this.Entity.GetComponent(33), EventSystem_1.EventSystem.HasWithTarget(this
                .Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.NEf) || EventSystem_1
            .EventSystem.AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName
                .CharBeforeSkillWithTarget, this.NEf), EventSystem_1.EventSystem.HasWithTarget(this.Entity,
                EventDefine_1.EEventName.OnVehicleBeenEntered, this.OnVehicleBeenEntered) || EventSystem_1
            .EventSystem.AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName
                .OnVehicleBeenEntered, this.OnVehicleBeenEntered), EventSystem_1.EventSystem.HasWithTarget(this
                .Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.OnVehicleBeenLeaved) ||
            EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName
                .OnVehicleBeenLeaved, this.OnVehicleBeenLeaved)
    }
    OnEnd() {
        return EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.XEf(), !0
    }
    VEf() {
        this.WRm && this.ZGf()
    }
    HEf() {
        var t;
        this.WRm && void 0 !== (t = (ModelManager_1.ModelManager.InputModel?.GetAxisValues())
            ?.get(InputEnums_1.EInputAxis.MoveRight)) && 0 !== t && (t < 0 ? this.nkm(0) : this.nkm(2))
    }
    jEf() {
        var t;
        this.WRm && void 0 !== (t = (ModelManager_1.ModelManager.InputModel?.GetAxisValues())
            ?.get(InputEnums_1.EInputAxis.MoveRight)) && 0 !== t && (t < 0 ? this.YEf(0) : this.YEf(2))
    }
    $Ef() {
        this.WRm || this.akm()
    }
    OnTick(t) {
        this.L8f && (this.YRm(t * CommonDefine_1.SECOND_PER_MILLIONSECOND), this.zRm(), this.zEf(), this.G6f())
    }
    YRm(t) {
        var i = this.QRm;
        this.QRm?.IsFinishMove && (this.QRm.IsFinishMoveOnFailure && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "MotorRailMove", 39, "VehicleRailMoveData因失败而结束，清除后续滑轨移动", ["Type", this.QRm.Type]),
                this.KRm.Clear()), this.QRm.Exit(), this.QRm = void 0), void 0 === this.QRm && this.KRm.Size &&
            (this.QRm = this.KRm.Pop(), this.QRm.Enter(i) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "MotorRailMove", 39, "[MotorcycleRailMoveComponent] 尝试进入目标MoveData失败，自动退出，并清除后续滑轨移动", [
                        "PbDataId", this.Entity.GetComponent(0)
                        ?.GetPbDataId()
                    ], ["RailMoveDataType", this.QRm?.Type]), this.KRm.Clear(), this.QRm.Exit(), this.QRm =
                void 0)), !i && this.QRm ? (this.yng(this.QRm.RelatedRail), this.JRm()) : i && !this.QRm ? (this
                .ewm(), this.yng(void 0)) : this.yng(this.QRm?.RelatedRail), this.WRm && this.QRm && (t >
                LOG_THRESHOLD_DELTA_TIME_TOO_BIG && (ModelManager_1.ModelManager.SundryModel
                    ?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ? Log_1.Log
                    .CheckError() && Log_1.Log.Error("MotorRailMove", 39,
                        "[MotorcycleRailMoveComponent] Delta time too big!", ["PbDataId", this.Entity
                            .GetComponent(0)
                            ?.GetPbDataId()
                        ], ["deltaSeconds", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39,
                        "[MotorcycleRailMoveComponent] Delta time too big!", ["PbDataId", this.Entity
                            .GetComponent(0)
                            ?.GetPbDataId()
                        ], ["deltaSeconds", t])), this.QRm.Tick(t), this.Frg(t))
    }
    Frg(t) {
        if (this.Hte?.VehicleMoveComp) {
            var i, e = this.Hte.VehicleMoveComp,
                o = (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1
                    .MOTOR_RAIL_MOVE_DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove",
                    39, "[MotorcycleRailMoveComponent] ApplyRailMove", ["PbDataId", this.Entity
                        .GetComponent(0)
                        ?.GetPbDataId()
                    ], ["DeltaSec", t], ["Dist", this.QYf?.GetLocation() && this.Hte.ActorLocationProxy ?
                        Vector_1.Vector.Dist(this.QYf.GetLocation(), this.Hte.ActorLocationProxy) : void 0
                    ]), e.VehicleMovement);
            if (this.Grg && (e.SetForceSpeed(this.Grg), (e = o?.WheelDisplayInfosObj) && 2 <= e.DisplayInfos
                    .Num() && (i = this.Grg.Size(), e.DisplayInfos.Get(0)
                        .WheelSpeed = i, e.DisplayInfos.Get(1)
                        .WheelSpeed = i, e.DisplayInfos.Get(0)
                        .WheelAccel = 0, e.DisplayInfos.Get(1)
                        .WheelAccel = 0), this.Hte.ResetCachedVelocityTime()), this.QYf && o) {
                if (o.UpdateMotorRailMoveTransform(t, this.QYf.ToUeTransform(), !0, this.zxg), this.B_g
                    ?.MarkDebugRecord("MotorcycleRailMoveComponent应用移动后"), this.ph_)
                    for (const s of this.ph_.PassengerInfoMap.values())(s.PassengerEntity?.GetComponent(33))
                        ?.MarkDebugRecord("MotorcycleRailMoveComponent应用移动后");
                this.Hte.ResetLocationCachedTime(), this.Hte.ResetRotationCachedTime()
            }
        }
    }
    JRm() {
        this.WRm || (this.WRm = !0, this.Hte?.VehicleMoveComp && (this.Hte.VehicleMoveComp.IsSpecialMove = !0,
                this.Hte.VehicleMoveComp.DisableUeMovementTick("进入滑轨移动"), this.Hte.VehicleMoveComp
                .VehicleMovement?.ResetMotorRailMoveData()), this.TPm(248120534, !0), this.ZRm(342806233, !
                0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CheckClientEvent, this.Cag)) ||
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CheckClientEvent, this.Cag)
    }
    ewm() {
        this.WRm && (this.WRm = !1, this.QYf = void 0, this.zxg = !1, this.Grg = void 0, this.Hte
            ?.VehicleMoveComp && (this.Hte.VehicleMoveComp.IsSpecialMove = !1, this.Hte.VehicleMoveComp
                .EnableUeMovementTick("退出滑轨移动"), this.Hte.VehicleMoveComp.VehicleMovement
                ?.ResetMotorRailMoveData()), this.TPm(248120534, !1), this.ZRm(342806233, !1), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.CheckClientEvent, this.Cag) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CheckClientEvent, this.Cag), this.Sag(), this.A8f(
                this.vng.BasicRailMoveConfig.AutoEnterRailCdAfterLeaveRailMove * CommonDefine_1
                .MILLIONSECOND_PER_SECOND))
    }
    zRm() {
        this.ph_?.Driver && this.ph_.Driver.Id === Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint() &&
            this.Hte && (this.twm(), this.iwm())
    }
    twm() {
        let t = !1;
        var i = this.ZEf();
        i ? this.eIf(i) : this.tIf() && (t = !0), this.TPm(1506180277, t)
    }
    ZEf() {
        if (!this.qEf && this.Hte && !this.WRm && this.KRm.Empty && !this.QRm && !this.IsInNotAllowedSkill()) {
            let t = Number.MAX_VALUE,
                i = void 0;
            for (const o of MotorcycleRailComponent_1.MotorcycleRailComponent.AllRailsThatPlayerInRange) {
                var e;
                o.GetRailSplineType() !== IComponent_1.ESplineType.MotorSlide || (e = o.GetDistanceToRail(this
                    .QEf)) < 0 || e >= t || (o.GetRailMoveConfig() || o.InitRailMoveConfig(this
                        .GetRailMoveConfigUeData), o.CheckIsRailCanDirectlyEnter(this.QEf) && (t = e, i =
                    o))
            }
            return i || void 0
        }
    }
    tIf() {
        if (this.Hte && !this.WRm && this.KRm.Empty && !this.QRm && !this.IsInNotAllowedSkill()) {
            let t = Number.MAX_VALUE,
                i = void 0;
            for (const o of MotorcycleRailComponent_1.MotorcycleRailComponent.AllRailsThatPlayerInRange) {
                var e;
                o.GetRailSplineType() !== IComponent_1.ESplineType.MotorSlide || (e = o.GetDistanceToRail(this
                    .QEf)) < 0 || e >= t || (o.GetRailMoveConfig() || o.InitRailMoveConfig(this
                    .GetRailMoveConfigUeData), o.CheckIsRailCanJumpEnter(this.QEf) && (t = e, i = o))
            }
            return i || void 0
        }
    }
    iwm() {
        var t = !!this.swm(0),
            i = !!this.swm(2);
        this.ZRm(1284083505, t), this.ZRm(578211242, i), this.TPm(1126125546, t || i)
    }
    swm(i) {
        if (this.Hte && this.WRm && this.KRm.Empty && this.QRm && this
            .QRm instanceof MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData) {
            var e = this.QRm.GetCurrentSegmentPointOption();
            if (e) {
                var o = this.QRm.GetIsMoveAlongSplineForward();
                let t = void 0;
                if (t = 0 === i ? o ? e.LeftTargetId : e.RightTargetId : o ? e.RightTargetId : e.LeftTargetId) {
                    o = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t)
                        ?.Entity?.GetComponent(352);
                    if (o && o.GetRailSplineType() === IComponent_1.ESplineType.MotorSlide)
                        if (o.GetRailMoveConfig() || o.InitRailMoveConfig(this.GetRailMoveConfigUeData), o
                            .CheckIsRailCanSwitch(this.QEf), o.GetRelativeSideOfTarget(this.QEf) === i) return o
                }
            }
        }
    }
    G6f() {
        this.QRm && this.IsInNotAllowedSkill() && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39,
            "[MotorcycleRailMoveComponent] 检测到使用滑轨中不允许的技能，自动退出摩托滑轨", ["PbDataId", this.Entity
                .GetComponent(0)
                ?.GetPbDataId()
            ]), this.SetClearAllRailMove())
    }
    zEf() {
        let t = !1;
        var i;
        this.WRm && (i = (ModelManager_1.ModelManager.InputModel?.GetAxisValues())
                ?.get(InputEnums_1.EInputAxis.MoveRight), t = void 0 !== i && 0 !== i), this.TPm(1114941504, t),
            t && this.iIf(1126125546) && this.Entity.GetComponent(46)
            ?.BeginSkillAsync(this.vng.SwitchRailConfig.SkillId, {
                Reason: "[MotorcycleRailMoveComponent] 释放切轨技能"
            })
            .finally(void 0)
    }
    ZRm(t, i) {
        var e, o = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.IsPlayerExist(o) && (e = ControllerHolder_1
            .ControllerHolder.FormationDataController.HasPlayerTag(o, t, !0), i && !e ? ControllerHolder_1
            .ControllerHolder.FormationDataController.AddPlayerTag(o, t) : !i && e && ControllerHolder_1
            .ControllerHolder.FormationDataController.RemovePlayerTag(o, t))
    }
    TPm(t, i) {
        var e, o = this.Lie;
        o && (e = o.HasTag(t), i && !e ? o.AddTag(t) : !i && e && o.RemoveTag(t))
    }
    iIf(t) {
        var i = this.Lie;
        return !!i && i.HasTag(t)
    }
    VCg(t, i, e) {
        this.EIe && this.$zo && (i ? this.$zo?.AddBuff(t, {
            InstigatorId: this.EIe.GetCreatureDataId(),
            Reason: e,
            PreMessageId: this.EIe.MotorContextId
        }) : this.$zo?.RemoveBuff(t, -1, e, this.EIe.MotorContextId))
    }
    HCg(t, i, e) {
        var o;
        this.EIe && (o = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()
            ?.GetComponent(206)) && (i ? o.AddBuff(t, {
            InstigatorId: this.EIe.GetCreatureDataId(),
            Reason: e,
            PreMessageId: this.EIe.MotorContextId
        }) : o.RemoveBuff(t, -1, e, this.EIe.MotorContextId))
    }
    SetClearAllRailMove() {
        this.QRm && (this.QRm.IsFinishMove = !0), this.KRm.Clear()
    }
    SetClearAllRailMoveAndTickImmediately() {
        this.QRm && (this.QRm.IsFinishMove = !0), this.KRm.Clear(), this.OnTick(0)
    }
    SetFinishCurrentRailMove() {
        this.QRm && (this.QRm.IsFinishMove = !0)
    }
    TryJumpToSpecifiedRail(t) {
        t?.Entity.IsInit && (this.WRm && this.SetClearAllRailMove(), this.awm(t))
    }
    TryDirectlyEnterSpecifiedRail(t) {
        t?.Entity.IsInit && (this.WRm && this.SetClearAllRailMove(), this.eIf(t))
    }
    awm(t) {
        var i = t.GetRailSplineComp(),
            e = t.GetRailSplineCurve(),
            o = t.GetRailSplineData(),
            s = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t
                .GetRailMoveConfig());
        i && o && s && e ? ((i = new MotorcycleJumpToRailMoveData_1.MotorcycleJumpToRailMoveData(this.Entity,
                t))
            .MoveConfig.DeepCopy(s), i.TargetSpline = e, i.GravityDir.DeepCopy(GravityUtils_1.GravityUtils
                .GetGravityDirectForActor(this.Hte)), i.MoveUpdater = this.WEf, i.MoveGetter = this.QEf,
            this.KRm.Push(i), (i = new MotorcycleAccelerateAlongRailMoveData_1
                .MotorcycleAccelerateAlongRailMoveData(this.Entity, t))
            .MoveConfig.DeepCopy(s), i.Spline = e, i.SplinePointOptions.push(...o.Points), i.MoveUpdater =
            this.WEf, i.MoveGetter = this.QEf, this.KRm.Push(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "MotorRailMove", 39, "[MotorcycleRailMoveComponent] AddJumpToTargetRailMove失败", ["PbDataId",
                this.Entity.GetComponent(0)
                ?.GetPbDataId()
            ])
    }
    eIf(t) {
        var i = t.GetRailSplineComp(),
            e = t.GetRailSplineCurve(),
            o = t.GetRailSplineData(),
            s = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t
                .GetRailMoveConfig());
        i && o && s && e ? ((i = new MotorcycleSimpleMoveToRailMoveData_1.MotorcycleSimpleMoveToRailMoveData(
                this.Entity, t))
            .MoveConfig.DeepCopy(s), i.TargetSpline = e, i.MoveUpdater = this.WEf, i.MoveGetter = this.QEf,
            this.KRm.Push(i), (i = new MotorcycleAccelerateAlongRailMoveData_1
                .MotorcycleAccelerateAlongRailMoveData(this.Entity, t))
            .MoveConfig.DeepCopy(s), i.Spline = e, i.SplinePointOptions.push(...o.Points), i.MoveUpdater =
            this.WEf, i.MoveGetter = this.QEf, this.KRm.Push(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "MotorRailMove", 39, "[MotorcycleRailMoveComponent] AddDirectlyEnterTargetRailMove失败", [
                "PbDataId", this.Entity.GetComponent(0)
                ?.GetPbDataId()
            ])
    }
    rIf(t) {
        var i = t.GetRailSplineComp(),
            e = t.GetRailSplineCurve(),
            o = t.GetRailSplineData(),
            s = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t
                .GetRailMoveConfig());
        i && o && s && e ? ((i = new MotorcycleSwitchRailMoveData_1.MotorcycleSwitchRailMoveData(this.Entity,
                this.$Qm))
            .MoveConfig.DeepCopy(s), i.TargetSpline = e, i.GravityDir.DeepCopy(GravityUtils_1.GravityUtils
                .GetGravityDirectForActor(this.Hte)), i.MoveUpdater = this.WEf, i.MoveGetter = this.QEf,
            this.KRm.Push(i), (i = new MotorcycleAccelerateAlongRailMoveData_1
                .MotorcycleAccelerateAlongRailMoveData(this.Entity, t))
            .MoveConfig.DeepCopy(s), i.Spline = e, i.SplinePointOptions.push(...o.Points), i.MoveUpdater =
            this.WEf, i.MoveGetter = this.QEf, this.KRm.Push(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "MotorRailMove", 39, "[MotorcycleRailMoveComponent] AddSwitchTargetRailMove失败", ["PbDataId",
                this.Entity.GetComponent(0)
                ?.GetPbDataId()
            ])
    }
    oIf(t, i) {
        var e = t.GetRailSplineComp(),
            o = t.GetRailSplineCurve(),
            s = t.GetRailSplineData(),
            r = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t
                .GetRailMoveConfig());
        e && s && r && o ? ((e = new MotorcycleJumpFromRailMoveData_1.MotorcycleJumpFromRailMoveData(this
                    .Entity, t))
                .MoveConfig.DeepCopy(r), e.Spline = o, e.SplinePointOptions.push(...s.Points), e.JumpSideDir =
                i, e.GravityDir.DeepCopy(GravityUtils_1.GravityUtils.GetGravityDirectForActor(this.Hte)), e
                .MoveUpdater = this.WEf, e.MoveGetter = this.QEf, this.KRm.Push(e)) : Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("MotorRailMove", 39,
                "[MotorcycleRailMoveComponent] AddDirectlyEnterTargetRailMove失败", ["PbDataId", this.Entity
                    .GetComponent(0)
                    ?.GetPbDataId()
                ])
    }
    eFf(t, i) {
        var e = t.GetRailSplineComp(),
            o = t.GetRailSplineCurve(),
            s = t.GetRailSplineData(),
            r = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t
                .GetRailMoveConfig());
        e && s && r && o ? ((e = new MotorcycleJumpAlongRailMoveData_1.MotorcycleJumpAlongRailMoveData(this
                .Entity, t))
            .MoveConfig.DeepCopy(r), e.TargetSpline = o, e.TargetIsForward = i, e.GravityDir.DeepCopy(
                GravityUtils_1.GravityUtils.GetGravityDirectForActor(this.Hte)), e.MoveUpdater = this.WEf, e
            .MoveGetter = this.QEf, this.KRm.Push(e), (i = new MotorcycleAccelerateAlongRailMoveData_1
                .MotorcycleAccelerateAlongRailMoveData(this.Entity, t))
            .MoveConfig.DeepCopy(r), i.Spline = o, i.SplinePointOptions.push(...s.Points), i.MoveUpdater =
            this.WEf, i.MoveGetter = this.QEf, this.KRm.Push(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "MotorRailMove", 39, "[MotorcycleRailMoveComponent] AddDirectlyEnterTargetRailMove失败", [
                "PbDataId", this.Entity.GetComponent(0)
                ?.GetPbDataId()
            ])
    }
    nkm(t) {
        t = this.swm(t);
        return !!t && (this.SetClearAllRailMove(), this.rIf(t), !0)
    }
    akm() {
        var t = this.tIf();
        return !!t && (this.awm(t), !0)
    }
    YEf(t) {
        var i;
        return !!this.WRm && !(!this.QRm || this.QRm.IsFinishMove || !this.KRm.Empty) && this
            .QRm instanceof MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData && !(!
                (i = this.QRm.RelatedRail) || i.GetRailSplineType() !== IComponent_1.ESplineType.MotorSlide || (
                    this.SetClearAllRailMove(), this.oIf(i, t), 0))
    }
    ZGf() {
        var t, i;
        return !!(this.WRm && this.QRm && !this.QRm.IsFinishMove && this
                .QRm instanceof MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData
                ) && (t = this.QRm.GetIsMoveAlongSplineForward(), (i = this.QRm.RelatedRail) && !i
                .GetRailMoveConfig() && i.InitRailMoveConfig(this.GetRailMoveConfigUeData), !!i
                ?.CheckIsRailCanJumpAlongAtDirection(this.QEf, this.QRm)) && (this.SetClearAllRailMove(), this
                .eFf(i, t), !0)
    }
    A8f(t) {
        this.XEf(), t < TimerSystem_1.MIN_TIME || t > TimerSystem_1.MAX_TIME ? this.qEf = !1 : (this.OEf =
            TimerSystem_1.TimerSystem.Delay(() => {
                this.qEf = !1, this.XEf()
            }, t), this.OEf?.Valid() && (this.qEf = !0))
    }
    XEf() {
        this.OEf?.Valid() && TimerSystem_1.TimerSystem.Remove(this.OEf), this.OEf = void 0
    }
    IsInNotAllowedSkill() {
        var t = this.Entity.GetComponent(46);
        return !!t?.CurrentSkill && (t = t.CurrentSkill.SkillId, !this.vng.BasicRailMoveConfig.AllowUseSkillIds
                .has(t)) && this.vng.JumpAlongRailConfig.SkillId !== t && this.vng.SwitchRailConfig.SkillId !==
            t && this.vng.JumpOffRailConfig.SkillId !== t && this.vng.JumpToRailConfig.SkillId !== t
    }
    GmForceReloadRailMoveConfig() {
        this.UpdateDefaultRailMoveConfig();
        for (const t of MotorcycleRailComponent_1.MotorcycleRailComponent.AllRailsThatPlayerInRange) t
            .GetRailSplineType() === IComponent_1.ESplineType.MotorSlide && t.GetRailMoveConfig() && t
            .InitRailMoveConfig(this.GetRailMoveConfigUeData)
    }
};
MotorcycleRailMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(351)],
    MotorcycleRailMoveComponent), exports.MotorcycleRailMoveComponent = MotorcycleRailMoveComponent;
//# sourceMappingURL=MotorcycleRailMoveComponent.js.map
