"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FreezeWaterRenderCapability = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    GlobalData_1 = require("../../../../GlobalData"),
    ActorUtils_1 = require("../../../../Utils/ActorUtils"),
    ICE_MESH_SCALE = 40.96;
class FreezeWaterRenderCapability {
    constructor(t, e = void 0) {
        this.Vip = t, this.KuroTrailCollisionAsset = e, this.OCe = void 0, this.OuC = !1, this.Vip?.IsValid() && (
            this.OCe = ActorSystem_1.ActorSystem.Spawn(UE.Actor.StaticClass(), this.Vip.D_GetTransform(), this
                .Vip), this.OCe?.IsValid() ? (GlobalData_1.GlobalData.IsPlayInEditor && (t = ActorUtils_1
                .ActorUtils.GetEntityByActor(this.Vip), this.OCe.SetActorLabel(
                    "FreezeWaterRenderCapability: " + t?.Id)), this.OCe.D_AddComponentByClass(UE
                .SceneComponent.StaticClass(), !1, void 0, !1)) : ActorSystem_1.ActorSystem.Put(
                "MotorcycleFreezeWaterComponent.CreateFreezeWaterDependency fail", this.OCe))
    }
    get Actor() {
        return this.OCe
    }
    Activate() {
        this.Zcg()
    }
    Deactivate() {
        this.OCe?.IsValid() && ActorSystem_1.ActorSystem.Put("MotorcycleFreezeWaterComponent.OnEnd", this.OCe), this
            .OCe = void 0
    }
    OnWaterDetectedStart() {
        this.OuC = !0
    }
    OnWaterDetectedEnd() {
        this.OuC = !1
    }
    OnWaterDetectedTick(t, e, r) {
        this.OuC ? this.OCe?.D_K2_SetActorLocation(e.ToUeVector(), !1, void 0, !1) : Log_1.Log.CheckWarn() && Log_1
            .Log.Warn("Movement", 72, "FreezeWaterRenderCapability 检查BroadcastWaterDetectedTick逻辑, 未调用Start就开始Tick")
    }
    Zcg() {
        if (this.OCe?.IsValid() && this.Vip?.IsValid()) {
            var t = this.OCe.D_AddComponentByClass(UE.BP_KuroMotorcycleFreezeWaterComponent_C.StaticClass(), !1,
                void 0, !0);
            if (t?.IsValid()) return t.Invoker = this.Vip, this.OCe.FinishAddComponent(t, !1, void 0), t
                .SetRelativeScale3D(new UE.Vector(ICE_MESH_SCALE)), t;
            Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 72,
                "MotorcycleFreezeWaterComponent.AddWaterInteractionComponent: materialComp is invalid")
        }
    }
    static CheckKuroWaterDetectedInterface(t) {
        if (t?.IsValid()) {
            t = t.GetComponentByClass(UE.KuroEnviInteractionComponent.StaticClass());
            if (t?.IsValid() && UE.KuroStaticLibrary.IsImplementInterface(t.GetClass(), UE
                    .KuroWaterDetectedInterface.StaticClass())) return t
        }
    }
}
exports.FreezeWaterRenderCapability = FreezeWaterRenderCapability;
//# sourceMappingURL=FreezeWaterRenderCapability.js.map
