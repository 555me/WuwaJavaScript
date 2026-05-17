"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleTriggerController = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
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
        this.PhysicInteractProxy?.IsValid() && (this.IsActive = !0, e = this.GetCapsuleParam(), this.PhysicInteractProxy.SetRadiusAndHeight(e.Radius, e.HalfHeight))
    }
    Deactivate() {
        this.IsActive = !1
    }
    GetPhysicInteractProxy() {
        return this.PhysicInteractProxy
    }
    ClearPhysicInteractProxy() {
        this.PhysicInteractProxy?.IsValid() && ActorSystem_1.ActorSystem.Put("ClearPhysicInteractProxy", this.PhysicInteractProxy), this.PhysicInteractProxy = void 0
    }
}
class ChangeRolePhysicInteractProxyCapability extends ChangePhysicInteractProxyCapability {
    static GetCharacterCapsuleParam() {
        let e = void 0,
            r = 77 + TRIGGER_HALF_HEIGHT_DEVIATION,
            o = 25;
        return Global_1.Global.BaseCharacter && (e = Global_1.Global.BaseCharacter.D_GetTransform(), r = Global_1.Global.BaseCharacter.CapsuleComponent.CapsuleHalfHeight + TRIGGER_HALF_HEIGHT_DEVIATION, o = Global_1.Global.BaseCharacter.CapsuleComponent.CapsuleRadius), {
            Radius: o + FIX_PHY_RADIUS,
            HalfHeight: r,
            Transform: e
        }
    }
    GetCapsuleParam() {
        return ChangeRolePhysicInteractProxyCapability.GetCharacterCapsuleParam()
    }
    UpdateRoleRadiusAndHalfHeight(e, r) {
        this.IsActive && this.PhysicInteractProxy?.IsValid() && this.PhysicInteractProxy.SetRadiusAndHeight(e + FIX_PHY_RADIUS, r)
    }
    UpdateTransform() {
        this.IsActive && this.PhysicInteractProxy?.IsValid() && Global_1.Global.BaseCharacter?.IsValid() && this.PhysicInteractProxy.D_K2_SetActorTransform(Global_1.Global.BaseCharacter.D_GetTransform(), !1, void 0, !1)
    }
}
class ChangeMotorcyclePhysicInteractProxyCapability extends ChangePhysicInteractProxyCapability {
    static GetDrivingVehicleActorComponent(e) {
        if (Global_1.Global.BaseCharacter?.CharacterActorComponent) {
            var r = Global_1.Global.BaseCharacter.CharacterActorComponent.Entity.CheckGetComponent(245);
            if (r && r?.VehicleEntity?.CheckGetComponent(249)?.VehicleType === e) return r.VehicleEntity.CheckGetComponent(250)
        }
    }
    static GetVehicleCapsuleParam(e) {
        var r, o = {
                Radius: 0,
                HalfHeight: 0
            },
            e = ChangeMotorcyclePhysicInteractProxyCapability.GetDrivingVehicleActorComponent(e);
        return e?.Owner?.IsValid() && (e = e.Owner.GetComponentByClass(UE.KuroVehicleMovementComponent.StaticClass()))?.IsValid() && (void 0 === ChangeMotorcyclePhysicInteractProxyCapability.LBp && (ChangeMotorcyclePhysicInteractProxyCapability.LBp = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorcyclePhysicsInteractRadiusOffset") ?? 20), void 0 === ChangeMotorcyclePhysicInteractProxyCapability.bBp && (ChangeMotorcyclePhysicInteractProxyCapability.bBp = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorcyclePhysicsInteractHalfHeightOffset") ?? 50), o.Radius = e.MotorShapeConfig.BodyShape.Radius + ChangeMotorcyclePhysicInteractProxyCapability.LBp, o.HalfHeight = e.MotorShapeConfig.BodyShape.HalfHeight + ChangeMotorcyclePhysicInteractProxyCapability.bBp, e.UpdatedComponent) && (r = e.UpdatedComponent.D_K2_GetComponentToWorld(), o.Transform = new UE.TransformDouble(r.GetRotation().op_Multiply(e.MotorShapeConfig.BodyShape.LocalTrans.GetRotation()), r.TransformPosition(new UE.VectorDouble(e.MotorShapeConfig.BodyShape.LocalTrans.GetLocation())), r.GetScale3D())), o
    }
    GetCapsuleParam() {
        return ChangeMotorcyclePhysicInteractProxyCapability.GetVehicleCapsuleParam("Motorcycle")
    }
    UpdateRoleRadiusAndHalfHeight(e, r) {}
    UpdateTransform() {
        var e;
        this.IsActive && this.PhysicInteractProxy?.IsValid() && (e = this.GetCapsuleParam().Transform) && this.PhysicInteractProxy.D_K2_SetActorTransform(e, !1, void 0, !1)
    }
}
ChangeMotorcyclePhysicInteractProxyCapability.LBp = void 0, ChangeMotorcyclePhysicInteractProxyCapability.bBp = void 0;
class RoleTriggerController extends ControllerBase_1.ControllerBase {
    static GetMyRoleTrigger() {
        return this.Lir
    }
    static GetMyRolePhysicInteract() {
        for (const r of this.wBp) {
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
        return this.IsInitTrigger = !1, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearWorld, this.uMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCharacterCapsuleChanged, this.T1u), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), !0
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearWorld, this.uMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCharacterCapsuleChanged, this.T1u), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), this.Pir(), !0
    }
    static Pir() {
        if (this.IsInitTrigger = !1, this.Lir?.IsValid() && (ModelManager_1.ModelManager.GameModeModel.DetachStreamingSourceFromActor(), ActorSystem_1.ActorSystem.Put("RoleTriggerController.ClearMyRoleTrigger", this.Lir), this.Lir = void 0), RoleTriggerController.PBp) {
            this.ABp?.TryExitAll("RoleTriggerController.ClearMyRoleTrigger"), RoleTriggerController.ABp = void 0;
            for (const e of this.wBp) e.ClearPhysicInteractProxy();
            RoleTriggerController.wBp.length = 0, RoleTriggerController.UBp = void 0, RoleTriggerController.DBp = void 0
        }
    }
    static get PBp() {
        return Platform_1.Platform.IsPcPlatform()
    }
    static Koh() {
        var e;
        RoleTriggerController.IsInitTrigger || Global_1.Global.BaseCharacter && (RoleTriggerController.IsInitTrigger = !0, e = ChangeRolePhysicInteractProxyCapability.GetCharacterCapsuleParam(), RoleTriggerController.Lir = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), e.Transform), GlobalData_1.GlobalData.IsPlayInEditor && RoleTriggerController.Lir?.SetActorLabel("RoleTrigger"), RoleTriggerController.xir = RoleTriggerController.Lir.AddComponentByClass(UE.CapsuleComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1), RoleTriggerController.Lir.SetActorHiddenInGame(!0), RoleTriggerController.xir.SetCapsuleHalfHeight(e.HalfHeight, !1), RoleTriggerController.xir.SetCapsuleRadius(e.Radius, !0), RoleTriggerController.xir.SetCollisionProfileName(CharacterNameDefines_1.CharacterNameDefines.ROLE_TRIGGER_NAME, !1), RoleTriggerController.PBp && (e = ActorSystem_1.ActorSystem.Get(UE.BP_PhysicInteractProxy_C.StaticClass(), e.Transform))?.IsValid() && (e.SetActorHiddenInGame(!0), RoleTriggerController.ABp = new CustomPriorityManager_1.CustomPriorityManager("RoleTriggerController.PhysicInteractProxyPriorityManager"), RoleTriggerController.UBp = new ChangeRolePhysicInteractProxyCapability(e), RoleTriggerController.DBp = new ChangeMotorcyclePhysicInteractProxyCapability(e), RoleTriggerController.wBp.push(RoleTriggerController.UBp, RoleTriggerController.DBp), RoleTriggerController.ABp.Register(0, {
            Enable: !1,
            EnterCallback: e => (RoleTriggerController.DBp?.Activate(), !0),
            ExitCallback: e => (RoleTriggerController.DBp?.Deactivate(), !0)
        }), RoleTriggerController.ABp.Register(1, {
            Enable: !0,
            EnterCallback: e => (RoleTriggerController.UBp?.Activate(), !0),
            ExitCallback: e => (RoleTriggerController.UBp?.Deactivate(), !0)
        })), RoleTriggerController.OnTick(0), ModelManager_1.ModelManager.GameModeModel?.AttachStreamingSourcesToActor(RoleTriggerController.Lir), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleTriggerInit))
    }
    static OnTick(e) {
        var r;
        this.UpdateTransform(), Info_1.Info.IsBuildShipping || ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(ROLE_TRIGGER_DEBUG_KEY) <= 0 || (r = RoleTriggerController.GetMyRolePhysicInteract())?.IsValid() && UE.KismetSystemLibrary.D_DrawDebugCapsule(r, r.D_K2_GetActorLocation(), r.Capsule?.CapsuleHalfHeight ?? 0, r.Capsule?.CapsuleRadius ?? 0, r.K2_GetActorRotation(), ColorUtils_1.ColorUtils.LinearYellow, 0, 1)
    }
    static UpdateRoleTriggerHalfHeightAndRadius(e, r, o) {
        if (RoleTriggerController.sxl)
            if (RoleTriggerController.xir && RoleTriggerController.xir.IsValid() || (RoleTriggerController.IsInitTrigger = !1), RoleTriggerController.IsInitTrigger) {
                if (RoleTriggerController.xir.SetCapsuleRadius(e, o), RoleTriggerController.xir.SetCapsuleHalfHeight(r, o), RoleTriggerController.PBp)
                    for (const t of RoleTriggerController.wBp) t.UpdateRoleRadiusAndHalfHeight(e + FIX_PHY_RADIUS, r)
            } else RoleTriggerController.Koh()
    }
    static UpdateTransform() {
        if (this.IsInitTrigger && this.Lir?.IsValid() && Global_1.Global.BaseCharacter && (this.Lir.D_K2_SetActorTransform(Global_1.Global.BaseCharacter.D_GetTransform(), !1, void 0, !0), RoleTriggerController.PBp))
            for (const e of RoleTriggerController.wBp) e.UpdateTransform()
    }
    static UpdateOverlaps() {
        this.IsInitTrigger && this.Lir?.IsValid() && Global_1.Global.BaseCharacter && RoleTriggerController.xir?.IsValid() && RoleTriggerController.xir?.SetCapsuleRadius(RoleTriggerController.xir.CapsuleRadius, !0)
    }
}(exports.RoleTriggerController = RoleTriggerController).IsInitTrigger = !1, RoleTriggerController.Lir = void 0, RoleTriggerController.xir = void 0, RoleTriggerController.ABp = void 0, RoleTriggerController.UBp = void 0, RoleTriggerController.DBp = void 0, RoleTriggerController.wBp = [], RoleTriggerController.sxl = !1, RoleTriggerController.uMe = () => {
    RoleTriggerController.Pir(), RoleTriggerController.sxl = !1
}, RoleTriggerController.nye = () => {
    RoleTriggerController.IsInitTrigger ? RoleTriggerController.OnTick(0) : RoleTriggerController.Koh(), RoleTriggerController.sxl = !0
}, RoleTriggerController.M6l = (e, r) => {
    RoleTriggerController.PBp && "Motorcycle" === e.VehicleType && e.IsDriver && e.PassengerEntity === Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity && RoleTriggerController.ABp?.TryEnter(0, "OnEnterVehicle")
}, RoleTriggerController.E6l = (e, r) => {
    RoleTriggerController.PBp && e.IsDriver && RoleTriggerController.ABp?.TryExit(0, "OnLeaveVehicle")
}, RoleTriggerController.T1u = (e, r, o, t) => {
    e = e.CheckGetComponent(3);
    e && e.Actor === Global_1.Global.BaseCharacter && RoleTriggerController.UpdateRoleTriggerHalfHeightAndRadius(r, o, t)
}, RoleTriggerController.xie = (e, r) => {
    if (RoleTriggerController.sxl && (RoleTriggerController.xir && RoleTriggerController.xir.IsValid() || (RoleTriggerController.IsInitTrigger = !1), RoleTriggerController.IsInitTrigger || RoleTriggerController.Koh(), e?.Valid)) {
        var o = e.Entity.GetComponent(3)?.Actor;
        if (o?.IsValid() && (RoleTriggerController.xir?.SetCapsuleHalfHeight(o.CapsuleComponent.CapsuleHalfHeight + TRIGGER_HALF_HEIGHT_DEVIATION, !1), RoleTriggerController.xir?.SetCapsuleRadius(o.CapsuleComponent.CapsuleRadius, !1), RoleTriggerController.PBp))
            for (const t of RoleTriggerController.wBp) t.UpdateRoleRadiusAndHalfHeight(o.CapsuleComponent.CapsuleRadius + FIX_PHY_RADIUS, o.CapsuleComponent.CapsuleHalfHeight)
    }
};
//# sourceMappingURL=RoleTriggerController.js.map