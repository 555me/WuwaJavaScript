"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritEffectPerform = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EffectContext_1 = require("../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SunSpiritBasePerform_1 = require("./SunSpiritBasePerform");
class SunSpiritEffectPerform extends SunSpiritBasePerform_1.SunSpiritBasePerform {
    constructor(t, e) {
        super(t), this.OQm = void 0, this.GQm = 0, this.tat = void 0, this.pMn = Transform_1.Transform.Create(),
            this.Mme = Transform_1.Transform.Create(), this.pMn.Set(e.GetLocation(), e.GetRotation(), e
                .GetScale3D())
    }
    OnInit() {
        return this.tat = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig()
            .FlyingEffectDaPath, this.NQm(this.pMn) && this.VQm()
    }
    OnDestroy() {
        this.HQm("SunSpiritEffectPerform.OnDestroy"), this.jQm("SunSpiritEffectPerform.OnDestroy")
    }
    GetTransform(t) {
        return !!this.OQm?.IsValid() && (t.FromUeTransform(this.OQm.D_GetTransform()), !0)
    }
    GetTransformData(t, e, r) {
        return !!this.OQm?.IsValid() && (t?.FromUeVector(this.OQm.D_K2_GetActorLocation()), e instanceof Quat_1
            .Quat ? e.FromUeQuat(this.OQm.K2_GetActorQuaternion()) : e instanceof Rotator_1.Rotator && e
            .FromUeRotator(this.OQm.K2_GetActorRotation()), r?.FromUeVector(this.OQm.D_GetActorScale3D()), !
            0)
    }
    SetTransform(t) {
        return !!this.OQm?.IsValid() && (this.OQm.D_K2_SetActorTransform(t.ToUeTransform(), !1, void 0, !0), !0)
    }
    SetTransformData(t, e, r) {
        return !!this.OQm?.IsValid() && (t && e && r ? (this.Mme.Set(t, e instanceof Quat_1.Quat ? e : e
                .Quaternion(MathUtils_1.MathUtils.CommonTempQuat), r), this.OQm.D_K2_SetActorTransform(
                this.Mme.ToUeTransform(), !1, void 0, !0)) : t && e ? this.OQm
            .D_K2_SetActorLocationAndRotation(t.ToUeVector(), (e instanceof Quat_1.Quat ? e.Rotator(
                    MathUtils_1.MathUtils.CommonTempRotator) : e)
                .ToUeRotator(), !1, void 0, !0) : (t && this.OQm.D_K2_SetActorLocation(t.ToUeVector(), !1,
                void 0, !0), e instanceof Quat_1.Quat ? this.OQm.K2_SetActorRotation(e.Rotator(
                    MathUtils_1.MathUtils.CommonTempRotator)
                .ToUeRotator(), !1) : e instanceof Rotator_1.Rotator && this.OQm.K2_SetActorRotation(e
                .ToUeRotator(), !1), r && this.OQm.D_SetActorScale3D(r.ToUeVector())), !0)
    }
    NQm(t) {
        if (!this.OQm?.IsValid()) {
            var e = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), t?.ToUeTransform());
            if (!e) return !1;
            e.GetComponentByClass(UE.SceneComponent.StaticClass()) || e.AddComponentByClass(UE.SceneComponent
                    .StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1), t && e
                .D_K2_SetActorTransform(t.ToUeTransform(), !1, void 0, !0), GlobalData_1.GlobalData
                .IsPlayInEditor && e.SetActorLabel(
                    `SunSpiritPerformanceActor_${this.SunSpiritData.SunSpiritId}_${this.SunSpiritData.InstId}_` +
                    this.SunSpiritData.ConfigId), this.OQm = e
        }
        return !0
    }
    jQm(t) {
        this.OQm?.IsValid() && ActorSystem_1.ActorSystem.Put(t, this.OQm), this.OQm = void 0
    }
    VQm() {
        if (!this.OQm?.IsValid()) return !1;
        if (!this.tat || this.tat.length <= 0) return !1;
        this.GQm && EffectSystem_1.EffectSystem.IsValid(this.GQm) || (this.GQm = EffectSystem_1.EffectSystem
            .SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, this
                .tat, "SunSpiritEffectPerform", new EffectContext_1.EffectContext(void 0, this.OQm)));
        var t = EffectSystem_1.EffectSystem.GetEffectActor(this.GQm);
        return !!t && (t.K2_AttachToActor(this.OQm, void 0, 2, 2, 2, !1), !0)
    }
    HQm(t) {
        this.GQm && EffectSystem_1.EffectSystem.IsValid(this.GQm) && EffectSystem_1.EffectSystem.StopEffectById(
            this.GQm, t, !1), this.GQm = 0
    }
}
exports.SunSpiritEffectPerform = SunSpiritEffectPerform;
//# sourceMappingURL=SunSpiritEffectPerform.js.map
