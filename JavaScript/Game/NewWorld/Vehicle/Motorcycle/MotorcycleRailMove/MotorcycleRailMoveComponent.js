"use strict";
var __decorate = this && this.__decorate || function(t, i, e, o) {
    var s, r = arguments.length,
        a = r < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, e) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, i, e, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (a = (r < 3 ? s(a) : 3 < r ? s(i, e, a) : s(i, e)) || a);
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
    GameplayCueController_1 = require("../../../Character/Common/Component/Abilities/GameplayCueSFX/Controller/GameplayCueController"),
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
        super(...arguments), this.BRm = !1, this.kRm = void 0, this.qRm = new Queue_1.Queue, this.EIe = void 0, this.Hte = void 0, this.ph_ = void 0, this.Lie = void 0, this.aeu = void 0, this.$zo = void 0, this.TXf = void 0, this.uyf = !1, this.cyf = void 0, this.z$m = void 0, this.IWf = new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig, this.vqf = void 0, this.yqf = new Map, this.myf = ResourceSystem_1.ResourceSystem.InvalidId, this.WQf = t => {
            if (this.z$m && this.BRm) {
                t = this.TWf.BasicRailMoveConfig.ClientEventHandlers.get(t.TagId);
                if (t)
                    for (var [i, e] of t.ModifyCues) e ? this.QQf(i) : this.KQf(i)
            }
        }, this.XQf = new Map, this.GetRailMoveConfigUeData = t => {
            let i = this.yqf.get(t);
            if (!i) {
                if (this.vqf || this.p$f(!1), !(i = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.vqf, t))) return void(Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 查询摩托滑轨配置失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["RowName", t]));
                this.yqf.set(t, i)
            }
            return i
        }, this.fyf = t => {
            if (this.vqf && this.Hte?.IsAutonomousProxy) switch (t) {
                case this.TWf.JumpAlongRailConfig.SkillId:
                    this.gyf();
                    break;
                case this.TWf.SwitchRailConfig.SkillId:
                    this.Cyf();
                    break;
                case this.TWf.JumpOffRailConfig.SkillId:
                    this.pyf();
                    break;
                case this.TWf.JumpToRailConfig.SkillId:
                    this.vyf();
                    break;
                default:
                    this.kRm && this.qRm.Size && (this.TWf.BasicRailMoveConfig.AllowUseSkillIds.has(t) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 尝试使用滑轨中不允许的技能，自动退出摩托滑轨", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["SkillId", t]), this.SetClearAllRailMoveAndTickImmediately()))
            }
        }, this.OnVehicleBeenEntered = t => {}, this.OnVehicleBeenLeaved = t => {
            t.IsDriver && this.SetClearAllRailMoveAndTickImmediately()
        }, this.k8f = void 0, this.Ytg = !1, this.v$f = void 0, this.yyf = (t, i, e, o = !1) => {
            var s;
            this.Hte && (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleRailMoveComponent] VehicleRailMoveUpdater", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["Dist", this.k8f?.GetLocation() && t ? Vector_1.Vector.Dist(this.k8f.GetLocation(), t) : void 0]), (t || i) && (s = this.k8f?.GetLocation(), this.k8f || (this.k8f = Transform_1.Transform.Create(this.Hte.ActorQuatProxy, this.Hte.ActorLocationProxy, Vector_1.Vector.OneVectorProxy)), t && s && Vector_1.Vector.DistSquared(s, t) > LOG_THRESHOLD_MOVE_TOO_FAR_DIST_SQUARED && (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ? Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleRailMoveComponent] VehicleRailMove too far!", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["OldLoc", s], ["NewLoc", t], ["Dist", Vector_1.Vector.Dist(s, t)]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleRailMoveComponent] VehicleRailMove too far!", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["OldLoc", s], ["NewLoc", t], ["Dist", Vector_1.Vector.Dist(s, t)])), t && this.k8f.SetLocation(t), i) && this.k8f.SetRotation(i.Quaternion()), this.Ytg = o, e) && (this.v$f || (this.v$f = Vector_1.Vector.Create()), e.GetClampedToSize(0, MORTOR_MAX_SPEED, this.v$f), this.v$f.Equals(e) || Log_1.Log.CheckDebug() && Log_1.Log.Debug("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 设置速度过大，限制在区间内", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["OriginVelocitySize", e.Size()], ["OriginVelocity", e]))
        }, this.Syf = (t, i, e) => {
            return !!this.Hte && (t && t.DeepCopy(this.k8f?.GetLocation() ?? this.Hte.ActorLocationProxy), i && i.DeepCopy(this.k8f?.GetRotation().Rotator() ?? this.Hte.ActorRotationProxy), !e || !(!this.kRm?.GetVelocity(e) && ((t = this.Hte?.Actor?.VehicleMovementComponent)?.IsValid() ? (e.FromUeVector(t.Velocity), 0) : !(i = this.Hte.Owner?.D_GetVelocity()) || (e.FromUeVector(i), 0))))
        }
    }
    GetIsInRailMoveMode() {
        return this.BRm
    }
    get TWf() {
        return this.z$m?.GetRailMoveConfig() ?? this.IWf
    }
    bWf(t) {
        t !== this.z$m && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 更新当前轨道", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["OldRailSplineId", this.z$m?.GetRailSplineId()], ["NewRailSplineId", t?.GetRailSplineId()]), this.z$m && this.RWf(), this.z$m = t, this.z$m) && this.LWf()
    }
    LWf() {
        if (this.z$m) {
            for (var [t, i] of this.TWf.BasicRailMoveConfig.ModifyVehicleTagsOnEnterRail) this.tPm(t, i);
            for (var [e, o] of this.TWf.BasicRailMoveConfig.ModifyVehicleBuffsOnEnterRail) this.DJf(e, o, "摩托入轨修改Buff");
            for (var [s, r] of this.TWf.BasicRailMoveConfig.ModifyDriverPlayerTagsOnEnterRail) this.VRm(s, r);
            for (var [a, h] of this.TWf.BasicRailMoveConfig.ModifyDriverBuffsOnEnterRail) this.UJf(a, h, "摩托入轨修改Buff");
            var l = this.z$m.GetRailCreatureDataId();
            l && this.wWf(l)
        }
    }
    RWf() {
        if (this.z$m) {
            for (var [t, i] of this.TWf.BasicRailMoveConfig.ModifyVehicleTagsOnLeaveRail) this.tPm(t, i);
            for (var [e, o] of this.TWf.BasicRailMoveConfig.ModifyVehicleBuffsOnLeaveRail) this.DJf(e, o, "摩托离轨修改Buff");
            for (var [s, r] of this.TWf.BasicRailMoveConfig.ModifyDriverPlayerTagsOnLeaveRail) this.VRm(s, r);
            for (var [a, h] of this.TWf.BasicRailMoveConfig.ModifyDriverBuffsOnLeaveRail) this.UJf(a, h, "摩托离轨修改Buff");
            var l = this.z$m.GetRailCreatureDataId();
            l && this.PWf(l), this.Mqf(this.TWf.BasicRailMoveConfig.AutoEnterRailCdAfterLeaveRail * CommonDefine_1.MILLIONSECOND_PER_SECOND)
        }
    }
    PWf(i) {
        var t = Protocol_1.Aki.Protocol.sOm.create();
        t.F4n = i, t.lOm = Protocol_1.Aki.Protocol._Om.Proto_MotorSliderInteractType_NormalExit, Net_1.Net.Call(25867, t, t => {
            t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 请求退出旧轨道失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["OldRailCreatureDataId", i], ["ErrorCode", t?.Q4n])
        })
    }
    wWf(i) {
        var t = Protocol_1.Aki.Protocol.sOm.create();
        t.F4n = i, t.lOm = Protocol_1.Aki.Protocol._Om.Proto_MotorSliderInteractType_Enter, Net_1.Net.Call(25867, t, t => {
            t && t.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || (Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 请求进入新轨道失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["NewRailCreatureDataId", i], ["ErrorCode", t?.Q4n]), this.z$m?.GetRailCreatureDataId() === i && this.SetFinishCurrentRailMove())
        })
    }
    QQf(i) {
        var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(this.Entity.Id);
        if (e) {
            e = this.aeu?.AddCue(i, {
                Instigator: e
            });
            if (void 0 !== e && e !== GameplayCueController_1.INSTANT_CUE_HANDLE) {
                let t = this.XQf.get(i);
                t || (t = new Set, this.XQf.set(i, t)), t.add(e)
            }
        }
    }
    KQf(t) {
        var i = this.XQf.get(t);
        if (i) {
            for (const e of i) this.aeu?.RemoveCueByHandle(e);
            this.XQf.delete(t)
        }
    }
    YQf() {
        for (const t of this.XQf.values())
            for (const i of t) this.aeu?.RemoveCueByHandle(i);
        this.XQf.clear()
    }
    UpdateDefaultRailMoveConfig() {
        MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.UpdateRailMoveConfig(MotorcycleRailMoveDefine_1.DEFAULT_MOTOR_RAIL_MOVE_CONFIG_NAME, this.IWf, this.GetRailMoveConfigUeData)
    }
    p$f(t = !0) {
        if (this.myf !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.myf), this.myf = ResourceSystem_1.ResourceSystem.InvalidId), !this.vqf) {
            const e = MotorcycleRailMoveDefine_1.DT_MOTOR_RAIL_MOVE_CONFIG_PATH;
            if (t) {
                let i = !1;
                t = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.DataTable, t => {
                    i = !0, t ? (this.vqf = t, this.myf !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.myf), this.myf = ResourceSystem_1.ResourceSystem.InvalidId)) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 加载轨道移动配置DT表失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["DtPath", e])
                });
                i || t === ResourceSystem_1.ResourceSystem.InvalidId || (this.myf = t)
            } else {
                t = ResourceSystem_1.ResourceSystem.Load(e, UE.DataTable);
                t ? this.vqf = t : Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 加载轨道移动配置DT表失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["DtPath", e])
            }
        }
    }
    OnInitData(t) {
        return this.p$f(!0), !0
    }
    OnInit(t) {
        return this.Hte = this.Entity.GetComponent(247), this.EIe = this.Entity.GetComponent(0), !0
    }
    OnActivate() {
        this.UpdateDefaultRailMoveConfig(), this.ph_ = this.Entity.GetComponent(250), this.Lie = this.Entity.GetComponent(254), this.aeu = this.Entity.GetComponent(238), this.$zo = this.Entity.GetComponent(257), this.TXf = this.Entity.GetComponent(30), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.fyf) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.fyf), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.OnVehicleBeenEntered) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.OnVehicleBeenEntered), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.OnVehicleBeenLeaved) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.OnVehicleBeenLeaved)
    }
    OnEnd() {
        return EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.Eyf(), !0
    }
    gyf() {
        this.BRm && this.gxf()
    }
    Cyf() {
        var t;
        this.BRm && void 0 !== (t = (ModelManager_1.ModelManager.InputModel?.GetAxisValues())?.get(InputEnums_1.EInputAxis.MoveRight)) && 0 !== t && (t < 0 ? this.i2m(0) : this.i2m(2))
    }
    pyf() {
        var t;
        this.BRm && void 0 !== (t = (ModelManager_1.ModelManager.InputModel?.GetAxisValues())?.get(InputEnums_1.EInputAxis.MoveRight)) && 0 !== t && (t < 0 ? this.Iyf(0) : this.Iyf(2))
    }
    vyf() {
        this.BRm || this.o2m()
    }
    OnTick(t) {
        this.vqf && (this.GRm(t * CommonDefine_1.SECOND_PER_MILLIONSECOND), this.FRm(), this.Tyf(), this.IGf())
    }
    GRm(t) {
        var i = this.kRm;
        this.kRm?.IsFinishMove && (this.kRm.IsFinishMoveOnFailure && (Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39, "VehicleRailMoveData因失败而结束，清除后续滑轨移动", ["Type", this.kRm.Type]), this.qRm.Clear()), this.kRm.Exit(), this.kRm = void 0), void 0 === this.kRm && this.qRm.Size && (this.kRm = this.qRm.Pop(), this.kRm.Enter(i) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 尝试进入目标MoveData失败，自动退出，并清除后续滑轨移动", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["RailMoveDataType", this.kRm?.Type]), this.qRm.Clear(), this.kRm.Exit(), this.kRm = void 0)), !i && this.kRm ? (this.bWf(this.kRm.RelatedRail), this.NRm()) : i && !this.kRm ? (this.jRm(), this.bWf(void 0)) : this.bWf(this.kRm?.RelatedRail), this.BRm && this.kRm && (t > LOG_THRESHOLD_DELTA_TIME_TOO_BIG && (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ? Log_1.Log.CheckError() && Log_1.Log.Error("MotorRailMove", 39, "[MotorcycleRailMoveComponent] Delta time too big!", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["deltaSeconds", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleRailMoveComponent] Delta time too big!", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["deltaSeconds", t])), this.kRm.Tick(t), this.y$f(t))
    }
    y$f(t) {
        if (this.Hte?.VehicleMoveComp) {
            var i, e = this.Hte.VehicleMoveComp,
                o = (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39, "[MotorcycleRailMoveComponent] ApplyRailMove", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()], ["DeltaSec", t], ["Dist", this.k8f?.GetLocation() && this.Hte.ActorLocationProxy ? Vector_1.Vector.Dist(this.k8f.GetLocation(), this.Hte.ActorLocationProxy) : void 0]), e.VehicleMovement);
            if (this.v$f && (e.SetForceSpeed(this.v$f), (e = o?.WheelDisplayInfosObj) && 2 <= e.DisplayInfos.Num() && (i = this.v$f.Size(), e.DisplayInfos.Get(0).WheelSpeed = i, e.DisplayInfos.Get(1).WheelSpeed = i, e.DisplayInfos.Get(0).WheelAccel = 0, e.DisplayInfos.Get(1).WheelAccel = 0), this.Hte.ResetCachedVelocityTime()), this.k8f && o) {
                if (o.UpdateMotorRailMoveTransform(t, this.k8f.ToUeTransform(), !0, this.Ytg), this.TXf?.MarkDebugRecord("MotorcycleRailMoveComponent应用移动后"), this.ph_)
                    for (const s of this.ph_.PassengerInfoMap.values())(s.PassengerEntity?.GetComponent(30))?.MarkDebugRecord("MotorcycleRailMoveComponent应用移动后");
                this.Hte.ResetLocationCachedTime(), this.Hte.ResetRotationCachedTime()
            }
        }
    }
    NRm() {
        this.BRm || (this.BRm = !0, this.Hte?.VehicleMoveComp && (this.Hte.VehicleMoveComp.IsSpecialMove = !0, this.Hte.VehicleMoveComp.DisableUeMovementTick("进入滑轨移动"), this.Hte.VehicleMoveComp.VehicleMovement?.ResetMotorRailMoveData()), this.tPm(248120534, !0), this.VRm(342806233, !0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CheckClientEvent, this.WQf)) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CheckClientEvent, this.WQf)
    }
    jRm() {
        this.BRm && (this.BRm = !1, this.k8f = void 0, this.Ytg = !1, this.v$f = void 0, this.Hte?.VehicleMoveComp && (this.Hte.VehicleMoveComp.IsSpecialMove = !1, this.Hte.VehicleMoveComp.EnableUeMovementTick("退出滑轨移动"), this.Hte.VehicleMoveComp.VehicleMovement?.ResetMotorRailMoveData()), this.tPm(248120534, !1), this.VRm(342806233, !1), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CheckClientEvent, this.WQf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CheckClientEvent, this.WQf), this.YQf(), this.Mqf(this.TWf.BasicRailMoveConfig.AutoEnterRailCdAfterLeaveRailMove * CommonDefine_1.MILLIONSECOND_PER_SECOND))
    }
    FRm() {
        this.ph_?.Driver && this.ph_.Driver.Id === Global_1.Global.BaseCharacter?.GetEntityIdNoBlueprint() && this.Hte && (this.HRm(), this.$Rm())
    }
    HRm() {
        let t = !1;
        var i = this.wyf();
        i ? this.Ryf(i) : this.Lyf() && (t = !0), this.tPm(1506180277, t)
    }
    wyf() {
        if (!this.uyf && this.Hte && !this.BRm && this.qRm.Empty && !this.kRm && !this.IsInNotAllowedSkill()) {
            let t = Number.MAX_VALUE,
                i = void 0;
            for (const o of MotorcycleRailComponent_1.MotorcycleRailComponent.AllRailsThatPlayerInRange) {
                var e;
                o.GetRailSplineType() !== IComponent_1.ESplineType.MotorSlide || (e = o.GetDistanceToRail(this.Syf)) < 0 || e >= t || (o.GetRailMoveConfig() || o.InitRailMoveConfig(this.GetRailMoveConfigUeData), o.CheckIsRailCanDirectlyEnter(this.Syf) && (t = e, i = o))
            }
            return i || void 0
        }
    }
    Lyf() {
        if (this.Hte && !this.BRm && this.qRm.Empty && !this.kRm && !this.IsInNotAllowedSkill()) {
            let t = Number.MAX_VALUE,
                i = void 0;
            for (const o of MotorcycleRailComponent_1.MotorcycleRailComponent.AllRailsThatPlayerInRange) {
                var e;
                o.GetRailSplineType() !== IComponent_1.ESplineType.MotorSlide || (e = o.GetDistanceToRail(this.Syf)) < 0 || e >= t || (o.GetRailMoveConfig() || o.InitRailMoveConfig(this.GetRailMoveConfigUeData), o.CheckIsRailCanJumpEnter(this.Syf) && (t = e, i = o))
            }
            return i || void 0
        }
    }
    $Rm() {
        var t = !!this.XRm(0),
            i = !!this.XRm(2);
        this.VRm(1284083505, t), this.VRm(578211242, i), this.tPm(1126125546, t || i)
    }
    XRm(i) {
        if (this.Hte && this.BRm && this.qRm.Empty && this.kRm && this.kRm instanceof MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData) {
            var e = this.kRm.GetCurrentSegmentPointOption();
            if (e) {
                var o = this.kRm.GetIsMoveAlongSplineForward();
                let t = void 0;
                if (t = 0 === i ? o ? e.LeftTargetId : e.RightTargetId : o ? e.RightTargetId : e.LeftTargetId) {
                    o = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(t)?.Entity?.GetComponent(337);
                    if (o && o.GetRailSplineType() === IComponent_1.ESplineType.MotorSlide)
                        if (o.GetRailMoveConfig() || o.InitRailMoveConfig(this.GetRailMoveConfigUeData), o.CheckIsRailCanSwitch(this.Syf), o.GetRelativeSideOfTarget(this.Syf) === i) return o
                }
            }
        }
    }
    IGf() {
        this.kRm && this.IsInNotAllowedSkill() && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleRailMoveComponent] 检测到使用滑轨中不允许的技能，自动退出摩托滑轨", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()]), this.SetClearAllRailMove())
    }
    Tyf() {
        let t = !1;
        var i;
        this.BRm && (i = (ModelManager_1.ModelManager.InputModel?.GetAxisValues())?.get(InputEnums_1.EInputAxis.MoveRight), t = void 0 !== i && 0 !== i), this.tPm(1114941504, t), t && this.Pyf(1126125546) && this.Entity.GetComponent(42)?.BeginSkillAsync(this.TWf.SwitchRailConfig.SkillId, {
            Reason: "[MotorcycleRailMoveComponent] 释放切轨技能"
        }).finally(void 0)
    }
    VRm(t, i) {
        var e, o = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.IsPlayerExist(o) && (e = ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(o, t, !0), i && !e ? ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(o, t) : !i && e && ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(o, t))
    }
    tPm(t, i) {
        var e, o = this.Lie;
        o && (e = o.HasTag(t), i && !e ? o.AddTag(t) : !i && e && o.RemoveTag(t))
    }
    Pyf(t) {
        var i = this.Lie;
        return !!i && i.HasTag(t)
    }
    DJf(t, i, e) {
        this.EIe && this.$zo && (i ? this.$zo?.AddBuff(t, {
            InstigatorId: this.EIe.GetCreatureDataId(),
            Reason: e,
            PreMessageId: this.EIe.MotorContextId
        }) : this.$zo?.RemoveBuff(t, -1, e, this.EIe.MotorContextId))
    }
    UJf(t, i, e) {
        var o;
        this.EIe && (o = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()?.GetComponent(200)) && (i ? o.AddBuff(t, {
            InstigatorId: this.EIe.GetCreatureDataId(),
            Reason: e,
            PreMessageId: this.EIe.MotorContextId
        }) : o.RemoveBuff(t, -1, e, this.EIe.MotorContextId))
    }
    SetClearAllRailMove() {
        this.kRm && (this.kRm.IsFinishMove = !0), this.qRm.Clear()
    }
    SetClearAllRailMoveAndTickImmediately() {
        this.kRm && (this.kRm.IsFinishMove = !0), this.qRm.Clear(), this.OnTick(0)
    }
    SetFinishCurrentRailMove() {
        this.kRm && (this.kRm.IsFinishMove = !0)
    }
    TryJumpToSpecifiedRail(t) {
        t?.Entity.IsInit && (this.BRm && this.SetClearAllRailMove(), this.YRm(t))
    }
    TryDirectlyEnterSpecifiedRail(t) {
        t?.Entity.IsInit && (this.BRm && this.SetClearAllRailMove(), this.Ryf(t))
    }
    YRm(t) {
        var i = t.GetRailSplineComp(),
            e = t.GetRailSplineCurve(),
            o = t.GetRailSplineData(),
            s = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t.GetRailMoveConfig());
        i && o && s && e ? ((i = new MotorcycleJumpToRailMoveData_1.MotorcycleJumpToRailMoveData(this.Entity, t)).MoveConfig.DeepCopy(s), i.TargetSpline = e, i.GravityDir.DeepCopy(GravityUtils_1.GravityUtils.GetGravityDirectForActor(this.Hte)), i.MoveUpdater = this.yyf, i.MoveGetter = this.Syf, this.qRm.Push(i), (i = new MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData(this.Entity, t)).MoveConfig.DeepCopy(s), i.Spline = e, i.SplinePointOptions.push(...o.Points), i.MoveUpdater = this.yyf, i.MoveGetter = this.Syf, this.qRm.Push(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleRailMoveComponent] AddJumpToTargetRailMove失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()])
    }
    Ryf(t) {
        var i = t.GetRailSplineComp(),
            e = t.GetRailSplineCurve(),
            o = t.GetRailSplineData(),
            s = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t.GetRailMoveConfig());
        i && o && s && e ? ((i = new MotorcycleSimpleMoveToRailMoveData_1.MotorcycleSimpleMoveToRailMoveData(this.Entity, t)).MoveConfig.DeepCopy(s), i.TargetSpline = e, i.MoveUpdater = this.yyf, i.MoveGetter = this.Syf, this.qRm.Push(i), (i = new MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData(this.Entity, t)).MoveConfig.DeepCopy(s), i.Spline = e, i.SplinePointOptions.push(...o.Points), i.MoveUpdater = this.yyf, i.MoveGetter = this.Syf, this.qRm.Push(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleRailMoveComponent] AddDirectlyEnterTargetRailMove失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()])
    }
    Ayf(t) {
        var i = t.GetRailSplineComp(),
            e = t.GetRailSplineCurve(),
            o = t.GetRailSplineData(),
            s = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t.GetRailMoveConfig());
        i && o && s && e ? ((i = new MotorcycleSwitchRailMoveData_1.MotorcycleSwitchRailMoveData(this.Entity, this.z$m)).MoveConfig.DeepCopy(s), i.TargetSpline = e, i.GravityDir.DeepCopy(GravityUtils_1.GravityUtils.GetGravityDirectForActor(this.Hte)), i.MoveUpdater = this.yyf, i.MoveGetter = this.Syf, this.qRm.Push(i), (i = new MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData(this.Entity, t)).MoveConfig.DeepCopy(s), i.Spline = e, i.SplinePointOptions.push(...o.Points), i.MoveUpdater = this.yyf, i.MoveGetter = this.Syf, this.qRm.Push(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleRailMoveComponent] AddSwitchTargetRailMove失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()])
    }
    Dyf(t, i) {
        var e = t.GetRailSplineComp(),
            o = t.GetRailSplineCurve(),
            s = t.GetRailSplineData(),
            r = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t.GetRailMoveConfig());
        e && s && r && o ? ((e = new MotorcycleJumpFromRailMoveData_1.MotorcycleJumpFromRailMoveData(this.Entity, t)).MoveConfig.DeepCopy(r), e.Spline = o, e.SplinePointOptions.push(...s.Points), e.JumpSideDir = i, e.GravityDir.DeepCopy(GravityUtils_1.GravityUtils.GetGravityDirectForActor(this.Hte)), e.MoveUpdater = this.yyf, e.MoveGetter = this.Syf, this.qRm.Push(e)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleRailMoveComponent] AddDirectlyEnterTargetRailMove失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()])
    }
    Cxf(t, i) {
        var e = t.GetRailSplineComp(),
            o = t.GetRailSplineCurve(),
            s = t.GetRailSplineData(),
            r = (t.GetRailMoveConfig() || t.InitRailMoveConfig(this.GetRailMoveConfigUeData), t.GetRailMoveConfig());
        e && s && r && o ? ((e = new MotorcycleJumpAlongRailMoveData_1.MotorcycleJumpAlongRailMoveData(this.Entity, t)).MoveConfig.DeepCopy(r), e.TargetSpline = o, e.TargetIsForward = i, e.GravityDir.DeepCopy(GravityUtils_1.GravityUtils.GetGravityDirectForActor(this.Hte)), e.MoveUpdater = this.yyf, e.MoveGetter = this.Syf, this.qRm.Push(e), (i = new MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData(this.Entity, t)).MoveConfig.DeepCopy(r), i.Spline = o, i.SplinePointOptions.push(...s.Points), i.MoveUpdater = this.yyf, i.MoveGetter = this.Syf, this.qRm.Push(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("MotorRailMove", 39, "[MotorcycleRailMoveComponent] AddDirectlyEnterTargetRailMove失败", ["PbDataId", this.Entity.GetComponent(0)?.GetPbDataId()])
    }
    i2m(t) {
        t = this.XRm(t);
        return !!t && (this.SetClearAllRailMove(), this.Ayf(t), !0)
    }
    o2m() {
        var t = this.Lyf();
        return !!t && (this.YRm(t), !0)
    }
    Iyf(t) {
        var i;
        return !!this.BRm && !(!this.kRm || this.kRm.IsFinishMove || !this.qRm.Empty) && this.kRm instanceof MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData && !(!(i = this.kRm.RelatedRail) || i.GetRailSplineType() !== IComponent_1.ESplineType.MotorSlide || (this.SetClearAllRailMove(), this.Dyf(i, t), 0))
    }
    gxf() {
        var t, i;
        return !!(this.BRm && this.kRm && !this.kRm.IsFinishMove && this.kRm instanceof MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData) && (t = this.kRm.GetIsMoveAlongSplineForward(), (i = this.kRm.RelatedRail) && !i.GetRailMoveConfig() && i.InitRailMoveConfig(this.GetRailMoveConfigUeData), !!i?.CheckIsRailCanJumpAlongAtDirection(this.Syf, this.kRm)) && (this.SetClearAllRailMove(), this.Cxf(i, t), !0)
    }
    Mqf(t) {
        this.Eyf(), t < TimerSystem_1.MIN_TIME || t > TimerSystem_1.MAX_TIME ? this.uyf = !1 : (this.cyf = TimerSystem_1.TimerSystem.Delay(() => {
            this.uyf = !1, this.Eyf()
        }, t), this.cyf?.Valid() && (this.uyf = !0))
    }
    Eyf() {
        this.cyf?.Valid() && TimerSystem_1.TimerSystem.Remove(this.cyf), this.cyf = void 0
    }
    IsInNotAllowedSkill() {
        var t = this.Entity.GetComponent(42);
        return !!t?.CurrentSkill && (t = t.CurrentSkill.SkillId, !this.TWf.BasicRailMoveConfig.AllowUseSkillIds.has(t)) && this.TWf.JumpAlongRailConfig.SkillId !== t && this.TWf.SwitchRailConfig.SkillId !== t && this.TWf.JumpOffRailConfig.SkillId !== t && this.TWf.JumpToRailConfig.SkillId !== t
    }
    GmForceReloadRailMoveConfig() {
        this.UpdateDefaultRailMoveConfig();
        for (const t of MotorcycleRailComponent_1.MotorcycleRailComponent.AllRailsThatPlayerInRange) t.GetRailSplineType() === IComponent_1.ESplineType.MotorSlide && t.GetRailMoveConfig() && t.InitRailMoveConfig(this.GetRailMoveConfigUeData)
    }
};
MotorcycleRailMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(336)], MotorcycleRailMoveComponent), exports.MotorcycleRailMoveComponent = MotorcycleRailMoveComponent;
//# sourceMappingURL=MotorcycleRailMoveComponent.js.map