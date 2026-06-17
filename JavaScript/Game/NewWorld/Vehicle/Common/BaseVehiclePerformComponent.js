"use strict";
var BaseVehiclePerformComponent_1, __decorate = this && this.__decorate || function (e, t, i, r) {
    var o, s = arguments.length,
        n = s < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, r);
    else
        for (var h = e.length - 1; 0 <= h; h--)(o = e[h]) && (n = (s < 3 ? o(n) : 3 < s ? o(t, i, n) : o(t, i)) ||
            n);
    return 3 < s && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseVehiclePerformComponent = exports.ALWAYS_SUCCESS_VEHICLE_PREPERFORM_HANDLE = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FormationAttributeController_1 = require("../../../Module/Abilities/FormationAttributeController"),
    VehicleConfig_1 = require("./VehicleConfig"),
    VehicleInfoDefines_1 = require("./VehicleInfoDefines");
exports.ALWAYS_SUCCESS_VEHICLE_PREPERFORM_HANDLE = 1;
let BaseVehiclePerformComponent = BaseVehiclePerformComponent_1 =
    class BaseVehiclePerformComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.CreatureData = void 0, this.MaxSeatCount = 0, this.DriverSeat = -1, this
                .CanBeenManipulated = !0, this.VehicleType = "Gongduola", this.Config = void 0, this
                .ConfigInternal = void 0, this.VehicleFeatures = new Set, this.Wpg = void 0, this.DriverInternal =
                void 0, this.PassengerInfoMap = new Map, this.SeatInfoMap = new Map, this.IsPendingDestroy = !1,
                this._4f = void 0, this.EntityHandle = void 0, this.TmpVector1 = Vector_1.Vector.Create(), this
                .TmpVector2 = Vector_1.Vector.Create(), this.TmpVector3 = Vector_1.Vector.Create(), this
                .TmpVector4 = Vector_1.Vector.Create(), this.TmpVector5 = Vector_1.Vector.Create(), this
                .TmpRotator = Rotator_1.Rotator.Create(), this.TmpQuat1 = Quat_1.Quat.Create(), this.TmpQuat2 =
                Quat_1.Quat.Create(), this.TmpTrans1 = Transform_1.Transform.Create(), this.TmpTrans2 = Transform_1
                .Transform.Create(), this.OnRemoveEntity = (e, t) => {
                    EventSystem_1.EventSystem.RemoveWithTarget(this.EntityHandle, EventDefine_1.EEventName
                        .RemoveEntity, this.OnRemoveEntity), this.EntityHandle = void 0;
                    for (const i of this.PassengerInfoMap.values()) i.PassengerEntity?.Valid && this.Leave(i
                        .PassengerEntity)
                }, this.u4f = "TrialAttributeModifier"
        }
        GetCurrentOrLastDriver() {
            return this.Driver || (void 0 !== this.Wpg ? EntitySystem_1.EntitySystem.Get(this.Wpg) : void 0)
        }
        get Driver() {
            return this.DriverInternal
        }
        set Driver(e) {
            var t;
            this.DriverInternal !== e && (t = this.DriverInternal, this.DriverInternal = e, EventSystem_1
                .EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange, t, e),
                this.OnSetDriver(), e) && (this.Wpg = e.Id)
        }
        OnSetDriver() {}
        OnInitData(e) {
            this.CreatureData = this.Entity.GetComponent(0);
            var t = this.CreatureData.GetPbEntityInitData();
            if (t?.ComponentsData) {
                var i = (0, IComponent_1.getComponent)(t.ComponentsData, "BaseInfoComponent");
                if (!i?.Category.VehicleType) return Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50,
                    "无法获取载具类型", ["PbDataId", this.CreatureData.GetPbDataId()], ["CreatureId", this
                        .CreatureData.GetCreatureDataId()
                    ]), !1;
                this.VehicleType = i.Category.VehicleType;
                i = (0, IComponent_1.getComponent)(t.ComponentsData, "VehicleComponent");
                i && (this.MaxSeatCount = i.SeatCount, this.DriverSeat = i.DriverSeat !== VehicleInfoDefines_1
                    .INVALID_SEAT ? i.DriverSeat : -1, i.VehicleTypedConfig) && (this._4f = i.VehicleTypedConfig
                    .TrialAttributeId)
            }
            return !0
        }
        OnStart() {
            return this.EntityHandle = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id),
                EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle, EventDefine_1.EEventName.RemoveEntity,
                    this.OnRemoveEntity), !0
        }
        OnEnd() {
            return this.Driver = void 0, super.OnEnd()
        }
        OnActivate() {
            this.InitVehicleFeatures()
        }
        OnPostActivate() {
            this.Entity.Active && ControllerHolder_1.ControllerHolder.VehicleController.OnVehicleEnable(this.Entity)
        }
        OnEnable() {
            ControllerHolder_1.ControllerHolder.VehicleController.OnVehicleEnable(this.Entity)
        }
        OnAfterTick(e) {
            for (const t of this.PassengerInfoMap.values())(t.PassengerEntity?.GetComponent(1))
                ?.ResetAllCachedTime()
        }
        InitVehicleConfig() {
            var e = this.LoadVehicleConfigAsset();
            return this.Config = new VehicleConfig_1.VehicleConfig(this.Entity, e), this.ConfigInternal = this
                .Config.DeepCopy(), this.Config.Init()
        }
        LoadVehicleConfigAsset() {
            var e = this.CreatureData?.GetPbEntityInitData();
            if (e?.ComponentsData) {
                e = (0, IComponent_1.getComponent)(e.ComponentsData, "VehicleComponent");
                if (e && "" !== e.Config && "None" !== e.Config) return this.LoadVehicleConfig(e.Config);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 50, "载具初始化没有VehicleComp组件或没有配置载具DA", [
                    "PbDataId", this.CreatureData?.GetPbDataId()
                ], ["CreatureId", this.CreatureData?.GetCreatureDataId()])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50, "载具初始化失败，没有组件信息", ["PbDataId", this
                .CreatureData?.GetPbDataId()
            ], ["CreatureId", this.CreatureData?.GetCreatureDataId()])
        }
        LoadVehicleConfig(e) {
            var t = ResourceSystem_1.ResourceSystem.Load(e, UE.BP_VehicleConfig_C);
            if (t?.IsValid()) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50, "载具初始化失败，无法读取有效的载具DA配置", ["PbDataId", this
                .CreatureData?.GetPbDataId()
            ], ["CreatureId", this.CreatureData?.GetCreatureDataId()], ["Path", e])
        }
        InitVehicleFeatures() {
            var e = this.CreatureData?.GetPbEntityInitData();
            if (e) {
                e = (0, IComponent_1.getComponent)(e.ComponentsData, "VehicleComponent");
                if (e?.VehicleFeatures?.length)
                    for (const i of e.VehicleFeatures) {
                        var t = i.Type;
                        switch (this.VehicleFeatures.add(t), t) {
                            case 1:
                                this.InitVehicleMovementFeature(i);
                                break;
                            case 2:
                                this.InitVehicleBattleFeature(i)
                        }
                    }
            }
        }
        InitVehicleMovementFeature(e) {}
        InitVehicleBattleFeature(e) {}
        TryEnter(e, t) {
            return !!this.EnterConditionCheck(e, t) && (e.GetComponent(1)
                .CreatureData?.IsRole() ? this.cgg(e, t, 0) : this.dgg(e, t, 0), !0)
        }
        TryEnterAtOnce(e, t, i = "", r = !1) {
            var o, s, n, h;
            return this.EnterConditionCheck(e, t) ? (o = ++BaseVehiclePerformComponent_1.PrePerformHandleGenerator,
                    s = this.Entity.GetComponent(0), n = e.GetComponent(1), (h = new VehicleInfoDefines_1
                        .ScenePlayerVehicleInfo)
                    .EntityCreatureId = n.CreatureData.GetCreatureDataId(), h.VehicleCreatureId = s
                    .GetCreatureDataId(), h.Seat = t, h.ExitType = 1, h.PlayerId = n.CreatureData.GetPlayerId(), n
                    .CreatureData?.IsRole() ? (r || this.cgg(e, t, o, i), ModelManager_1.ModelManager.VehicleModel
                        .UpdatePlayerVehicleData(h)) : (r || this.dgg(e, t, o, i), ModelManager_1.ModelManager
                        .VehicleModel.UpdateEntityVehicleData(h)), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Vehicle", 50, "[BaseVehicleComp] 预表现请求进入载具", ["V_PbDataId", this.CreatureData
                        .GetPbDataId()], ["V_CreatureId", this.CreatureData.GetCreatureDataId()], ["P_PbDataId", e
                            .GetComponent(0)
                            ?.GetPbDataId()
                        ], ["P_CreatureId", e.GetComponent(0)
                            ?.GetCreatureDataId()
                        ], ["P_PlayerId", e.GetComponent(0)
                            ?.GetPlayerId()
                        ], ["Seat", t], ["isDriver", this.DriverSeat === t], ["Reason", i]), this.Enter(e, t), o) :
                0
        }
        Enter(e, t, i = !1) {
            var r, o = this.DriverSeat === t,
                s = new VehicleInfoDefines_1.VehiclePassengerInfo,
                n = (s.VehicleEntity = this.Entity, s.PassengerEntity = e, s.VehicleType = this.VehicleType, s
                    .IsDriver = o, s.Seat = t, e.GetComponent(0)),
                h = e.GetComponent(246),
                a = this.Entity.GetComponent(1),
                _ = this.CreatureData.GetPbDataId(),
                h = (o && (r = n.GetPlayerId(), a?.SetAutonomous(r === ModelManager_1.ModelManager.CreatureModel
                    .GetPlayerId()), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Vehicle", 50,
                    "[BaseVehicleComp] 进入载具设置移动主控", ["v", r === ModelManager_1.ModelManager.CreatureModel
                        .GetPlayerId()
                    ]), h?.VehicleEntity && h.VehicleEntity !== this.Entity && (a = h.VehicleEntity
                    .GetComponent(250), r = h.VehicleEntity.GetComponent(0), Log_1.Log.CheckError() && Log_1.Log
                    .Error("Vehicle", 50, "[BaseVehicleComp] 进入载具时乘客已在其他载具上", ["Passenger", n.GetPbDataId()], [
                        "OldVehicle", r?.GetPbDataId()
                    ], ["NewVehicle", _]), a?.Leave(e, 1)), this.SeatInfoMap.get(t));
            if (h) {
                if (h.PassengerEntity === e) return;
                n = h.PassengerEntity.GetComponent(0);
                Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50, "[BaseVehicleComp] 进入载具时目标位置已有实体", [
                    "Vehicle", _
                ], ["OldPassenger", n?.GetPbDataId()], ["NewPassenger", e.GetComponent(0)
                    ?.GetPbDataId()
                ], ["Seat", t]), this.Leave(h.PassengerEntity, 1)
            }
            this.PassengerInfoMap.set(e.Id, s), this.SeatInfoMap.set(t, s), o && (this.Driver = e), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("Vehicle", 50, "[BaseVehicleComp] 进入载具", ["V_PbDataId", _], [
                    "V_CreatureId", this.CreatureData.GetCreatureDataId()
                ], ["P_PbDataId", e.GetComponent(0)
                    ?.GetPbDataId()
                ], ["P_CreatureId", e.GetComponent(0)
                    ?.GetCreatureDataId()
                ], ["P_PlayerId", e.GetComponent(0)
                    ?.GetPlayerId()
                ], ["Seat", t], ["isDriver", o]), this.AddTrialAttributeModifier(s), this.EnterVehiclePerform(s),
                EventSystem_1.EventSystem.EmitWithTarget(e, EventDefine_1.EEventName.OnEnterVehicle, s, i),
                EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered,
                    s, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEnterVehicle, s, i),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVehicleBeenEntered, s, i), this.Entity
                .GetComponent(252)
                ?.StartForceDisableAnimOptimization2(7)
        }
        TryLeave(e, t = 0) {
            return !!this.LeaveConditionCheck(e) && (e.GetComponent(1)
                ?.CreatureData?.IsRole() ? this.mgg(e, t, 0) : this.fgg(e, t, 0), !0)
        }
        TryLeaveAtOnce(e, t = 0, i = "", r = !1) {
            var o, s, n, h;
            return this.LeaveConditionCheck(e) ? (o = ++BaseVehiclePerformComponent_1.PrePerformHandleGenerator, h =
                this.Entity.GetComponent(0), s = e.GetComponent(1), (n = new VehicleInfoDefines_1
                    .ScenePlayerVehicleInfo)
                .EntityCreatureId = s.CreatureData.GetCreatureDataId(), n.VehicleCreatureId = h
                .GetCreatureDataId(), n.Seat = -1, n.ExitType = 1, n.PlayerId = s.CreatureData.GetPlayerId(), s
                ?.CreatureData?.IsRole() ? r || this.mgg(e, t, o, i) : r || this.fgg(e, t, o, i), ModelManager_1
                .ModelManager.VehicleModel.UpdatePlayerVehicleData(n), h = this.PassengerInfoMap.get(e.Id),
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50, "[BaseVehicleComp] 预表现请求退出载具", [
                    "V_PbDataId", this.CreatureData?.GetPbDataId()
                ], ["V_CreatureId", this.CreatureData?.GetCreatureDataId()], ["P_PbDataId", e.GetComponent(
                        0)
                    ?.GetPbDataId()
                ], ["P_CreatureId", e.GetComponent(0)
                    ?.GetCreatureDataId()
                ], ["P_PlayerId", e.GetComponent(0)
                    ?.GetPlayerId()
                ], ["Seat", h?.Seat], ["isDriver", h?.IsDriver], ["ExitType", h?.ExitType], ["Reason", i]), this
                .Leave(e, t), o) : 0
        }
        TryLeaveAll(e = 0) {
            for (var [, t] of this.PassengerInfoMap) this.TryLeave(t.PassengerEntity, e)
        }
        TryLeaveAllAtOnce(e = 0, t = "") {
            for (var [, i] of this.PassengerInfoMap) this.TryLeaveAtOnce(i.PassengerEntity, e, t)
        }
        Leave(e, t = 0, i = !1) {
            var r = this.PassengerInfoMap.get(e.Id);
            r && (r.ExitType = t, 3 !== r.ExitType) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50,
                        "[BaseVehicleComp] 退出载具", ["V_PbDataId", this.CreatureData?.GetPbDataId()], ["V_CreatureId",
                            this.CreatureData?.GetCreatureDataId()
                        ], ["P_PbDataId", e.GetComponent(0)
                            ?.GetPbDataId()
                        ], ["P_CreatureId", e.GetComponent(0)
                            ?.GetCreatureDataId()
                        ], ["P_PlayerId", e.GetComponent(0)
                            ?.GetPlayerId()
                        ], ["Seat", r.Seat], ["isDriver", r.IsDriver], ["ExitType", r.ExitType]), this
                    .LeaveVehiclePerform(r), this.RemoveTrialAttributeModifier(r), r.IsLeaving = !0, EventSystem_1
                    .EventSystem.EmitWithTarget(e, EventDefine_1.EEventName.OnLeaveVehicle, r, i), EventSystem_1
                    .EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, r, i),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLeaveVehicle, r, i), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnVehicleBeenLeaved, r, i), this.PassengerInfoMap
                    .delete(e.Id), this.SeatInfoMap.delete(r.Seat), e === this.Driver && (this.Driver = void 0),
                    0 === this.PassengerInfoMap.size) && this.Entity.GetComponent(252)
                ?.CancelForceDisableAnimOptimization(7)
        }
        ResetVehicleConfig(e = !1) {
            this.Config = this.ConfigInternal?.DeepCopy(), e && this.RefreshMoveConfigFromVehicleConfig()
        }
        RefreshMoveConfigFromVehicleConfig() {}
        FixBornLocation(e = 0, t) {}
        cgg(e, t, i, r = "") {
            var e = e.GetComponent(0),
                o = this.Entity.GetComponent(0),
                e = ModelManager_1.ModelManager.GameModeModel.IsMulti ? ModelManager_1.ModelManager.OnlineModel
                .OwnerId : e.GetPlayerId(),
                s = Protocol_1.Aki.Protocol.GC_.create();
            s.F4n = MathUtils_1.MathUtils.NumberToLong(o.GetCreatureDataId()), s.ORs = e, s.phl = !0, s.fhl = t, s
                .Lxf = !!i, s.zpg = r, Net_1.Net.Call(22092, s, e => {
                    i && (e = e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs, EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnEnterVehicleAtOnceResponse, i, e))
                })
        }
        mgg(e, t, i, r = "") {
            var o = e.GetComponent(0),
                s = this.Entity.GetComponent(0),
                e = this.PassengerInfoMap.get(e.Id),
                o = ModelManager_1.ModelManager.GameModeModel.IsMulti ? ModelManager_1.ModelManager.OnlineModel
                .OwnerId : o.GetPlayerId(),
                t = ControllerHolder_1.ControllerHolder.VehicleController.ToServerExitVehicleType(t),
                n = Protocol_1.Aki.Protocol.GC_.create();
            n.F4n = MathUtils_1.MathUtils.NumberToLong(s.GetCreatureDataId()), n.ORs = o, n.phl = !1, n.fhl = e
                .Seat, n.bI_ = t, n.Lxf = !!i, n.zpg = r, Net_1.Net.Call(22092, n, e => {
                    i && (e = e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs, EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnLeaveVehicleAtOnceResponse, i, e))
                })
        }
        dgg(e, t, i, r = "") {
            var e = e.GetComponent(0),
                o = this.Entity.GetComponent(0),
                s = ModelManager_1.ModelManager.GameModeModel.IsMulti ? ModelManager_1.ModelManager.OnlineModel
                .OwnerId : e.GetPlayerId(),
                n = Protocol_1.Aki.Protocol.Uzf.create();
            n.F4n = MathUtils_1.MathUtils.NumberToLong(e.GetCreatureDataId()), n.TI_ = MathUtils_1.MathUtils
                .NumberToLong(o.GetCreatureDataId()), n.ORs = s, n.phl = !0, n.fhl = t, n.Lxf = !!i, n.zpg = r,
                Net_1.Net.Call(23707, n, e => {
                    i && (e = e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs, EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnEnterVehicleAtOnceResponse, i, e))
                })
        }
        fgg(e, t, i, r = "") {
            var o = e.GetComponent(0),
                s = this.Entity.GetComponent(0),
                e = this.PassengerInfoMap.get(e.Id),
                n = ModelManager_1.ModelManager.GameModeModel.IsMulti ? ModelManager_1.ModelManager.OnlineModel
                .OwnerId : o.GetPlayerId(),
                t = ControllerHolder_1.ControllerHolder.VehicleController.ToServerExitVehicleType(t),
                h = Protocol_1.Aki.Protocol.Uzf.create();
            h.F4n = MathUtils_1.MathUtils.NumberToLong(o.GetCreatureDataId()), h.TI_ = MathUtils_1.MathUtils
                .NumberToLong(s.GetCreatureDataId()), h.ORs = n, h.phl = !1, h.fhl = e.Seat, h.bI_ = t, h.Lxf = !!i,
                h.zpg = r, Net_1.Net.Call(23707, h, e => {
                    i && (e = e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs, EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnLeaveVehicleAtOnceResponse, i, e))
                })
        }
        HandlePendingDestroy() {
            ControllerHolder_1.ControllerHolder.CreatureController.DelayRemoveEntityFinished(this.Entity)
        }
        EnterConditionCheck(e, t, i = !0) {
            var r = e.GetComponent(0);
            return t < 0 || t >= this.MaxSeatCount ? (i && Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50,
                "[EnterConditionCheck] 座位不合法", ["P_PbDataId", r?.GetPbDataId()], ["V_PbDataId", this
                    .CreatureData?.GetPbDataId()
                ], ["Seat", t]), !1) : this.SeatInfoMap.has(t) ? (i && Log_1.Log.CheckError() && Log_1.Log
                .Error("Vehicle", 50, "[EnterConditionCheck] 目标座位已被占用", ["P_PbDataId", r?.GetPbDataId()], [
                    "V_PbDataId", this.CreatureData?.GetPbDataId()
                ], ["Seat", t]), !1) : this.CanBeenManipulated || this.DriverSeat !== t ? !(!(e = e
                .GetComponent(246)) || e.IsOnVehicle) || (i && Log_1.Log.CheckError() && Log_1.Log.Error(
                "Vehicle", 50, "[EnterConditionCheck] 没有驾驶组件 或 已经处于载具上", ["P_PbDataId", r?.GetPbDataId()], [
                    "V_PbDataId", this.CreatureData?.GetPbDataId()
                ], ["HasDriverComp", !!e], ["Seat", t]), !1) : (i && Log_1.Log.CheckError() && Log_1.Log.Error(
                "Vehicle", 50, "[EnterConditionCheck] 自动驾驶的载具不能乘坐驾驶位", ["P_PbDataId", r?.GetPbDataId()], [
                    "V_PbDataId", this.CreatureData?.GetPbDataId()
                ], ["Seat", t]), !1)
        }
        LeaveConditionCheck(e, t = !0) {
            var i = e.GetComponent(0);
            return !!this.PassengerInfoMap.has(e.Id) || (t && Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle",
                50, "[LeaveConditionCheck] 不在此载具上无法离开", ["P_PbDataId", i?.GetPbDataId()], ["V_PbDataId",
                    this.CreatureData?.GetPbDataId()
                ]), !1)
        }
        EnterVehiclePerform(e) {}
        LeaveVehiclePerform(e) {}
        SetGravityDirectForVehicle(e, t = 0, i) {}
        SetGravityDirectForVehicleWithoutRotate(e, t = 0) {}
        IsDriver(e) {
            return this.Driver === e
        }
        IsPassenger(e) {
            return this.PassengerInfoMap.has(e.Id)
        }
        TryFindUsableSeat(t) {
            for (let e = 0; e < this.MaxSeatCount; e++)
                if ((t || e !== this.DriverSeat) && !this.SeatInfoMap.has(e)) return e;
            return -1
        }
        IsVehicleInUse(e) {
            return e === VehicleInfoDefines_1.INVALID_SEAT ? !!this.PassengerInfoMap.size : this.SeatInfoMap.has(e)
        }
        GetVehicleVelocity(e) {}
        Pug(e) {
            var t;
            return !(!this._4f || !e.IsDriver || !((t = e.PassengerEntity?.GetComponent(0)) && t.IsRole() && (t = e
                .PassengerEntity?.GetComponent(226)) && t.HasBuffAuthority()))
        }
        AddTrialAttributeModifier(e) {
            var t;
            this.Pug(e) && ((e = ConfigManager_1.ConfigManager.MotorConfig.GetTrialMotorConfig(this._4f)) ? 0 !== e
                .Level && ((t = ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(e.Level)) ? (Log_1
                        .Log.CheckInfo() && Log_1.Log.Info("Vehicle", 85, "添加试用属性Modifier", ["Level", this
                        ._4f]), FormationAttributeController_1.FormationAttributeController.AddSpeedModifier(
                            this.u4f, 14, 0, t.NitrogenRecoverRate, 1)) : Log_1.Log.CheckError() && Log_1.Log
                    .Error("Vehicle", 85, "无效的等级", ["Level", e.Level])) : Log_1.Log.CheckError() && Log_1.Log
                .Error("Vehicle", 85, "无效的试用属性", ["Id", this._4f]))
        }
        RemoveTrialAttributeModifier(e) {
            this.Pug(e) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 85, "移除试用属性Modifier", ["Id", this
                ._4f]), FormationAttributeController_1.FormationAttributeController.RemoveSpeedModifier(this
                .u4f, 14))
        }
    };
BaseVehiclePerformComponent.PrePerformHandleGenerator = exports.ALWAYS_SUCCESS_VEHICLE_PREPERFORM_HANDLE,
    BaseVehiclePerformComponent = BaseVehiclePerformComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)
        (250)
    ], BaseVehiclePerformComponent), exports.BaseVehiclePerformComponent = BaseVehiclePerformComponent;
//# sourceMappingURL=BaseVehiclePerformComponent.js.map
