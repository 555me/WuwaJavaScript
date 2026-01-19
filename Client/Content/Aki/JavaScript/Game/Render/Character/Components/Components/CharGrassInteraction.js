"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharGrassInteraction = void 0;
const UE = require("ue"),
    TsBaseCharacter_1 = require("../../../../Character/TsBaseCharacter"),
    GlobalData_1 = require("../../../../GlobalData"),
    TsBaseVehicle_1 = require("../../../../NewWorld/Vehicle/TsBaseVehicle"),
    RenderConfig_1 = require("../../../Config/RenderConfig"),
    CharRenderBase_1 = require("../../Manager/CharRenderBase"),
    refBoneName = new UE.FName("Bip001Head");
class CharGrassInteraction extends CharRenderBase_1.CharRenderBase {
    constructor() {
        super(...arguments), this.GrassInteractionComponent = void 0, this.Enabled = !0, this.IsOnMobile = !1, this.OwnerCapsule = void 0, this.OwnerSkeletal = void 0, this.BaseBias = void 0, this.M4a = 0, this.S4a = !1, this.InteractionDefaultRadius = 70, this.InteractionDefaultBias = new UE.Vector(0, 0, 70)
    }
    E4a() {
        return this.OwnerSkeletal.D_GetSocketTransform(refBoneName, 2).GetLocation().Z
    }
    SetEnabled(t) {
        this.Enabled = t, this.GrassInteractionComponent && (this.GrassInteractionComponent.bEnabled = t)
    }
    SetConfig(t) {
        var e, s;
        t && !this.IsOnMobile && (e = t.植被交互半径, s = t.植被交互相对位置, t = t.启用植被交互, this.UDa(e, s, t))
    }
    UDa(t, e, s) {
        if (!this.IsOnMobile) {
            const i = this.RenderComponent.GetCachedOwner();
            if (i && (i instanceof TsBaseCharacter_1.default || i instanceof TsBaseVehicle_1.default) && (this.OwnerCapsule = i.CapsuleComponent, this.OwnerSkeletal = i.Mesh), this.OwnerCapsule && this.OwnerSkeletal) {
                if (-1 !== this.OwnerSkeletal.GetBoneIndex(refBoneName) && (this.M4a = this.E4a(), this.S4a = !0), this.BaseBias = new UE.Vector(e.X, e.Y, e.Z - this.OwnerCapsule.CapsuleHalfHeight), !this.GrassInteractionComponent) {
                    const i = this.GetRenderingComponent().GetOwner();
                    this.GrassInteractionComponent = i.AddComponentByClass(UE.KuroGrassInteractionSphereComponent.StaticClass(), !1, new UE.Transform(this.BaseBias), !1)
                }
                this.GrassInteractionComponent.Radius = t, this.GrassInteractionComponent.bEnabled = s, this.Enabled = s
            }
        }
    }
    Start() {
        this.IsOnMobile = 0 === UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldFeatureLevel(GlobalData_1.GlobalData.World), this.IsOnMobile || (this.RenderComponent.InteractionConfig ? this.SetConfig(this.RenderComponent.InteractionConfig) : this.UDa(this.InteractionDefaultRadius, this.InteractionDefaultBias, !0)), this.OnInitSuccess()
    }
    Update() {
        var t;
        !this.IsOnMobile && this.GrassInteractionComponent && this.S4a && (t = this.E4a(), this.M4a = .9 * this.M4a + .1 * t, t = t - this.M4a, t = Math.max(-10, t), t = new UE.VectorDouble(this.BaseBias.X, this.BaseBias.Y, this.BaseBias.Z + 3 * t), this.GrassInteractionComponent.D_K2_SetRelativeLocation(t, !1, void 0, !1))
    }
    Destroy() {
        this.GrassInteractionComponent && this.GrassInteractionComponent.GetOwner()?.K2_DestroyComponent(this.GrassInteractionComponent)
    }
    GetStatName() {
        return "CharGrassInteraction"
    }
    GetComponentId() {
        return RenderConfig_1.RenderConfig.IdGrassInteraction
    }
}
exports.CharGrassInteraction = CharGrassInteraction;
//# sourceMappingURL=CharGrassInteraction.js.map