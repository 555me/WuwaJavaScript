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
        super(...arguments), this.GrassInteractionComponent = void 0, this.Enabled = !0, this.IsOnMobile = !1,
            this.OwnerCapsule = void 0, this.OwnerSkeletal = void 0, this.BaseBias = void 0, this.M4a = 0, this
            .S4a = !1, this.InteractionDefaultRadius = 70, this.InteractionDefaultBias = new UE.Vector(0, 0, 70)
    }
    E4a() {
        return this.OwnerSkeletal.D_GetSocketTransform(refBoneName, 2)
            .GetLocation()
            .Z
    }
    SetEnabled(t) {
        this.Enabled = t, this.GrassInteractionComponent && (this.GrassInteractionComponent.bEnabled = t)
    }
    SetConfig(t) {
        var i, s;
        t && !this.IsOnMobile && (i = t.植被交互半径, s = t.植被交互相对位置, t = t.启用植被交互, this.UDa(i, s, t))
    }
    UDa(t, i, s) {
        if (!this.IsOnMobile) {
            const e = this.RenderComponent.GetCachedOwner();
            if (e && (e instanceof TsBaseCharacter_1.default || e instanceof TsBaseVehicle_1.default) && (this
                    .OwnerCapsule = e.CapsuleComponent, this.OwnerSkeletal = e.Mesh), this.OwnerCapsule && this
                .OwnerSkeletal) {
                if (-1 !== this.OwnerSkeletal.GetBoneIndex(refBoneName) && (this.M4a = this.E4a(), this.S4a = !
                        0), this.BaseBias = new UE.Vector(i.X, i.Y, i.Z - this.OwnerCapsule.CapsuleHalfHeight),
                    !this.GrassInteractionComponent) {
                    const e = this.GetRenderingComponent()
                        .GetOwner();
                    this.GrassInteractionComponent = e.AddComponentByClass(UE
                        .KuroGrassInteractionSphereComponent.StaticClass(), !1, new UE.Transform(this
                            .BaseBias), !1)
                }
                this.GrassInteractionComponent.Radius = t, this.GrassInteractionComponent.bEnabled = s, this
                    .Enabled = s, this.UpdateForAimisi()
            }
        }
    }
    Start() {
        this.IsOnMobile = 0 === UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldFeatureLevel(GlobalData_1
            .GlobalData.World), this.IsOnMobile || (this.RenderComponent.InteractionConfig ? this.SetConfig(
            this.RenderComponent.InteractionConfig) : this.UDa(this.InteractionDefaultRadius, this
            .InteractionDefaultBias, !0)), this.OnInitSuccess()
    }
    Update() {
        var t;
        !this.IsOnMobile && this.GrassInteractionComponent && this.S4a && (t = this.E4a(), this.M4a = .9 * this
            .M4a + .1 * t, t = t - this.M4a, t = Math.max(-10, t), t = new UE.VectorDouble(this.BaseBias.X,
                this.BaseBias.Y, this.BaseBias.Z + 3 * t), this.GrassInteractionComponent
            .D_K2_SetRelativeLocation(t, !1, void 0, !1))
    }
    PostBodyInfoRuntimeInit(t) {
        this.UpdateForAimisi()
    }
    UpdateForAimisi() {
        var t;
        this.GrassInteractionComponent && (t = this.OwnerSkeletal?.SkeletalMesh) && ("R2T1AimisiGDMd10011" === t
            .GetName() ? (this.GrassInteractionComponent.Radius = 150, this.M4a = this.E4a(), this
                .BaseBias = new UE.Vector(0, 0, -7)) : "R2T1AimisiMd10011" === t.GetName() && (this
                .GrassInteractionComponent.Radius = 70, this.M4a = this.E4a(), this.OwnerCapsule
                .CapsuleHalfHeight = 77, this.BaseBias = new UE.Vector(0, 0, -7)))
    }
    Destroy() {
        this.GrassInteractionComponent && this.GrassInteractionComponent.GetOwner()
            ?.K2_DestroyComponent(this.GrassInteractionComponent)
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
