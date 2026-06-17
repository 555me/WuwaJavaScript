"use strict";
var _a, __decorate = this && this.__decorate || function (e, t, o, r) {
    var a, n = arguments.length,
        i = n < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, o, r);
    else
        for (var l = e.length - 1; 0 <= l; l--)(a = e[l]) && (i = (n < 3 ? a(i) : 3 < n ? a(t, o, i) : a(t, o)) ||
            i);
    return 3 < n && i && Object.defineProperty(t, o, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Queue_1 = require("../../../../Core/Container/Queue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    GameBudgetInterfaceController_1 = require("../../../../Core/GameBudgetAllocator/GameBudgetInterfaceController"),
    Net_1 = require("../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage"),
    CreatureController_1 = require("../../../World/Controller/CreatureController"),
    GameModePromise_1 = require("../../../World/Define/GameModePromise"),
    WaitEntityTask_1 = require("../../../World/Define/WaitEntityTask"),
    CustomMovementDefine_1 = require("../../Character/Common/Component/Move/CustomMovementDefine"),
    VehicleInfoDefines_1 = require("../Common/VehicleInfoDefines"),
    WAIT_ENTITY_CREATE_TIMEOUT = 6e4,
    CHECK_DRIVE_INFO_INTERVAL = 500,
    enableMotorcycleTagId = -1118575054,
    disableMotorcycleTagId = 379437700,
    MIN_UPDATE_FIFO_BUDGET_TIME_IN_MOTORCYCLE = 6,
    SOURCE_MIN_UPDATE_FIFO_BUDGET_TIME = 3;
class VehicleController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return this.k3f = new Queue_1.Queue, Net_1.Net.Register(29073, this.VehicleUpdateNotify), Net_1.Net
                .Register(29170, this.VehiclePassengerUpdateNotify), Net_1.Net.Register(20089, this
                    .VehicleUpdateEntityNotify), Net_1.Net.Register(21947, this.VehicleShareNotify), Net_1.Net
                .Register(28979, this.MotorOutlookChange), Net_1.Net.Register(23343, this
                .SwitchPositionStateNotify), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole,
                    this.OnChangeRole), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnOtherChangeRole,
                    this.OnOtherChangeRole), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle,
                    this.OnEnterVehicle), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle,
                    this.OnLeaveVehicle), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnChangeRideSharingPassenger, this.OnChangeVehicleRideSharing), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnRemoveRideSharingPassenger, this.OnRemoveVehicleRideSharing),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet, this.WGf), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.WGf), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.PlayerEntityStarted, this.QGf), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.PlayerEntityEnded, this.KGf), !0
        }
        static OnTick(e) {
            this.Kbl && (this.mie += e, this.mie > CHECK_DRIVE_INFO_INTERVAL) && (ModelManager_1.ModelManager
                .VehicleModel?.UpdateKeepDrivingInfo(this.mie, this.Kbl), this.mie = 0)
        }
        static OnClear() {
            return this.k3f?.Clear(), this.k3f = void 0, Net_1.Net.UnRegister(29073), Net_1.Net.UnRegister(29170),
                Net_1.Net.UnRegister(20089), Net_1.Net.UnRegister(21947), Net_1.Net.UnRegister(28979), Net_1.Net
                .UnRegister(23343), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this
                    .OnChangeRole), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOtherChangeRole,
                    this.OnOtherChangeRole), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnEnterVehicle, this.OnEnterVehicle), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnLeaveVehicle, this.OnLeaveVehicle), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnChangeRideSharingPassenger, this.OnChangeVehicleRideSharing), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.OnRemoveRideSharingPassenger, this.OnRemoveVehicleRideSharing),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet, this.WGf),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.WGf),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlayerEntityStarted, this.QGf),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlayerEntityEnded, this.KGf), !0
        }
        static MotorSummonAndRideNotify(e, t) {
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 6, "[VehicleController] MotorSummonAndRide", [
                    "PlayerId", t.W5n
                ], ["EntityId", t.F4n], ["VehicleId", t.Exg]), t.W5n === ModelManager_1.ModelManager.CreatureModel
                .GetPlayerId()) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6,
                "[VehicleController] 收到自己的MotorSummonAndRide，直接跳过");
            else {
                var o, r, a, n = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(t.W5n)
                    ?.GetCurrentGroup()
                    ?.GetCurrentRole()
                    ?.CreatureDataId;
                if (n) {
                    const i = new VehicleInfoDefines_1.ScenePlayerVehicleInfo,
                        l = (i.PlayerId = t.W5n, i.EntityCreatureId = n, i.VehicleCreatureId = MathUtils_1.MathUtils
                            .LongToNumber(t.Exg), i.Seat = 0, i.ExitType = 1, ModelManager_1.ModelManager
                            .CreatureModel.GetEntity(i.EntityCreatureId)
                            ?.Entity),
                        _ = ModelManager_1.ModelManager.CreatureModel.GetEntity(i.VehicleCreatureId)
                        ?.Entity;
                    _ && l ? (n = _.GetComponent(269)) && (o = new UE.Transform, r = new UE.Vector, a = new UE
                            .Rotator, r.Set(t.wn1?.l8n?.X ?? 0, t.wn1?.l8n?.Y ?? 0, t.wn1?.l8n?.Z ?? 0), a.Roll = t
                            .wn1?._8n?.Roll ?? 0, a.Pitch = t.wn1?._8n?.Pitch ?? 0, a.Yaw = t.wn1?._8n?.Yaw ?? 0, o
                            .SetLocation(r), o.SetRotation(a.Quaternion()), o.SetScale3D(Vector_1.Vector.OneVector),
                            r = n.GetMotorcycleSummonTrans(l.Id, o), a = _.GetComponent(251), r) && a
                        .SetActorTransform(r.ToUeTransform(), "SummonAndRideMotorcycle.Simulated", !1, 1) : Log_1
                        .Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6,
                            "[VehicleController] MotorSummonAndRide丢失载具或驾驶员", ["vehicleEntity", !!_], [
                                "driverEntity", !!l
                            ]), _ && CreatureController_1.CreatureController.SetEntityEnable(_, !0,
                            "SummonAndRideMotorcycle.Simulated", !1), TimerSystem_1.TimerSystem.Next(() => {
                            ModelManager_1.ModelManager.VehicleModel.UpdatePlayerVehicleData(i);
                            var e = new VehicleInfoDefines_1.VehiclePassengerInfo;
                            e.PassengerEntity = l, e.VehicleEntity = _, e.Seat = i.Seat, e.ExitType = i
                                .ExitType, this.W5_(e, !0)
                        })
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 6,
                    "[VehicleController] 服务器下发MotorSummonAndRide无法获取对应PlayerId的CreatureId", ["PlayerId", t.W5n],
                    ["VehicleId", MathUtils_1.MathUtils.LongToNumber(t.Exg)])
            }
        }
        static VehicleUpdateEntity(e) {
            ModelManager_1.ModelManager.VehicleModel.UpdateEntityVehicleData(e);
            var t = new VehicleInfoDefines_1.VehiclePassengerInfo;
            t.PassengerEntity = ModelManager_1.ModelManager.CreatureModel.GetEntity(e.EntityCreatureId)
                ?.Entity, t.VehicleEntity = ModelManager_1.ModelManager.CreatureModel.GetEntity(e.VehicleCreatureId)
                ?.Entity, t.Seat = e.Seat, t.ExitType = e.ExitType, this.W5_(t)
        }
        static CheckMotorAllowed(e = !0) {
            var t;
            return !!ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && !(ModelManager_1.ModelManager
                .FunctionModel?.IsLimit(10098) || (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
                    !(t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)
                        ?.CheckGetComponent(216))
                    ?.HasTag(enableMotorcycleTagId)) || e && t?.HasTag(disableMotorcycleTagId))
        }
        static W5_(e, t = !1, o = !1) {
            var r, a = e.PassengerEntity,
                n = e.VehicleEntity;
            a?.IsInit && n?.IsInit && n?.Active && (n = n.GetComponent(250)) && ((r = -1 !== e.Seat) ? n.Enter(a, e
                    .Seat, o) : n.Leave(a, e.ExitType, o), n = !!a.GetComponent(3)
                ?.IsRoleAndCtrlByMe, r) && t && n && this.SendVehiclePerformFinishRequest(e)
        }
        static async UpdatePlayerVehiclePerform() {
            var e, t, o, r, a = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
                n = ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(a);
            n && (o = n.EntityCreatureId, r = n.VehicleCreatureId, e = ModelManager_1.ModelManager.CreatureModel
                .GetEntity(o)
                ?.Entity, t = ModelManager_1.ModelManager.CreatureModel.GetEntity(r)
                ?.Entity, this.Q5_ && (this.Q5_.SetResult(!0), this.Q5_ = void 0), e?.IsInit && t?.IsInit || (
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 48, "角色或船未加载完成，进行等待", [
                        "passengerCreatureId", o
                    ], ["vehicleCreatureId", r]), this.Q5_ = new GameModePromise_1.GameModePromise,
                    WaitEntityTask_1.WaitEntityTask.Create("VehicleController.UpdatePlayerVehiclePerform", [r,
                        o], () => {
                        this.Q5_?.SetResult(!0), this.Q5_ = void 0
                    }, WAIT_ENTITY_CREATE_TIMEOUT)), await this.Q5_?.Promise, o === (o = ModelManager_1
                    .ModelManager.VehicleModel.GetPlayerVehicleData(a))
                ?.EntityCreatureId) && r === o?.VehicleCreatureId && ((a = new VehicleInfoDefines_1
                    .VehiclePassengerInfo)
                .PassengerEntity = e, a.VehicleEntity = t, a.Seat = -1, a.ExitType = 1, (r = a.DeepCopy())
                .Seat = n.Seat, r.ExitType = n.ExitType, this.W5_(a), this.W5_(r))
        }
        static OnCharacterEnable(e) {
            var t = e.GetComponent(0),
                o = t.GetCreatureDataId(),
                r = t.GetPbDataId(),
                a = t.GetPlayerId(),
                n = t.IsRole() ? ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(t.GetPlayerId()) :
                ModelManager_1.ModelManager.VehicleModel.GetEntityVehicleData(t.GetCreatureDataId());
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50, "[OnCharacterActivate] 乘客实体准备完成", ["PbDataId",
                    r], ["CreatureId", o], ["PlayerId", a]), n?.EntityCreatureId !== t.GetCreatureDataId() ? Log_1
                .Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50, "[OnCharacterActivate] 非当前乘客实体乘坐", ["PbDataId",
                    r], ["CreatureId", o], ["PlayerId", a]) : n?.VehicleCreatureId && ((t = new VehicleInfoDefines_1
                        .VehiclePassengerInfo)
                    .PassengerEntity = e, t.VehicleEntity = ModelManager_1.ModelManager.CreatureModel.GetEntity(n
                        .VehicleCreatureId)
                    ?.Entity, t.Seat = n.Seat, t.ExitType = n.ExitType, this.W5_(t, !0))
        }
        static OnVehicleEnable(e) {
            var t = e.GetComponent(0),
                o = t.GetCreatureDataId(),
                t = t.GetPbDataId(),
                t = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50, "[OnCharacterActivate] 载具实体准备完成", [
                    "PbDataId", t
                ], ["CreatureId", o]), ModelManager_1.ModelManager.VehicleModel.GetVehicleEntityData(o)),
                r = new VehicleInfoDefines_1.VehiclePassengerInfo;
            r.VehicleEntity = e;
            for (const a of t) a.VehicleCreatureId && 0 <= a.Seat && (r.PassengerEntity = ModelManager_1
                .ModelManager.CreatureModel.GetEntity(a.EntityCreatureId)
                ?.Entity, r.Seat = a.Seat, r.ExitType = a.ExitType, this.W5_(r, !0));
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVehicleActivate, e)
        }
        static ohg(e, t) {
            Info_1.Info.IsPcOrGamepadPlatform() && t.IsRolePassenger(!0) && "Motorcycle" === t.VehicleType && (e ?
                GameBudgetInterfaceController_1.GameBudgetInterfaceController.MinUpdateFifoBudgetTime ===
                SOURCE_MIN_UPDATE_FIFO_BUDGET_TIME && GameBudgetInterfaceController_1
                .GameBudgetInterfaceController.UpdateMinUpdateFifoBudgetTime(
                    MIN_UPDATE_FIFO_BUDGET_TIME_IN_MOTORCYCLE) : GameBudgetInterfaceController_1
                .GameBudgetInterfaceController.MinUpdateFifoBudgetTime ===
                MIN_UPDATE_FIFO_BUDGET_TIME_IN_MOTORCYCLE && GameBudgetInterfaceController_1
                .GameBudgetInterfaceController.UpdateMinUpdateFifoBudgetTime(SOURCE_MIN_UPDATE_FIFO_BUDGET_TIME)
                )
        }
        static SendVehiclePerformFinishRequest(e) {
            var e = e.VehicleEntity.GetComponent(0),
                t = Protocol_1.Aki.Protocol.KIg.create();
            t.F4n = MathUtils_1.MathUtils.NumberToLong(e.GetCreatureDataId()), Net_1.Net.Call(15601, t, () => {})
        }
        static TryEnterRideSharingMode(e) {
            var t, o;
            this.CanResponseRideSharingModeChange(e) && (ModelManager_1.ModelManager.VehicleModel
                .IsReadyRiderSharing ? (t = e.VehicleEntity?.GetComponent(251), o = e.PassengerEntity
                    ?.GetComponent(2), Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50, "重复进入共乘玩法", [
                        "VehicleId", t?.CreatureData.GetPbDataId()
                    ], ["PassengerId", o?.CreatureData.GetPbDataId()], ["Seat", e.Seat])) : this
                .EnterRideSharingMode(e))
        }
        static EnterRideSharingMode(e) {
            ModelManager_1.ModelManager.VehicleModel.IsReadyRiderSharing = !0, EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnEnterVehicleRideSharing, e), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Vehicle", 50, "进入共乘玩法")
        }
        static TryExitRideSharingMode(e) {
            var t, o;
            this.CanResponseRideSharingModeChange(e) && (ModelManager_1.ModelManager.VehicleModel
                .IsReadyRiderSharing || (t = e.VehicleEntity?.GetComponent(251), o = e.PassengerEntity
                    ?.GetComponent(2), Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50, "离开载具前已退出共乘玩法",
                        ["VehicleId", t?.CreatureData.GetPbDataId()], ["PassengerId", o?.CreatureData
                            .GetPbDataId()
                        ], ["Seat", e.Seat])), this.ExitRideSharingMode(e))
        }
        static ExitRideSharingMode(e) {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLeaveVehicleRideSharing, e);
            var t = ModelManager_1.ModelManager.VehicleModel.RideSharingInfoMap.size;
            for (let e = 0; e < t; e++) this.OnRemoveVehicleRideSharing(-1, -1);
            ModelManager_1.ModelManager.VehicleModel.IsReadyRiderSharing = !1, Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Vehicle", 50, "退出共乘玩法")
        }
        static CanResponseRideSharingModeChange(e) {
            return !!e.IsRolePassenger(!0) && !(!e.VehicleEntity.GetComponent(250) || !this
                .CheckVehicleTypeForRideSharing(e))
        }
        static CheckVehicleTypeForRideSharing(e) {
            switch (e.VehicleType) {
                case "Gongduola":
                case "AutoMoveGongduola":
                case "Motorcycle":
                    return e.IsDriver;
                case "CoBathingEmptyVehicle":
                case "CyberpunkShareEmptyVehicle":
                    return !0
            }
            return !1
        }
        static SetRideSharingEnable(e) {
            if (ModelManager_1.ModelManager.VehicleModel.IsForbidRiderSharing === e && (ModelManager_1.ModelManager
                    .VehicleModel.IsForbidRiderSharing = !e, (((Global_1.Global.BaseCharacter
                                ?.CharacterActorComponent?.Entity)
                            ?.GetComponent(246)
                            ?.VehicleEntity)
                        ?.GetComponent(254))
                    ?.RefreshRideSharingSkillState(), !e)) {
                var t = ModelManager_1.ModelManager.VehicleModel.RideSharingInfoMap.size;
                for (let e = 0; e < t; e++) this.OnRemoveVehicleRideSharing(-1, -1)
            }
        }
        static ChangeRoleEntityOnVehicle(e) {
            var t, o, r, a = e.Entity.GetComponent(0),
                n = ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(a.GetPlayerId());
            n?.VehicleCreatureId && (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(n.VehicleCreatureId)
                ?.Entity, r = this.K6_(n.EntityCreatureId)
                ?.Entity, e = e.Entity, (o = n.DeepCopy())
                .VehicleCreatureId = 0, (n = n.DeepCopy())
                .EntityCreatureId = a.GetCreatureDataId(), (a = new VehicleInfoDefines_1.VehiclePassengerInfo)
                .VehicleEntity = t, a.PassengerEntity = r, a.Seat = -1, a.ExitType = 1, (r =
                    new VehicleInfoDefines_1.VehiclePassengerInfo)
                .VehicleEntity = t, r.PassengerEntity = e, r.Seat = n.Seat, ModelManager_1.ModelManager
                .VehicleModel.UpdatePlayerVehicleData(o), this.W5_(a, !1, !0), ModelManager_1.ModelManager
                .VehicleModel.UpdatePlayerVehicleData(n), this.W5_(r, !1, !0))
        }
        static $bl(e) {
            if (e.IsDriver && e.IsRolePassenger(!0) && e.VehicleEntity) switch (this.Kbl = e.VehicleEntity
                .GetComponent(253), e.VehicleType) {
                case "Gongduola":
                    ModelManager_1.ModelManager.GameAudioModel.AddAllGondolaMusic(e.VehicleEntity);
                    break;
                case "FishingBoat":
                    ModelManager_1.ModelManager.GameAudioModel.RegisterFishingAudioEvent()
            }
        }
        static zbl(e) {
            if (e.IsDriver && e.IsRolePassenger(!0)) switch (this.Kbl = void 0, this.mie = 0, e.VehicleType) {
                case "Gongduola":
                    ModelManager_1.ModelManager.GameAudioModel.StopAllGondolaMusic();
                    break;
                case "FishingBoat":
                    ModelManager_1.ModelManager.GameAudioModel.RemoveFishingAudioEvent()
            }
        }
        static ToServerExitVehicleType(e) {
            switch (e) {
                case 1:
                    return Protocol_1.Aki.Protocol.jw_.Proto_ExitVehicleTypeNormal;
                case 3:
                    return Protocol_1.Aki.Protocol.jw_.Proto_ExitVehicleTypeDelayShow;
                case 2:
                    return Protocol_1.Aki.Protocol.jw_.Proto_ExitVehicleTypeSeatStandUp;
                default:
                    return Protocol_1.Aki.Protocol.jw_.Proto_ExitVehicleTypeLaunch
            }
        }
        static CJl(e) {
            switch (e) {
                case Protocol_1.Aki.Protocol.jw_.Proto_ExitVehicleTypeNormal:
                    return 1;
                case Protocol_1.Aki.Protocol.jw_.Proto_ExitVehicleTypeDelayShow:
                    return 3;
                case Protocol_1.Aki.Protocol.jw_.Proto_ExitVehicleTypeSeatStandUp:
                    return 2;
                default:
                    return 0
            }
        }
        static K6_(e) {
            return ModelManager_1.ModelManager.CreatureModel.GetEntity(e) ?? ModelManager_1.ModelManager
                .CreatureModel.GetEntityWithDelayRemoveContainer(e) ?? ModelManager_1.ModelManager.CreatureModel
                .GetEntityWithPendingRemoveContainer(e)
        }
        static async q3f(e) {
            var t;
            e && !VehicleController.CheckMotorAllowed(!1) || (this.O3f ? this.k3f.Push(e) : (this.O3f = !0, (t =
                    new Protocol_1.Aki.Protocol.rGf)
                .oGf = e, e = await Net_1.Net.CallAsync(24832, t), this.O3f = !1, this.k3f.Empty || (t =
                    this.k3f.Pop(), this.q3f(t)), e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && !
                ModelManager_1.ModelManager.FunctionModel.GetFunctionInstance(10098)
                ?.GetIsOpen() && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 72,
                    "MotorCreateRequest failed, motorcycle function is not set or open", ["errorCode", e
                        .Q4n])))
        }
        static SDg(e, t = "") {
            var o = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.CheckGetComponent(246);
            o && o.VehicleEntity?.Valid && o.VehicleType === e && (o = o.VehicleEntity.CheckGetComponent(250)) && o
                .VehicleType === e && o.TryLeaveAllAtOnce(0, t)
        }
    }(_a = VehicleController)
    .mie = 0, VehicleController.Kbl = void 0, VehicleController.Q5_ = void 0, VehicleController.k3f = void 0,
    VehicleController.O3f = !1, VehicleController.VehicleUpdateNotify = e => {
        var t, o = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(e.W5n)
            ?.GetCurrentGroup()
            ?.GetCurrentRole()
            ?.CreatureDataId;
        o ? ((t = new VehicleInfoDefines_1.ScenePlayerVehicleInfo)
                .PlayerId = e.W5n, t.EntityCreatureId = o, t.VehicleCreatureId = MathUtils_1.MathUtils.LongToNumber(e
                    .F4n), t.Seat = e.fhl, t.ExitType = _a.CJl(e.bI_), ModelManager_1.ModelManager.VehicleModel
                .UpdatePlayerVehicleData(t), (o = new VehicleInfoDefines_1.VehiclePassengerInfo)
                .PassengerEntity = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.EntityCreatureId)
                ?.Entity, o.VehicleEntity = ModelManager_1.ModelManager.CreatureModel.GetEntity(t.VehicleCreatureId)
                ?.Entity, o.Seat = t.Seat, o.ExitType = t.ExitType, _a.W5_(o, !0)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("Vehicle", 50, "[VehicleController] 服务器下发载具数据更新时无法获取对应PlayerId的CreatureId", ["PlayerId", e.W5n], [
                "VehicleId", MathUtils_1.MathUtils.LongToNumber(e.F4n)
            ], ["Seat", e.fhl])
    }, VehicleController.VehicleUpdateEntityNotify = e => {
        var t = new VehicleInfoDefines_1.EntityVehicleInfo;
        t.EntityCreatureId = MathUtils_1.MathUtils.LongToNumber(e.F4n), t.VehicleCreatureId = MathUtils_1.MathUtils
            .LongToNumber(e.TI_), t.Seat = e.phl ? e.fhl : -1, t.ExitType = _a.CJl(e.bI_), _a.VehicleUpdateEntity(t)
    }, VehicleController.OnEnterVehicle = e => {
        _a.TryEnterRideSharingMode(e), _a.$bl(e), _a.ohg(!0, e)
    }, VehicleController.OnLeaveVehicle = e => {
        _a.TryExitRideSharingMode(e), _a.zbl(e), _a.ohg(!1, e)
    }, VehicleController.OnChangeVehicleRideSharing = (t, o) => {
        var e = ((Global_1.Global.BaseCharacter?.CharacterActorComponent)
                ?.Entity.GetComponent(247))
            ?.VehicleEntity;
        if (e && ModelManager_1.ModelManager.VehicleModel.IsReadyRiderSharing && !ModelManager_1.ModelManager
            .VehicleModel.IsForbidRiderSharing) {
            e = e.GetComponent(250), e = -1 !== o ? o : e.TryFindUsableSeat(!1);
            if (-1 !== e) {
                const a = ModelManager_1.ModelManager.VehicleModel.RideSharingInfoMap.get(o)
                    ?.RoleId ?? 0;
                var r = Protocol_1.Aki.Protocol.vp_.create();
                r.Q6n = t, r.fhl = e, Net_1.Net.Call(27060, r, e => {
                    e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error(
                        "Vehicle", 50, "共乘ChangeRole请求失败", ["ErrorCode", e.Q4n], ["RoleId", t], ["Seat",
                            o
                        ]) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnChangeRideSharingPassengerResponse, t, a, o))
                }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 50, "发送共乘玩法Change通知", ["RoleId", t], [
                    "Seat", o
                ])
            }
        }
    }, VehicleController.OnRemoveVehicleRideSharing = (t, o) => {
        var e = ModelManager_1.ModelManager.VehicleModel;
        if (e.IsReadyRiderSharing && e.RideSharingInfoMap.size) {
            e = e.RideSharingInfoMap.values()
                .next()
                .value;
            const r = Protocol_1.Aki.Protocol.Sp_.create();
            r.Q6n = -1 === t ? e.RoleId : t, Net_1.Net.Call(18575, r, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error(
                        "Vehicle", 50, "共乘RemoveRole请求失败", ["ErrorCode", e.Q4n], ["RoleId", r.Q6n]) :
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnRemoveRideSharingPassengerResponse, t, o))
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 50, "发送共乘玩法Remove通知", ["RoleId", r.Q6n])
        }
    }, VehicleController.VehiclePassengerUpdateNotify = e => {
        var t;
        e.Q6n ? (t = new VehicleInfoDefines_1.VehicleRideSharingInfo(e), ModelManager_1.ModelManager.VehicleModel
            .RideSharingInfoMap.set(e.fhl, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnChangeRideSharingPassengerNotify, t.RoleId, t.Seat)) : (t = ModelManager_1.ModelManager
            .VehicleModel.RideSharingInfoMap.get(e.fhl), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnRemoveRideSharingPassengerNotify, t.RoleId, t.Seat), (t = ModelManager_1.ModelManager
                .VehicleModel.GetEntityVehicleData(t.RoleCreatureId)) && ((t = t.DeepCopy())
                .Seat = -1, ModelManager_1.ModelManager.VehicleModel.UpdateEntityVehicleData(t)), ModelManager_1
            .ModelManager.VehicleModel.RideSharingInfoMap.delete(e.fhl)), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "Vehicle", 50, "收到共乘玩法UpdateNotify", ["RoleId", e.Q6n], ["SeatId", e.fhl])
    }, VehicleController.VehicleShareNotify = e => {
        ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(e.W5n) ? EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.OnSpecialVehicleShareNotify, e) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "Vehicle", 50, "[VehicleShareNotify] 无法找到对应的玩家载具信息", ["PlayerId", e.W5n])
    }, VehicleController.MotorOutlookChange = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 6, "EquipMotor OnNotify", ["Id", e.F4n]);
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(e.F4n))
            ?.Entity?.GetComponent(274);
        t && t.EquipMotor(e.Npf)
    }, VehicleController.SwitchPositionStateNotify = e => {
        var t = MathUtils_1.MathUtils.LongToNumber(e.F4n),
            o = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(t))
            ?.Entity;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "Notify MotorSubState", ["EntityId", t], ["NewState", e
            .LWn], ["entity", !!o]), o && (t = o.GetComponent(267)) && !t.IsMoveAutonomousProxy && (t = o
            .GetComponent(269)) && t.SetMotorSubState(e.LWn)
    }, VehicleController.OnChangeRole = (e, t) => {
        var o = e.Entity.GetComponent(0),
            r = ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(o.GetPlayerId());
        r?.VehicleCreatureId && (r.EntityCreatureId === o.GetCreatureDataId() ? void 0 === t && (e.Entity.GetComponent(
                3)
            ?.Actor.KuroSetMovementMode({
                Mode: 6,
                CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RIDE,
                Context: "[VehicleController.OnChangeRole]"
            }), e.Entity.GetComponent(246)
            ?.AttachAndSetPassengerTransform(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Vehicle", 50,
            "[VehicleController] 乘坐载具后角色上场，强制维持Ride移动状态并ReAttach载具", ["CreatureId", r.EntityCreatureId], [
                "PbDataId", o.GetPbDataId()
            ]) : _a.ChangeRoleEntityOnVehicle(e))
    }, VehicleController.OnOtherChangeRole = (e, t) => {
        var o = e.Entity.GetComponent(0),
            r = ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(o.GetPlayerId());
        r?.VehicleCreatureId && r.EntityCreatureId !== o.GetCreatureDataId() && _a.ChangeRoleEntityOnVehicle(e)
    }, VehicleController.WGf = (e, t) => {
        10098 === e && (t || VehicleController.SDg("Motorcycle", "UpdateVehicleFunctionOpen"), _a.q3f(t))
    }, VehicleController.YGf = (e, t) => {
        e === enableMotorcycleTagId && _a.q3f(t)
    }, VehicleController.QGf = (e, t) => {
        ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === e && t.CheckGetComponent(216)
            ?.AddTagAddOrRemoveListener(enableMotorcycleTagId, _a.YGf)
    }, VehicleController.KGf = (e, t) => {
        ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === e && t.CheckGetComponent(216)
            ?.RemoveTagAddOrRemoveListener(enableMotorcycleTagId, _a.YGf)
    }, __decorate([CombatMessage_1.CombatNet.Listen("wxg", !0)], VehicleController, "MotorSummonAndRideNotify", null),
    exports.VehicleController = VehicleController;
//# sourceMappingURL=VehicleController.js.map
