"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s) {
    var o, r = arguments.length,
        h = r < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(e, t, i, s);
    else
        for (var n = e.length - 1; 0 <= n; n--)(o = e[n]) && (h = (r < 3 ? o(h) : 3 < r ? o(t, i, h) : o(t, i)) ||
            h);
    return 3 < r && h && Object.defineProperty(t, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterDriveVehicleComponent = exports.DEFAULT_SITTING_HEIGHT = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    Platform_1 = require("../../../../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    GameSettingsDeviceRender_1 = require("../../../../GameSettings/GameSettingsDeviceRender"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    HoldingHandsUtils_1 = require("../../../../Module/HoldHands/HoldingHandsUtils"),
    GameModePromise_1 = require("../../../../World/Define/GameModePromise"),
    VehicleInfoDefines_1 = require("../../../Vehicle/Common/VehicleInfoDefines"),
    CharacterNameDefines_1 = require("../CharacterNameDefines"),
    CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes"),
    CustomMovementDefine_1 = require("./Move/CustomMovementDefine"),
    VEHICLE_DISABLE_TIME_LENGTH_THRESHOLD = (exports.DEFAULT_SITTING_HEIGHT = 45, 1e3),
    gongduolaTypes = new Set(["AutoMoveGongduola", "FishingBoat", "Gongduola"]);
class MotorHandIkConfigs {
    constructor(e, t) {
        this.HandTrans = e, this.MotorBone = FNameUtil_1.FNameUtil.EMPTY, this.HandName = FNameUtil_1.FNameUtil
            .EMPTY, t ? (this.MotorBone = FNameUtil_1.FNameUtil.GetDynamicFName("Bone_Other002_R"), this.HandName =
                FNameUtil_1.FNameUtil.GetDynamicFName("Bip001RHand")) : (this.MotorBone = FNameUtil_1.FNameUtil
                .GetDynamicFName("Bone_Other002_L"), this.HandName = FNameUtil_1.FNameUtil.GetDynamicFName(
                    "Bip001LHand"))
    }
}
const motorHandIkConfigsForRoleTypes = new Map([
    ["MaleM", [new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator.Create(-9.420941, -
            122.644333, -84.960785)
        .Quaternion(), Vector_1.Vector.Create(8.421957, 3.511599, 4.183678), Vector_1.Vector
        .OneVectorProxy), !0), new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator
        .Create(-26.566101, 116.186264, -95.456398)
        .Quaternion(), Vector_1.Vector.Create(8.110287, -3.468761, 5.362827), Vector_1.Vector
        .OneVectorProxy), !1)]],
    ["MaleS", [new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator.Create(4.18961, -
            119.036339, -92.826721)
        .Quaternion(), Vector_1.Vector.Create(9.205099, 4.245266, 2.893757), Vector_1.Vector
        .OneVectorProxy), !0), new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator
        .Create(-18.845734, 104.746269, -83.328384)
        .Quaternion(), Vector_1.Vector.Create(6.092396, -3.887035, 4.884502), Vector_1.Vector
        .OneVectorProxy), !1)]],
    ["MaleXL", [new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator.Create(-20.770571, -
            101.058029, -84.462967)
        .Quaternion(), Vector_1.Vector.Create(7.1915, 4.35553, 5.005596), Vector_1.Vector
        .OneVectorProxy), !0), new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator
        .Create(-28.636816, 116.154587, -94.795395)
        .Quaternion(), Vector_1.Vector.Create(7.63273, -3.248871, 5.240402), Vector_1.Vector
        .OneVectorProxy), !1)]],
    ["FemaleM", [new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator.Create(17.884138, -
            95.802849, -93.979454)
        .Quaternion(), Vector_1.Vector.Create(6.697874, 5.237093, 1.268063), Vector_1.Vector
        .OneVectorProxy), !0), new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator
        .Create(-6.658949, 97.668579, -86.539093)
        .Quaternion(), Vector_1.Vector.Create(6.070141, -3.900547, 3.864731), Vector_1.Vector
        .OneVectorProxy), !1)]],
    ["FemaleMS", [new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator.Create(5.606335, -
            96.78434, -98.140648)
        .Quaternion(), Vector_1.Vector.Create(5.637402, 4.574818, .937985), Vector_1.Vector
        .OneVectorProxy), !0), new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator
        .Create(-6.231653, 96.001564, -93.148895)
        .Quaternion(), Vector_1.Vector.Create(5.752922, -3.51818, 2.545318), Vector_1.Vector
        .OneVectorProxy), !1)]],
    ["FemaleS", [new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator.Create(4.072568, -
            105.944626, -93.2379)
        .Quaternion(), Vector_1.Vector.Create(7.251067, 3.239118, 2.388649), Vector_1.Vector
        .OneVectorProxy), !0), new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator
        .Create(.390086, 105.084808, -96.067238)
        .Quaternion(), Vector_1.Vector.Create(4.466759, -3.419833, 3.027257), Vector_1.Vector
        .OneVectorProxy), !1)]],
    ["FemaleXL", [new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator.Create(-17.666298, -
            95.35923, -92.673592)
        .Quaternion(), Vector_1.Vector.Create(6.598392, 3.557126, 4.348299), Vector_1.Vector
        .OneVectorProxy), !0), new MotorHandIkConfigs(Transform_1.Transform.Create(Rotator_1.Rotator
        .Create(-6.962592, 89.318382, -87.712952)
        .Quaternion(), Vector_1.Vector.Create(5.430406, -4.386706, 3.197402), Vector_1.Vector
        .OneVectorProxy), !1)]]
]);
let CharacterDriveVehicleComponent = class CharacterDriveVehicleComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.MoveComp = void 0, this.UnifiedStateComp = void 0,
            this.TagComp = void 0, this.BuffComp = void 0, this.UeMovementComp = void 0, this.sxr = void 0, this
            .coC = void 0, this.VFf = void 0, this.AttachOffset = Vector_1.Vector.Create(), this
            .SeatReletiveTrans = Transform_1.Transform.Create(), this.HasWaterEffect = !0, this
            .PreEnterEffectTime = 0, this.WaitPreEnterEffectHandle = void 0, this.IsLeavingVehicle = !1, this
            .WasLeavePerformFinish = !1, this.LeavePerformEndPromise = void 0, this
            .UeMovementCompDisableHandle = 0, this.EntityHandle = void 0, this.TmpVector1 = Vector_1.Vector
            .Create(), this.TmpVector2 = Vector_1.Vector.Create(), this.TmpQuat = Quat_1.Quat.Create(), this
            .TmpTrans = Transform_1.Transform.Create(), this.TmpTrans2 = Transform_1.Transform.Create(), this
            .TmpTrans3 = Transform_1.Transform.Create(), this.CacheHandIk = [new HoldingHandsUtils_1.IkTarget,
                new HoldingHandsUtils_1.IkTarget
            ], this.IsAttachToMoveSceneItem = !1, this.v6f = 0, this.OnEnterVehicleWrapper = e => {
                this.OnEnterVehicle(e)
            }, this.OnLeaveVehicleWrapper = e => {
                this.OnLeaveVehicle(e)
            }, this.OnRoleGameplayAnimInstChanged = e => {
                this.VehicleInfo && (e = e) && e.SetVehicle && e.SetVehicle(this.VehicleInfo.VehicleEntity
                    ?.Id ?? 0)
            }, this.Ejr = (e, t, i, s, o) => {
                this.Entity.HasDisableKey(1) || Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 6,
                    "Error Change MovementMode when Riding", ["Actor", this.ActorComp?.Actor.GetName()], [
                        "From Mode", t
                    ], ["Custom", s], ["To Mode", i], ["Custom", o])
            }, this.OnTeleportChangleLocation = () => {
                this.NeedLeaveVehicleWhenTeleport() && (this.VehicleInfo.VehicleEntity?.GetComponent(250))
                    ?.Leave(this.Entity, 1)
            }, this.OnMoveRide = e => {
                var t;
                this.MoveComp && this.ActorComp?.Actor.GetAttachRootParentActor()
                    ?.IsValid() && (t = this.ActorComp?.Actor.CharacterMovement?.RootMotionParams)
                    ?.bHasRootMotion && "Motorcycle" !== this.VehicleInfo?.VehicleType && (this.TmpVector1
                        .FromUeVector(this.MoveComp.CharacterMovement.Velocity), this.TmpVector1.MultiplyEqual(
                            e), this.TmpVector1.ContainsNaN() ? (this.TmpVector2.FromUeVector(t
                            .RootMotionTransform.GetLocation()), Log_1.Log.CheckError() && Log_1.Log.Error(
                            "Vehicle", 50, "[OnMoveRide] RootMotion计算存在NAN", ["WorldOffset", this
                                .TmpVector1], ["RootMotionOffset", this.TmpVector2])) : (this.ActorComp
                            .SetForbidSettingLocAndRot(!1, 0), this.ActorComp.AddActorWorldOffset(this
                                .TmpVector1.ToUeVector(), "OnMoveRide", this.ShouldMoveSweep()), this.ActorComp
                            .SetForbidSettingLocAndRot(!0, 0), this.ActorComp.ResetAllCachedTime()))
            }, this.QQf = (e, t) => {
                this.EnableUeMovementComp(t, "OnEnableUeMovementTagChanged")
            }
    }
    get VehicleInfo() {
        return this.coC
    }
    set VehicleInfo(e) {
        this.coC !== e && ((this.coC = e) ? void 0 !== this.sxr && (this.Enable(this.sxr, "VehicleInfo"), this
            .sxr = void 0) : void 0 === this.sxr && (this.sxr = this.Disable("VehicleInfo")))
    }
    get IsDriver() {
        return !!this.VehicleInfo?.IsDriver
    }
    get IsOnVehicle() {
        return !!this.VehicleInfo
    }
    get IsOnVehicleWithOther() {
        return 1 < ((this.VehicleInfo?.VehicleEntity?.GetComponent(250))
            ?.PassengerInfoMap.size ?? 0)
    }
    get VehicleType() {
        return this.VehicleInfo?.VehicleType
    }
    get VehicleTypeInt() {
        return VehicleInfoDefines_1.VehicleInfoDefines.ConvertToVehicleTypeInt(this.VehicleInfo?.VehicleType)
    }
    get VehicleEntity() {
        return this.VehicleInfo?.VehicleEntity
    }
    get Seat() {
        return this.VehicleInfo?.Seat ?? -1
    }
    get CanLeave() {
        return !!this.VehicleEntity?.GetComponent(254)
            ?.CheckIfCanLeave()
    }
    get CanSprint() {
        return !!this.VehicleEntity?.GetComponent(254)
            ?.CheckIfCanSprint()
    }
    get CanRiderSharing() {
        return !!this.VehicleEntity?.GetComponent(254)
            ?.CheckIfCanRiderSharing()
    }
    IsVehicleType(e) {
        return this.VehicleInfo?.VehicleType === e
    }
    IsEnableLongPressLeave() {
        return !(!this.IsVehicleType("Gongduola") && !this.IsVehicleType("AutoMoveGongduola"))
    }
    OnStart() {
        return this.sxr = this.Disable("VehicleInfo"), this.ActorComp = this.Entity.GetComponent(3), this
            .MoveComp = this.Entity.GetComponent(50), this.UnifiedStateComp = this.Entity.GetComponent(114),
            this.TagComp = this.Entity.GetComponent(221), this.BuffComp = this.Entity.GetComponent(226), this
            .UeMovementComp = this.Entity.GetComponent(127), this.EntityHandle = ModelManager_1.ModelManager
            .CreatureModel.GetEntityById(this.Entity.Id), EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                EventDefine_1.EEventName.CustomMoveRide, this.OnMoveRide), EventSystem_1.EventSystem
            .AddWithTarget(this.Entity, EventDefine_1.EEventName.TeleportChangeLocation, this
                .OnTeleportChangleLocation), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
                .EEventName.OnEnterVehicle, this.OnEnterVehicleWrapper), EventSystem_1.EventSystem
            .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnLeaveVehicle, this.OnLeaveVehicleWrapper),
            EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .OnRoleGameplayAnimInstChanged, this.OnRoleGameplayAnimInstChanged), this.CacheHandIk = [
                new HoldingHandsUtils_1.IkTarget, new HoldingHandsUtils_1.IkTarget
            ], !0
    }
    OnPostActivate() {
        ControllerHolder_1.ControllerHolder.VehicleController.OnCharacterEnable(this.Entity)
    }
    OnEnd() {
        return this.VFf = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1
                .EEventName.CustomMoveRide, this.OnMoveRide), EventSystem_1.EventSystem.RemoveWithTarget(this
                .Entity, EventDefine_1.EEventName.TeleportChangeLocation, this.OnTeleportChangleLocation),
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnEnterVehicle,
                this.OnEnterVehicleWrapper), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                EventDefine_1.EEventName.OnLeaveVehicle, this.OnLeaveVehicleWrapper), EventSystem_1.EventSystem
            .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGameplayAnimInstChanged, this
                .OnRoleGameplayAnimInstChanged), this.VehicleInfo && (this.VehicleInfo.VehicleEntity
                ?.GetComponent(250))
            ?.Leave(this.Entity, 1), !0
    }
    OnTick(e) {
        this.VehicleInfo && (this.VehicleEntity?.Active ? this.v6f = 0 : (this.v6f += e, this.v6f >
            VEHICLE_DISABLE_TIME_LENGTH_THRESHOLD && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle",
                6, "座驾长时间处于非激活状态，脱离乘坐", ["Actor", this.ActorComp?.Actor.GetName()], ["Vehicle", this
                    .VehicleEntity?.GetComponent(251)
                    ?.Actor.GetName()
                ]), (e = this.VehicleEntity?.GetComponent(250)) ? e.TryLeaveAtOnce(this.Entity, 0,
                "EnterDisableVehicle") : this.OnLeaveVehicle(this.VehicleInfo))))
    }
    OnEnterVehicle(e) {
        this.VehicleInfo = e, this.MoveComp.IsSpecialMove = !0, this.MoveComp.NeedRootMotionWhenAttached = !0,
            gongduolaTypes.has(this.VehicleType) && this.SetWaterEffect(!1), this.EnterVehiclePerform(e), this
            .ListenAutoLeave(), this.RegisterExtraFollow(e), this.TryDisableUeMovementComp(), "Motorcycle" === e
            .VehicleType && GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsSupportedAFME && UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.FEstimation.Rotation 1"), "Motorcycle" === e.VehicleType && Platform_1.Platform
            .IsPcOrGamepadPlatform() && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
                .World, "r.Kuro.KuroDisableToonVelocity 1"), "Gongduola" !== this.VehicleType &&
            "AutoMoveGongduola" !== this.VehicleType || e.IsRolePassenger(!0) && this
            .ReplaceExploreSkillForGongduola(), "Motorcycle" === e.VehicleType && this.IsDriver ? (e = this
                .ActorComp.CreatureData.GetRoleConfig()
                ?.RoleBody, this.VFf = e ? motorHandIkConfigsForRoleTypes.get(e) : void 0) : this.VFf = void 0
    }
    async OnLeaveVehicle(e) {
        this.VFf = void 0, this.UnregisterExtraFollow(e), "Gongduola" !== this.VehicleType &&
            "AutoMoveGongduola" !== this.VehicleType || e.IsRolePassenger(!0) && this
            .ResetExploreSkillForGongduola(), this.LeavePerformEndPromise = new GameModePromise_1
            .GameModePromise, this.LeaveVehiclePerform(e), this.RemoveListenAutoLeave(), this
            .WasLeavePerformFinish || (e = this.ActorComp?.CreatureData.GetPbDataId(), Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Vehicle", 50, "等待离开载具表现(开始)", ["PbDataId", e]), await this
                .LeavePerformEndPromise.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50,
                    "等待离开载具表现(完成)", ["PbDataId", e])), gongduolaTypes.has(this.VehicleType) && this
            .SetWaterEffect(!0), this.WasLeavePerformFinish = !1, this.LeavePerformEndPromise = void 0, this
            .VehicleInfo = void 0, this.MoveComp.IsSpecialMove = !1, this.IsAttachToMoveSceneItem || (this
                .MoveComp.NeedRootMotionWhenAttached = !1), this.TryEnableUeMovementComp(),
            GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsSupportedAFME && UE.KismetSystemLibrary
            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.FEstimation.Rotation 0"), Platform_1
            .Platform.IsPcOrGamepadPlatform() && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                .GlobalData.World, "r.Kuro.KuroDisableToonVelocity 0")
    }
    EnterVehiclePerform(e) {
        this.PreEnterVehiclePerform(e), 0 < this.PreEnterEffectTime ? this.WaitPreEnterEffectHandle =
            TimerSystem_1.TimerSystem.Delay(() => {
                this.WaitPreEnterEffectHandle = void 0, this.ChangeCurrentState(), this
                    .AttachAndSetPassengerTransform(), this.PostEnterVehiclePerform(e), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnAfterAttachVehicle, e)
            }, this.PreEnterEffectTime * MathUtils_1.MathUtils.SecondToMillisecond) : (this
            .ChangeCurrentState(), this.AttachAndSetPassengerTransform(), this.PostEnterVehiclePerform(e),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAfterAttachVehicle, e))
    }
    LeaveVehiclePerform(e) {
        this.WaitPreEnterEffectHandle && (TimerSystem_1.TimerSystem.Remove(this.WaitPreEnterEffectHandle), this
                .WaitPreEnterEffectHandle = void 0, this.AttachAndSetPassengerTransform()), this.TagComp
            ?.HasTag(-648310348) || this.ActorComp.Actor.K2_DetachFromActor(1, 1, 1), this
            .IsAttachToMoveSceneItem && (e = e.VehicleEntity?.GetComponent(218)
                ?.Owner) && this.ActorComp.Actor.K2_AttachToActor(e, void 0, 1, 1, 1, !0), this
            .SeatReletiveTrans.Reset(), this.RestoreState(), this.ActorComp.SetForbidSettingLocAndRot(!1, 0),
            this.WasLeavePerformFinish = !0, this.LeavePerformEndPromise.SetResult(!0)
    }
    ChangeCurrentState() {
        this.ActorComp.ClearInput(), this.MoveComp.StopMoveNew(
                "CharacterDriveVehicleComponent.ChangeCurrentState"), EventSystem_1.EventSystem.EmitWithTarget(
                this.Entity, EventDefine_1.EEventName.OnBeforeAttachVehicle), this.ShouldDisableMoveSync() &&
            this.Entity.GetComponent(74)
            ?.SetEnableMovementSync(!1, "CharDriveVehicleComp.ChangeCurrentState"), this.Entity.GetComponent(
                191)
            ?.ConsumeRootMotion(), this.ActorComp.Actor.KuroSetMovementMode({
                Mode: 6,
                CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RIDE,
                Context: "[CharacterDriveVehicleComponent.ClearCurrentState]"
            }), this.UnifiedStateComp?.SetMoveState(this.GetMoveStateFromVehicleType(this.VehicleType)),
            EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .CharMovementModeChanged, this.Ejr), this.IgnoreVehicleCollision(!0)
    }
    IgnoreVehicleCollision(e) {
        if (this.VehicleInfo) {
            var t = this.VehicleInfo.VehicleEntity;
            switch (this.VehicleInfo.VehicleType) {
                case "SceneItemAutoMoveVehicle":
                case "CyberpunkShareEmptyVehicle":
                case "CoBathingEmptyVehicle":
                    t.GetComponent(218)
                        .Owner?.IgnoreActorWhenMoving(this.ActorComp.Actor, e, !0);
                    break;
                case "Thunderbird":
                case "NpcVehicle":
                    t.GetComponent(3)
                        .Actor.IgnoreActorWhenMoving(this.ActorComp.Actor, e, !0);
                    break;
                default:
                    var i = t.GetComponent(251);
                    i.Actor.IgnoreActorWhenMoving(this.ActorComp.Actor, e, !0), i.Actor.PlatformActor
                        ?.IgnoreActorWhenMoving(this.ActorComp.Actor, e, !0)
            }
        }
    }
    RestoreState() {
        this.ShouldDisableMoveSync() && this.Entity.GetComponent(74)
            ?.SetEnableMovementSync(!0, "CharDriveVehicleComp.RestoreState"), EventSystem_1.EventSystem
            .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged, this.Ejr), this
            .ActorComp.Actor.KuroSetMovementMode({
                Mode: 3,
                Context: "[CharacterDriveVehicleComponent.RestoreState]"
            }), this.IgnoreVehicleCollision(!1), this.IsLeavingVehicle = !1
    }
    ListenAutoLeave() {}
    RemoveListenAutoLeave() {}
    RegisterExtraFollow(e) {
        var t;
        "Motorcycle" === this.VehicleType ? (t = this.ActorComp?.Actor.Mesh?.GetLinkedAnimGraphInstanceByTag(
                new UE.FName("ABP_Gameplay"))) && t.SetVehicle && t.SetVehicle(e.VehicleEntity?.Id ?? 0) :
            "Thunderbird" === this.VehicleType && (this.TagComp?.AddTag(1102614065), t = this.Entity
                .GetComponent(113)) && (t.SyncLinkGameplayAnimBlueprint(3), (t = this.ActorComp?.Actor?.Mesh
                    ?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY))
                ?.IsA(UE.KuroAnimInstance.StaticClass())) && (e = (e.VehicleEntity?.GetComponent(191))
                ?.MainAnimInstance, t?.IsValid()) && e?.IsValid() && t.RegisterExtraFollowOwnerAnimInstance(e)
    }
    UnregisterExtraFollow(e) {
        var t;
        "Motorcycle" === this.VehicleType ? (t = this.ActorComp?.Actor.Mesh?.GetLinkedAnimGraphInstanceByTag(
                new UE.FName("ABP_Gameplay"))) && t.SetVehicle && t.SetVehicle(0) : "Thunderbird" === this
            .VehicleType && (this.TagComp?.RemoveTag(1102614065), (t = this.ActorComp?.Actor?.Mesh
                    ?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY))
                ?.IsA(UE.KuroAnimInstance.StaticClass())) && (t?.IsValid() && t
                .RegisterExtraFollowOwnerAnimInstance(void 0), t = this.Entity.GetComponent(113)) && t
            .SyncLinkGameplayAnimBlueprint(0)
    }
    SetWaterEffect(e) {
        this.HasWaterEffect !== e && (this.HasWaterEffect = e, this.ActorComp.Actor.CharRenderingComponent
            ?.SetNoWater(!e))
    }
    PreEnterVehiclePerform(e) {
        this.PreEnterEffect(e)
    }
    PostEnterVehiclePerform(e) {
        this.PostEnterEffect(e)
    }
    PreEnterEffect(e) {
        this.PreEnterEffectTime = 0;
        var e = e.VehicleEntity?.GetComponent(254)
            ?.Config;
        e && ("" !== e.PreEnterEffect && "None" !== e.PreEnterEffect && EffectSystem_1.EffectSystem.SpawnEffect(
                GlobalData_1.GlobalData.World, this.ActorComp?.ActorTransform, e.PreEnterEffect,
                "CharacterDriveVehicle.PlayPreOnBoardEffect", new EffectContext_1.EffectContext(this.Entity
                    .Id)), 0 < e.PreEnterMatEffect.length) && (e = ResourceSystem_1.ResourceSystem.Load(e
                .PreEnterMatEffect, UE.PD_CharacterControllerData_C))
            ?.IsValid() && (this.PreEnterEffectTime = e.LoopTime.Start + e.LoopTime.Loop, this.ActorComp.Actor
                .CharRenderingComponent.AddMaterialControllerData(e))
    }
    PostEnterEffect(e) {
        var e = e.VehicleEntity?.GetComponent(254)
            ?.Config;
        e && ("" !== e.PostEnterEffect && "None" !== e.PostEnterEffect && EffectSystem_1.EffectSystem
                .SpawnEffect(GlobalData_1.GlobalData.World, this.ActorComp?.ActorTransform, e.PostEnterEffect,
                    "CharacterDriveVehicle.PlayPostOnBoardEffect", new EffectContext_1.EffectContext(this.Entity
                        .Id)), 0 < e.PostEnterMatEffect.length) && (e = ResourceSystem_1.ResourceSystem.Load(e
                .PostEnterMatEffect, UE.PD_CharacterControllerDataGroup_C))
            ?.IsValid() && this.ActorComp.Actor.CharRenderingComponent.AddMaterialControllerDataGroup(e)
    }
    AttachAndSetPassengerTransform() {
        if (this.VehicleInfo) {
            var i = this.VehicleInfo.VehicleEntity.GetComponent(1);
            let e = void 0,
                t = !0;
            switch (this.VehicleInfo.VehicleType) {
                case "Thunderbird":
                case "NpcVehicle":
                    e = this.VehicleInfo.VehicleEntity.GetComponent(3)
                        ?.Actor?.Mesh;
                    break;
                case "SceneItemAutoMoveVehicle":
                case "CyberpunkShareEmptyVehicle":
                case "CoBathingEmptyVehicle":
                    var s = this.VehicleInfo.VehicleEntity.GetComponent(308);
                    if (s && !(e = s?.SkeletonMeshComponent)) {
                        const h = VehicleInfoDefines_1.VehicleInfoDefines.GetSeatSocketName(this.VehicleInfo
                            .Seat);
                        e = s?.GetStaticMeshVehicleSeats(h.toString()), t = !1
                    }
                    break;
                default:
                    e = this.VehicleInfo.VehicleEntity.GetComponent(251)
                        ?.Actor?.Mesh
            }
            if (e && i) {
                const h = t ? VehicleInfoDefines_1.VehicleInfoDefines.GetSeatSocketName(this.VehicleInfo.Seat) :
                    FNameUtil_1.FNameUtil.EMPTY;
                var o = t ? e.D_GetSocketTransform(h) : e.D_GetRelativeTransform(),
                    r = t ? i.ActorTransform.GetRelativeTransform(o) : e.D_GetRelativeTransform();
                this.SeatReletiveTrans.FromUeTransform(r), this.TmpVector1.FromUeVector(o.GetLocation()), this
                    .TmpVector1.Equals(Vector_1.Vector.ZeroVectorProxy) && (this.TmpVector1.DeepCopy(i
                        .ActorLocationProxy), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Vehicle", 50,
                        "进入载具设置位置时找不到Socket", ["VehiclePbId", i?.CreatureData.GetPbDataId()], ["PassengerPbId",
                            this.ActorComp?.CreatureData.GetPbDataId()
                        ], ["SocketName", h]), this.ActorComp.Actor.K2_AttachToComponent(e, h, 0, 2, 1, !1),
                    this.ActorComp.SetForbidSettingLocAndRot(!1, 0), this.SetRelativeTransform(e, h), this
                    .ActorComp.ResetAllCachedTime(), this.Entity.GetComponent(33)
                    ?.MarkDebugRecord("Attach到载具", void 0, !0), this.ActorComp.SetForbidSettingLocAndRot(!0, 0),
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 50, "DriverTransformInfo", ["Actor", this
                        .ActorComp?.Actor.GetName()
                    ], ["PbDataId", this.ActorComp?.CreatureData.GetPbDataId()], ["CreatureId", this
                        .ActorComp?.CreatureData.GetCreatureDataId()
                    ], ["Transform", this.ActorComp?.ActorTransform], ["RelativeTrans", this.ActorComp
                        ?.Actor.RootComponent?.GetRelativeTransform()
                    ])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50, "进入载具设置位置时找不到载具的ActorComp或Mesh", [
                "VehiclePbId", i?.CreatureData.GetPbDataId()
            ], ["VehicleType", this.VehicleInfo.VehicleType])
        }
    }
    SetRelativeTransform(e, t, i = !1) {
        this.GetSitPoseRelativeTransform(e, this.TmpTrans), this.TmpTrans2.FromUeTransform(this.ActorComp.Actor
            .RootComponent.D_GetRelativeTransform());
        e = this.TmpTrans.GetLocation()
            .Equals(this.TmpTrans2.GetLocation(), 1) && this.TmpTrans.GetRotation()
            .Equals(this.TmpTrans2.GetRotation(), .01);
        return e || (i && Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 6,
                "Vehicle.SetRelativeTransform Seat RelativePosError", ["Passenger", this.ActorComp?.Actor
                    .GetName()
                ], ["ErrorTrans", this.TmpTrans2], ["Seat", t.toString()]), this.ActorComp.Actor
            .D_K2_SetActorRelativeTransform(this.TmpTrans.ToUeTransform(), !1, void 0, !1)), e
    }
    GetSitPoseRelativeTransform(e, t) {
        let i = e.GetOwner();
        for (; i?.GetAttachParentActor()
            ?.IsValid();) i = i.GetAttachParentActor();
        var e = e.D_K2_GetComponentToWorld(),
            s = i.D_GetTransform(),
            e = e.GetRelativeTransform(s)
            .GetScale3D();
        (MathUtils_1.MathUtils.IsNearlyZero(e.X) || MathUtils_1.MathUtils.IsNearlyZero(e.Y) || MathUtils_1
            .MathUtils.IsNearlyZero(e.Z)) && (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 50,
            "[CharacterDriveVehicleComponent.GetSitPoseRelativeTransform] 座位相对载具的缩放异常", ["Passenger", this
                .ActorComp?.Actor.GetName()
            ], ["ErrorScale", e]), e.Set(1, 1, 1)), "Thunderbird" === this.VehicleType ? this.TmpVector1.Set(0,
                0, this.ActorComp.HalfHeight) : (this.TmpVector1.Set(0, 0, this.ActorComp.HalfHeight - exports
                .DEFAULT_SITTING_HEIGHT), this.TmpVector1.AdditionEqual(this.AttachOffset)), t.SetLocation(this
                .TmpVector1), t.SetRotation(Quat_1.Quat.IdentityProxy), t.GetScale3D()
            .Set(1 / e.X, 1 / e.Y, 1 / e.Z)
    }
    MotorCheckAndResetRelativeTransform() {
        var e, t;
        return !this.MoveComp?.CharacterMovement || 6 === this.MoveComp.CharacterMovement.MovementMode && this
            .MoveComp.CharacterMovement.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RIDE ?
            !!this.VehicleInfo?.VehicleEntity && !!(e = this.VehicleInfo.VehicleEntity.GetComponent(251)
                ?.Actor?.Mesh) && (t = VehicleInfoDefines_1.VehicleInfoDefines.GetSeatSocketName(this
                    .VehicleInfo.Seat), this.Entity.GetComponent(191)
                ?.CheckAndResetModel(), this.SetRelativeTransform(e, t, !0)) : (Log_1.Log.CheckError() && Log_1
                .Log.Error("Vehicle", 6, "Vehicle.MotorCheckAndResetRelativeTransform", ["Passenger", this
                    .ActorComp?.Actor.GetName()
                ], ["Mode", this.MoveComp.CharacterMovement.MovementMode], ["Custom", this.MoveComp
                    .CharacterMovement.CustomMovementMode
                ]), this.ActorComp.Actor.KuroSetMovementMode({
                    Mode: 6,
                    CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RIDE,
                    Context: "[CharacterDriveVehicleComponent.ClearCurrentState]"
                }), !1)
    }
    GetSeatTransform(e) {
        var t, i;
        return !!this.VehicleInfo && (i = "NpcVehicle" !== (i = this.VehicleInfo.VehicleType) &&
            "Thunderbird" !== i ? this.VehicleInfo.VehicleEntity.GetComponent(251) : this.VehicleInfo
            .VehicleEntity.GetComponent(3), t = VehicleInfoDefines_1.VehicleInfoDefines.GetSeatSocketName(
                this.VehicleInfo.Seat), i = i.Actor.Mesh.D_GetSocketTransform(t), e.FromUeTransform(i), !0)
    }
    GetMoveStateFromVehicleType(e) {
        switch (e) {
            case "Gongduola":
                return CharacterUnifiedStateTypes_1.ECharMoveState.Gongduola;
            case "NpcVehicle":
                return CharacterUnifiedStateTypes_1.ECharMoveState.NpcVehicle;
            default:
                return CharacterUnifiedStateTypes_1.ECharMoveState.Other
        }
    }
    NeedLeaveVehicleWhenTeleport() {
        return 3 === this.VehicleInfo?.ExitType || "NpcVehicle" === this.VehicleType || "Thunderbird" === this
            .VehicleType
    }
    ReplaceExploreSkillForGongduola() {
        ModelManager_1.ModelManager.ExploreModel.CheckNeedChangeSkill(1009, 2) && ControllerHolder_1
            .ControllerHolder.RouletteController.ExploreSkillSetRequest(1009, void 0, !0), ModelManager_1
            .ModelManager.ExploreModel.SetExploreSkillId(1009, 2, "贡多拉拍照")
    }
    ResetExploreSkillForGongduola() {
        ModelManager_1.ModelManager.ExploreModel.ResetExplodeSkillId(2, "ResetExploreSkillForGongduola");
        var e = ModelManager_1.ModelManager.ExploreModel.GetTopLayerExplodeSkillId();
        ControllerHolder_1.ControllerHolder.RouletteController.ExploreSkillSetRequest(e, void 0, !0)
    }
    GetHandIkTarget() {
        var t = [void 0, void 0];
        if (this.VFf) {
            var e = this.ActorComp?.Actor.Mesh,
                i = (this.VehicleEntity?.GetComponent(251))
                ?.Actor.Mesh;
            if (e && i) {
                this.TmpTrans3.FromUeTransform(e.D_K2_GetComponentToWorld());
                for (let e = 0; e < 2; ++e) {
                    var s = this.VFf[e],
                        o = this.CacheHandIk[e];
                    this.TmpTrans.FromUeTransform(i.D_GetSocketTransform(s.MotorBone, 0)), s.HandTrans
                        .ComposeTransforms(this.TmpTrans, this.TmpTrans2), this.TmpTrans2.UnComposeTransform(
                            this.TmpTrans3, this.TmpTrans), o.Location.DeepCopy(this.TmpTrans.GetLocation()), o
                        .Rotation.DeepCopy(this.TmpTrans.GetRotation()), o.Alpha = 1, t[e] = o
                }
            }
        }
        return t
    }
    GetHandIkTargetUe() {
        return this.VFf ? [this.CacheHandIk[0].ToUeIkTarget(), this.CacheHandIk[1].ToUeIkTarget()] : [void 0,
            void 0
        ]
    }
    TryDisableUeMovementComp() {
        var e;
        this.UeMovementComp && (this.TagComp?.AddTagAddOrRemoveListener(e = 170413930, this.QQf), this.TagComp
            ?.HasTag(e) || this.EnableUeMovementComp(!1, "OnEnterVehicle"))
    }
    TryEnableUeMovementComp() {
        this.UeMovementComp && (this.TagComp?.RemoveTagAddOrRemoveListener(170413930, this.QQf), this
            .EnableUeMovementComp(!0, "OnLeaveVehicle"))
    }
    EnableUeMovementComp(e, t = "") {
        this.UeMovementComp && (e && this.UeMovementCompDisableHandle ? (this.UeMovementComp.Enable(this
                .UeMovementCompDisableHandle, t), this.UeMovementCompDisableHandle = 0, this.Entity
            .GetComponent(191)
            ?.ConsumeRootMotion(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50, "开启乘客移动组件", [
                "PbDataId", this.ActorComp?.CreatureData.GetPbDataId()
            ], ["Reason", t])) : e || this.UeMovementCompDisableHandle || (this
            .UeMovementCompDisableHandle = this.UeMovementComp.Disable(t), Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("Vehicle", 50, "关闭乘客移动组件", ["PbDataId", this.ActorComp?.CreatureData
                .GetPbDataId()
            ], ["Reason", t])))
    }
    ShouldMoveSweep() {
        switch (this.VehicleType) {
            case "Gongduola":
            case "AutoMoveGongduola":
            case "CoBathingEmptyVehicle":
            case "SceneItemAutoMoveVehicle":
                return !1;
            default:
                return !0
        }
    }
    ShouldDisableMoveSync() {
        return !!this.VehicleEntity?.GetComponent(0)
            ?.IsVehicle() || "Thunderbird" === this.VehicleType
    }
    GetUeGameplayTypeFromVehicleType(e) {
        switch (e) {
            case "Motorcycle":
                return 1;
            case "Thunderbird":
                return 3;
            default:
                return
        }
    }
};
CharacterDriveVehicleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(246)],
    CharacterDriveVehicleComponent), exports.CharacterDriveVehicleComponent = CharacterDriveVehicleComponent;
//# sourceMappingURL=CharacterDriveVehicleComponent.js.map
