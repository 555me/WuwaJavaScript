"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleTriggerController = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    Platform_1 = require("../../../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    CustomPriorityManager_1 = require("../../../Utils/Priority/CustomPriorityManager"),
    CharacterNameDefines_1 = require("../Common/CharacterNameDefines"),
    TRIGGER_HALF_HEIGHT_DEVIATION = 0,
    FIX_PHY_RADIUS = 10,
    ROLE_TRIGGER_DEBUG_KEY = "RoleTrigger";
class ChangePhysicInteractProxyCapability {
    constructor(e) {
        this.PhysicInteractProxy = e, this.IsActive = !1
    }
    Activate() {
        var e;
        this.PhysicInteractProxy?.IsValid() && (this.IsActive = !0, e = this.GetCapsuleParam(), this
            .PhysicInteractProxy.SetRadiusAndHeight(e.Radius, e.HalfHeight))
    }
    Deactivate() {
        this.IsActive = !1
    }
    GetPhysicInteractProxy() {
        return this.PhysicInteractProxy
    }
    ClearPhysicInteractProxy() {
        this.PhysicInteractProxy?.IsValid() && ActorSystem_1.ActorSystem.Put("ClearPhysicInteractProxy", this
            .PhysicInteractProxy), this.PhysicInteractProxy = void 0
    }
}
class ChangeRolePhysicInteractProxyCapability extends ChangePhysicInteractProxyCapability {
    static GetCharacterCapsuleParam() {
        let e = void 0,
            r = 77 + TRIGGER_HALF_HEIGHT_DEVIATION,
            o = 25;
        return Global_1.Global.BaseCharacter && (e = Global_1.Global.BaseCharacter.D_GetTransform(), r = Global_1
            .Global.BaseCharacter.CapsuleComponent.CapsuleHalfHeight + TRIGGER_HALF_HEIGHT_DEVIATION, o =
            Global_1.Global.BaseCharacter.CapsuleComponent.CapsuleRadius), {
            Radius: o + FIX_PHY_RADIUS,
            HalfHeight: r,
            Transform: e
        }
    }
    GetCapsuleParam() {
        return ChangeRolePhysicInteractProxyCapability.GetCharacterCapsuleParam()
    }
    UpdateRoleRadiusAndHalfHeight(e, r) {
        this.IsActive && this.PhysicInteractProxy?.IsValid() && this.PhysicInteractProxy.SetRadiusAndHeight(e +
            FIX_PHY_RADIUS, r)
    }
    UpdateTransform() {
        this.IsActive && this.PhysicInteractProxy?.IsValid() && Global_1.Global.BaseCharacter?.IsValid() && this
            .PhysicInteractProxy.D_K2_SetActorTransform(Global_1.Global.BaseCharacter.D_GetTransform(), !1, void 0,
                !1)
    }
}
class ChangeMotorcyclePhysicInteractProxyCapability extends ChangePhysicInteractProxyCapability {
    static GetDrivingVehicleActorComponent(e) {
        if (Global_1.Global.BaseCharacter?.CharacterActorComponent) {
            var r = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity.CheckGetComponent(246);
            if (r && r?.VehicleEntity?.CheckGetComponent(250)
                ?.VehicleType === e) return r.VehicleEntity.CheckGetComponent(251)
        }
    }
    static GetVehicleCapsuleParam(e) {
        var r, o = {
                Radius: 0,
                HalfHeight: 0
            },
            e = ChangeMotorcyclePhysicInteractProxyCapability.GetDrivingVehicleActorComponent(e);
        return e?.Owner?.IsValid() && (e = e.Owner.GetComponentByClass(UE.KuroVehicleMovementComponent
            .StaticClass()))
            ?.IsValid() && (void 0 === ChangeMotorcyclePhysicInteractProxyCapability.YGp && (
                    ChangeMotorcyclePhysicInteractProxyCapability.YGp = CommonParamById_1.configCommonParamById
                    .GetFloatConfig("MotorcyclePhysicsInteractRadiusOffset") ?? 20), void 0 ===
                ChangeMotorcyclePhysicInteractProxyCapability.zGp && (ChangeMotorcyclePhysicInteractProxyCapability
                    .zGp = CommonParamById_1.configCommonParamById.GetFloatConfig(
                        "MotorcyclePhysicsInteractHalfHeightOffset") ?? 50), o.Radius = e.MotorShapeConfig.BodyShape
                .Radius + ChangeMotorcyclePhysicInteractProxyCapability.YGp, o.HalfHeight = e.MotorShapeConfig
                .BodyShape.HalfHeight + ChangeMotorcyclePhysicInteractProxyCapability.zGp, e.UpdatedComponent) && (
                r = e.UpdatedComponent.D_K2_GetComponentToWorld(), o.Transform = new UE.TransformDouble(r
                    .GetRotation()
                    .op_Multiply(e.MotorShapeConfig.BodyShape.LocalTrans.GetRotation()), r.TransformPosition(new UE
                        .VectorDouble(e.MotorShapeConfig.BodyShape.LocalTrans.GetLocation())), r.GetScale3D())), o
    }
    GetCapsuleParam() {
        return ChangeMotorcyclePhysicInteractProxyCapability.GetVehicleCapsuleParam("Motorcycle")
    }
    UpdateRoleRadiusAndHalfHeight(e, r) {}
    UpdateTransform() {
        var e;
        this.IsActive && this.PhysicInteractProxy?.IsValid() && (e = this.GetCapsuleParam()
            .Transform) && this.PhysicInteractProxy.D_K2_SetActorTransform(e, !1, void 0, !1)
    }
}
ChangeMotorcyclePhysicInteractProxyCapability.YGp = void 0, ChangeMotorcyclePhysicInteractProxyCapability.zGp = void 0;
class RoleTriggerController extends ControllerBase_1.ControllerBase {
        static GetMyRoleTrigger() {
            return this.Lir
        }
        static GetMyRolePhysicInteract() {
            for (const r of this.JGp) {
                var e = r.GetPhysicInteractProxy();
                if (e?.IsValid()) return e
            }
        }
        static GetMyRoleTriggerOrUndefined() {
            return this.Lir
        }
        static GetMyRoleCapsuleComponent() {
            return this.xir
        }
        static DebugTestWorldDone() {
            this.nye()
        }
        static OnInit() {
            return this.IsInitTrigger = !1, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearWorld, this
                    .uMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnCharacterCapsuleChanged, this.T1u), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), Info_1.Info.IsBuildShipping ||
                ModelManager_1.ModelManager.SundryModel?.ChangeModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY, 1), !0
        }
        static OnClear() {
            return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearWorld, this.uMe), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnCharacterCapsuleChanged, this.T1u), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnLeaveVehicle, this.E6l), this.Pir(), !0
        }
        static Pir() {
            if (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) && Log_1.Log
                .CheckInfo() && Log_1.Log.Info("SceneGameplay", 39, "[RoleTriggerController] 清理RoleTrigger"), this
                .IsInitTrigger = !1, this.Lir?.IsValid() && (ModelManager_1.ModelManager.GameModeModel
                    .DetachStreamingSourceFromActor(), ActorSystem_1.ActorSystem.Put(
                        "RoleTriggerController.ClearMyRoleTrigger", this.Lir), this.Lir = void 0),
                RoleTriggerController.ZGp) {
                this.eOp?.TryExitAll("RoleTriggerController.ClearMyRoleTrigger"), RoleTriggerController.eOp =
                void 0;
                for (const e of this.JGp) e.ClearPhysicInteractProxy();
                RoleTriggerController.JGp.length = 0, RoleTriggerController.tOp = void 0, RoleTriggerController
                    .iOp = void 0
            }
        }
        static get ZGp() {
            return Platform_1.Platform.IsPcPlatform()
        }
        static Koh() {
            var e, r;
            RoleTriggerController.IsInitTrigger || Global_1.Global.BaseCharacter && (RoleTriggerController
                .IsInitTrigger = !0, e = ChangeRolePhysicInteractProxyCapability.GetCharacterCapsuleParam(),
                ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) && Log_1
                .Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 39,
                    "[RoleTriggerController] 初始化RoleTrigger: 开始", ["TargetTransform", e.Transform], [
                        "TargetCapsuleHalfHeight", e.HalfHeight
                    ], ["TargetCapsuleRadius", e.Radius]), RoleTriggerController.Lir = ActorSystem_1.ActorSystem
                .Get(UE.Actor.StaticClass(), e.Transform), GlobalData_1.GlobalData.IsPlayInEditor &&
                RoleTriggerController.Lir?.SetActorLabel("RoleTrigger"), RoleTriggerController.xir =
                RoleTriggerController.Lir.AddComponentByClass(UE.CapsuleComponent.StaticClass(), !1, MathUtils_1
                    .MathUtils.DefaultTransform, !1), RoleTriggerController.Lir.SetActorHiddenInGame(!0),
                RoleTriggerController.xir.SetCapsuleHalfHeight(e.HalfHeight, !1), RoleTriggerController.xir
                .SetCapsuleRadius(e.Radius, !0), RoleTriggerController.xir.SetCollisionProfileName(
                    CharacterNameDefines_1.CharacterNameDefines.ROLE_TRIGGER_NAME, !1), RoleTriggerController
                .ZGp && (e = ActorSystem_1.ActorSystem.Get(UE.BP_PhysicInteractProxy_C.StaticClass(), e
                    .Transform))
                ?.IsValid() && (e.SetActorHiddenInGame(!0), RoleTriggerController.eOp =
                    new CustomPriorityManager_1.CustomPriorityManager(
                        "RoleTriggerController.PhysicInteractProxyPriorityManager"), RoleTriggerController.tOp =
                    new ChangeRolePhysicInteractProxyCapability(e), RoleTriggerController.iOp =
                    new ChangeMotorcyclePhysicInteractProxyCapability(e), RoleTriggerController.JGp.push(
                        RoleTriggerController.tOp, RoleTriggerController.iOp), RoleTriggerController.eOp
                    .Register(0, {
                        Enable: !1,
                        EnterCallback: e => (RoleTriggerController.iOp?.Activate(), !0),
                        ExitCallback: e => (RoleTriggerController.iOp?.Deactivate(), !0)
                    }), RoleTriggerController.eOp.Register(1, {
                        Enable: !0,
                        EnterCallback: e => (RoleTriggerController.tOp?.Activate(), !0),
                        ExitCallback: e => (RoleTriggerController.tOp?.Deactivate(), !0)
                    })), RoleTriggerController.OnTick(0), ModelManager_1.ModelManager.GameModeModel
                ?.AttachStreamingSourcesToActor(RoleTriggerController.Lir), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.RoleTriggerInit), ModelManager_1.ModelManager.SundryModel
                ?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY)) && (e = RoleTriggerController.Lir?.IsValid() ?
                RoleTriggerController.Lir : void 0, r = RoleTriggerController.xir?.IsValid() ?
                RoleTriggerController.xir : void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneGameplay",
                39, "[RoleTriggerController] 初始化RoleTrigger: 完成", ["Transform", e?.D_GetTransform()], [
                    "CompTransform", r?.D_K2_GetComponentToWorld()
                ], ["Radius", r?.CapsuleRadius], ["HalfHeight", r?.CapsuleHalfHeight], ["ScaledRadius", r
                    ?.GetScaledCapsuleRadius()
                ], ["ScaledHalfHeight", r?.GetScaledCapsuleHalfHeight()])
        }
        static OnTick(e) {
            var r;
            this.oO0(), Info_1.Info.IsBuildShipping || ModelManager_1.ModelManager.SundryModel && ModelManager_1
                .ModelManager.SundryModel.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) <= 2 || (r =
                    RoleTriggerController.GetMyRolePhysicInteract())
                ?.IsValid() && UE.KismetSystemLibrary.D_DrawDebugCapsule(r, r.D_K2_GetActorLocation(), r.Capsule
                    ?.CapsuleHalfHeight ?? 0, r.Capsule?.CapsuleRadius ?? 0, r.K2_GetActorRotation(), ColorUtils_1
                    .ColorUtils.LinearYellow, 0, 1)
        }
        static nO0(e, r, o) {
            if (RoleTriggerController.sxl)
                if (RoleTriggerController.xir && RoleTriggerController.xir.IsValid() || (RoleTriggerController
                        .IsInitTrigger = !1), RoleTriggerController.IsInitTrigger) {
                    if (RoleTriggerController.xir.SetCapsuleRadius(e, o), RoleTriggerController.xir
                        .SetCapsuleHalfHeight(r, o), RoleTriggerController.ZGp)
                        for (const l of RoleTriggerController.JGp) l.UpdateRoleRadiusAndHalfHeight(e +
                            FIX_PHY_RADIUS, r)
                } else RoleTriggerController.Koh(), ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                    ROLE_TRIGGER_DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 39,
                    "[RoleTriggerController] 更新RoleTrigger形态: 更新时发现未初始化，已自动初始化并跳过本次更新")
        }
        static oO0() {
            if (this.IsInitTrigger && this.Lir?.IsValid() && Global_1.Global.BaseCharacter && (this.Lir
                    .D_K2_SetActorTransform(Global_1.Global.BaseCharacter.D_GetTransform(), !1, void 0, !0),
                    RoleTriggerController.ZGp))
                for (const e of RoleTriggerController.JGp) e.UpdateTransform()
        }
        static UpdateRoleTriggerHalfHeightAndRadius(e, r, o, l) {
            var t, i;
            ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) && (t =
                    RoleTriggerController.Lir?.IsValid() ? RoleTriggerController.Lir : void 0, i =
                    RoleTriggerController.xir?.IsValid() ? RoleTriggerController.xir : void 0, Log_1.Log.CheckInfo()
                    ) && Log_1.Log.Info("SceneGameplay", 39, "[RoleTriggerController] 更新RoleTrigger形态: 开始", [
                    "Reason", l
                ], ["Transform", t?.D_GetTransform()], ["CompTransform", i?.D_K2_GetComponentToWorld()], [
                    "OldRadius", i?.CapsuleRadius
                ], ["OldHalfHeight", i?.CapsuleHalfHeight], ["OldScaledRadius", i?.GetScaledCapsuleRadius()], [
                    "OldScaledHalfHeight", i?.GetScaledCapsuleHalfHeight()
                ], ["NewRadius", e], ["NewHalfHeight", r], ["bUpdateOverlaps", o]), this.nO0(e, r, o),
                ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) && (t =
                    RoleTriggerController.Lir?.IsValid() ? RoleTriggerController.Lir : void 0, i =
                    RoleTriggerController.xir?.IsValid() ? RoleTriggerController.xir : void 0, Log_1.Log.CheckInfo()
                    ) && Log_1.Log.Info("SceneGameplay", 39, "[RoleTriggerController] 更新RoleTrigger形态: 完成", [
                    "Reason", l
                ], ["Transform", t?.D_GetTransform()], ["CompTransform", i?.D_K2_GetComponentToWorld()], [
                    "Radius", i?.CapsuleRadius
                ], ["HalfHeight", i?.CapsuleHalfHeight], ["ScaledRadius", i?.GetScaledCapsuleRadius()], [
                    "ScaledHalfHeight", i?.GetScaledCapsuleHalfHeight()
                ])
        }
        static UpdateTransform(e = "") {
            var r, o;
            ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) && (r =
                RoleTriggerController.Lir?.IsValid() ? RoleTriggerController.Lir : void 0, o =
                RoleTriggerController.xir?.IsValid() ? RoleTriggerController.xir : void 0, Log_1.Log.CheckInfo()
                ) && Log_1.Log.Info("SceneGameplay", 39,
                "[RoleTriggerController] 外部更新RoleTrigger Transform: 开始", ["Reason", e], ["Transform", r
                    ?.D_GetTransform()
                ], ["CompTransform", o?.D_K2_GetComponentToWorld()], ["Radius", o?.CapsuleRadius], [
                    "HalfHeight", o?.CapsuleHalfHeight
                ], ["ScaledRadius", o?.GetScaledCapsuleRadius()], ["ScaledHalfHeight", o
                    ?.GetScaledCapsuleHalfHeight()
                ]), this.oO0(), ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                ROLE_TRIGGER_DEBUG_KEY) && (r = RoleTriggerController.Lir?.IsValid() ? RoleTriggerController
                .Lir : void 0, o = RoleTriggerController.xir?.IsValid() ? RoleTriggerController.xir : void 0,
                Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneGameplay", 39,
                "[RoleTriggerController] 外部更新RoleTrigger Transform: 完成", ["Reason", e], ["Transform", r
                    ?.D_GetTransform()
                ], ["CompTransform", o?.D_K2_GetComponentToWorld()], ["Radius", o?.CapsuleRadius], [
                    "HalfHeight", o?.CapsuleHalfHeight
                ], ["ScaledRadius", o?.GetScaledCapsuleRadius()], ["ScaledHalfHeight", o
                    ?.GetScaledCapsuleHalfHeight()
                ])
        }
        static UpdateOverlaps(e) {
            this.IsInitTrigger && this.Lir?.IsValid() && Global_1.Global.BaseCharacter && RoleTriggerController.xir
                ?.IsValid() && (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                    ROLE_TRIGGER_DEBUG_KEY) && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 39,
                        "[RoleTriggerController] 外部刷新RoleTrigger Overlaps", ["Reason", e], ["Transform",
                            RoleTriggerController.Lir?.D_GetTransform()
                        ], ["CompTransform", RoleTriggerController.xir?.D_K2_GetComponentToWorld()], ["Radius",
                            RoleTriggerController.xir?.CapsuleRadius
                        ], ["HalfHeight", RoleTriggerController.xir?.CapsuleHalfHeight], ["ScaledRadius",
                            RoleTriggerController.xir?.GetScaledCapsuleRadius()
                        ], ["ScaledHalfHeight", RoleTriggerController.xir?.GetScaledCapsuleHalfHeight()]),
                    RoleTriggerController.xir?.SetCapsuleRadius(RoleTriggerController.xir.CapsuleRadius, !0))
        }
    }(exports.RoleTriggerController = RoleTriggerController)
    .IsInitTrigger = !1, RoleTriggerController.Lir = void 0, RoleTriggerController.xir = void 0, RoleTriggerController
    .eOp = void 0, RoleTriggerController.tOp = void 0, RoleTriggerController.iOp = void 0, RoleTriggerController
    .JGp = [], RoleTriggerController.sxl = !1, RoleTriggerController.uMe = () => {
        RoleTriggerController.Pir(), RoleTriggerController.sxl = !1
    }, RoleTriggerController.nye = () => {
        RoleTriggerController.IsInitTrigger ? RoleTriggerController.OnTick(0) : RoleTriggerController.Koh(),
            RoleTriggerController.sxl = !0
    }, RoleTriggerController.M6l = (e, r) => {
        RoleTriggerController.ZGp && "Motorcycle" === e.VehicleType && e.IsDriver && e.PassengerEntity === Global_1
            .Global.BaseCharacter?.CharacterActorComponent?.Entity && RoleTriggerController.eOp?.TryEnter(0,
                "OnEnterVehicle")
    }, RoleTriggerController.E6l = (e, r) => {
        RoleTriggerController.ZGp && e.IsDriver && RoleTriggerController.eOp?.TryExit(0, "OnLeaveVehicle")
    }, RoleTriggerController.T1u = (e, r, o, l) => {
        e = e.CheckGetComponent(3);
        e && e.Actor === Global_1.Global.BaseCharacter && RoleTriggerController.UpdateRoleTriggerHalfHeightAndRadius(r,
            o, l, "CharacterCapsuleChanged")
    }, RoleTriggerController.xie = (e, r) => {
        if (RoleTriggerController.sxl)
            if (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) && (o =
                    RoleTriggerController.Lir?.IsValid() ? RoleTriggerController.Lir : void 0, l = RoleTriggerController
                    .xir?.IsValid() ? RoleTriggerController.xir : void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                    "SceneGameplay", 39, "[RoleTriggerController] 切人更新RoleTrigger: 开始", ["Transform", o
                    ?.D_GetTransform()], ["CompTransform", l?.D_K2_GetComponentToWorld()], ["Radius", l?.CapsuleRadius],
                    ["HalfHeight", l?.CapsuleHalfHeight], ["ScaledRadius", l?.GetScaledCapsuleRadius()], [
                        "ScaledHalfHeight", l?.GetScaledCapsuleHalfHeight()
                    ]), RoleTriggerController.xir && RoleTriggerController.xir.IsValid() || (RoleTriggerController
                    .IsInitTrigger = !1), RoleTriggerController.IsInitTrigger || RoleTriggerController.Koh(), e
                ?.Valid) {
                var o, l, t = e.Entity.GetComponent(3)
                    ?.Actor;
                if (t?.IsValid()) {
                    if (RoleTriggerController.xir?.SetCapsuleHalfHeight(t.CapsuleComponent.CapsuleHalfHeight +
                            TRIGGER_HALF_HEIGHT_DEVIATION, !1), RoleTriggerController.xir?.SetCapsuleRadius(t
                            .CapsuleComponent.CapsuleRadius, !1), RoleTriggerController.ZGp)
                        for (const i of RoleTriggerController.JGp) i.UpdateRoleRadiusAndHalfHeight(t.CapsuleComponent
                            .CapsuleRadius + FIX_PHY_RADIUS, t.CapsuleComponent.CapsuleHalfHeight);
                    ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) && (o =
                        RoleTriggerController.Lir?.IsValid() ? RoleTriggerController.Lir : void 0, l =
                        RoleTriggerController.xir?.IsValid() ? RoleTriggerController.xir : void 0, Log_1.Log
                        .CheckInfo()) && Log_1.Log.Info("SceneGameplay", 39,
                        "[RoleTriggerController] 切人更新RoleTrigger: 完成", ["Transform", o?.D_GetTransform()], [
                            "CompTransform", l?.D_K2_GetComponentToWorld()
                        ], ["Radius", l?.CapsuleRadius], ["HalfHeight", l?.CapsuleHalfHeight], ["ScaledRadius", l
                            ?.GetScaledCapsuleRadius()
                        ], ["ScaledHalfHeight", l?.GetScaledCapsuleHalfHeight()])
                } else ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) && Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("SceneGameplay", 39,
                        "[RoleTriggerController] 切人更新RoleTrigger: 新角色无效，跳过本次更新", ["NewEntityId", e.Id], [
                            "NewEntityCreatureDataId", e.CreatureDataId
                        ], ["NewEntityPbDataId", e.PbDataId])
            } else ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) && Log_1.Log
                .CheckInfo() && Log_1.Log.Info("SceneGameplay", 39,
                    "[RoleTriggerController] 切人更新RoleTrigger: 新实体无效，跳过本次更新", ["NewEntityId", e.Id], [
                        "NewEntityCreatureDataId", e.CreatureDataId
                    ], ["NewEntityPbDataId", e.PbDataId])
    };
//# sourceMappingURL=RoleTriggerController.js.map
