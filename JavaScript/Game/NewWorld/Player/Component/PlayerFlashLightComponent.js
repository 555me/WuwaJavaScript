"use strict";
var __decorate = this && this.__decorate || function (t, i, s, h) {
    var e, r = arguments.length,
        o = r < 3 ? i : null === h ? h = Object.getOwnPropertyDescriptor(i, s) : h;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, s, h);
    else
        for (var a = t.length - 1; 0 <= a; a--)(e = t[a]) && (o = (r < 3 ? e(o) : 3 < r ? e(i, s, o) : e(i, s)) ||
            o);
    return 3 < r && o && Object.defineProperty(i, s, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlayerFlashLightComponent = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    FLASH_LIGHT_CONFIG_PATH = "/Game/Aki/Character/Role/Common/Data/DA/DA_FlashLightCommon.DA_FlashLightCommon",
    INVALID_PITCH_RAD = 360;
class FlashLightConfig {
    constructor() {
        this.RelativeTrans = Transform_1.Transform.Create(), this.Intensity = 0, this.AttenuationRadius = 0, this
            .InnerConeAngle = 0, this.OuterConeAngle = 0, this.SpecularScale = 0, this.LightFalloffExponent = 0,
            this.VolumetricScatteringIntensity = 0, this.LightColor = new UE.LinearColor, this
            .ToonPointLightFallOff = 0, this.ToonDistanceBlendIntensity = 0, this.ToonIntensity = 0, this
            .ToonLightingPriority = 0, this.ToonShadowColorIntensity = 0, this.ToonRealTimeShadowIntensity = 0, this
            .LightToonColor = new UE.LinearColor, this.IESTexture = void 0, this.IsUseCameraPitch = !1, this
            .IsUsePitchLerp = !1, this.MinTurnSpeed = 0, this.MaxTurnSpeed = 0, this.LerpBeginDeg = 0, this
            .LerpPow = 0, this.LerpCurve = void 0
    }
    Init(t) {
        this.RelativeTrans.FromUeTransform(t.RelativeTrans), this.Intensity = t.Intensity, this.AttenuationRadius =
            t.AttenuationRadius, this.InnerConeAngle = t.InnerConeAngle, this.OuterConeAngle = t.OuterConeAngle,
            this.SpecularScale = t.SpecularScale, this.LightFalloffExponent = t.LightFalloffExponent, this
            .VolumetricScatteringIntensity = t.VolumetricScatteringIntensity, this.LightColor = t.LightColor, this
            .ToonRealTimeShadowIntensity = t.ToonRealTimeShadowIntensity, this.ToonPointLightFallOff = t
            .ToonPointLightFallOff, this.ToonDistanceBlendIntensity = t.ToonDistanceBlendIntensity, this
            .ToonIntensity = t.ToonIntensity, this.ToonLightingPriority = t.ToonLightingPriority, this
            .ToonShadowColorIntensity = t.ToonShadowColorIntensity, this.LightToonColor = t.LightToonColor, this
            .IESTexture = t.IESTexture, this.IsUseCameraPitch = t.UseCameraPitch, this.IsUsePitchLerp = t
            .UsePitchLerp, this.MinTurnSpeed = t.MinTurnSpeed, this.MaxTurnSpeed = t.MaxTurnSpeed, this
            .LerpBeginDeg = t.LerpBeginDeg, this.LerpPow = t.LerpPow, this.LerpCurve = t.LerpCurve
    }
    IsValid() {
        return !(this.Intensity < 0 || this.AttenuationRadius < 0 || this.MaxTurnSpeed < this.MinTurnSpeed || this
            .MinTurnSpeed <= 0 || this.OuterConeAngle < this.InnerConeAngle || this.InnerConeAngle <= 0 || this
            .IsUsePitchLerp && !this.LerpCurve && !this.LerpPow)
    }
    GetLerpDegAlpha(t) {
        t = MathUtils_1.MathUtils.Clamp(t, 0, 1);
        return this.LerpCurve?.IsValid() ? MathUtils_1.MathUtils.Clamp(this.LerpCurve.GetFloatValue(t), 0, 1) : Math
            .pow(t, this.LerpPow)
    }
}
let PlayerFlashLightComponent = class PlayerFlashLightComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.TagComp = void 0, this.sxr = void 0, this.tWC = void 0, this.Config = void 0,
            this.FlashLightActor = void 0, this.IsEnabled = !1, this.LastPitchRad = INVALID_PITCH_RAD, this
            .TmpVector1 = Vector_1.Vector.Create(), this.TmpVector2 = Vector_1.Vector.Create(), this
            .TmpRotator = Rotator_1.Rotator.Create(), this.TmpTrans1 = Transform_1.Transform.Create(), this
            .TmpTrans2 = Transform_1.Transform.Create(), this.TmpQuat1 = Quat_1.Quat.Create(), this.TmpQuat2 =
            Quat_1.Quat.Create(), this.OnClearWorld = () => {
                this.IsEnabled && this.FlashLightActor && (ActorSystem_1.ActorSystem.Put(
                    "FlashLightComp.OnClearWorld", this.FlashLightActor), this.FlashLightActor = void 0)
            }, this.OnWorldDone = () => {
                this.IsEnabled && (this.FlashLightActor && (ActorSystem_1.ActorSystem.Put(
                        "FlashLightComp.OnWorldDone", this.FlashLightActor), this.FlashLightActor =
                    void 0), this.InitFlashLightParams(this.Config))
            }
    }
    OnStart() {
        return this.TagComp = this.Entity.CheckGetComponent(216), this.sxr = this.Disable("OnStart"), this.tWC =
            this.TagComp.ListenForTagAddOrRemove(-1745505476, (t, i) => {
                this.EnableFlashLight(i)
            }), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ClearWorld, this.OnClearWorld),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.OnWorldDone), !0
    }
    OnTick(t) {
        this.IsEnabled && this.UpdateFlashLightTransform(t * MathUtils_1.MathUtils.MillisecondToSecond)
    }
    OnEnd() {
        return this.tWC?.EndTask(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ClearWorld, this
            .OnClearWorld), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this
            .OnWorldDone), !0
    }
    OnEnable() {
        this.EnableFlashLight(!0)
    }
    OnDisable(t) {
        this.EnableFlashLight(!1)
    }
    EnableFlashLight(t) {
        this.IsEnabled !== t && ((this.IsEnabled = t) && this.sxr ? (this.LoadAndInitFlashLightActor(), this
            .Enable(this.sxr, "EnableFlashLight"), this.sxr = void 0) : t || this.sxr || (ActorSystem_1
            .ActorSystem.Put("DisableFlashLight", this.FlashLightActor), this.FlashLightActor = void 0,
            this.sxr = this.Disable("DisableFlashLight")))
    }
    LoadAndInitFlashLightActor() {
        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_FlashLightConfig_C", () => {
            ResourceSystem_1.ResourceSystem.LoadAsync(FLASH_LIGHT_CONFIG_PATH, UE.BP_FlashLightConfig_C,
                t => {
                    var i;
                    t?.IsValid() && this.IsEnabled && ((i = new FlashLightConfig)
                        .Init(t), i.IsValid()) && this.InitFlashLightParams(i)
                })
        })
    }
    async InitFlashLightParams(t) {
        var i;
        await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, this.IsEnabled && ((i =
                ActorSystem_1.ActorSystem.Get(UE.SpotLight.StaticClass(), MathUtils_1.MathUtils
                    .DefaultTransformDouble))
            .SpotLightComponent.SetMobility(2), i.SpotLightComponent.SetIntensity(t.Intensity), i
            .SpotLightComponent.SetAttenuationRadius(t.AttenuationRadius), i.SpotLightComponent
            .SetInnerConeAngle(t.InnerConeAngle), i.SpotLightComponent.SetOuterConeAngle(t.OuterConeAngle),
            i.SpotLightComponent.SetSpecularScale(t.SpecularScale), i.SpotLightComponent
            .SetLightFalloffExponent(t.LightFalloffExponent), i.SpotLightComponent
            .SetVolumetricScatteringIntensity(t.VolumetricScatteringIntensity), i.SpotLightComponent
            .SetLightColor(t.LightColor), i.SpotLightComponent.SetToonPointLightFallOff(t
                .ToonPointLightFallOff), i.SpotLightComponent.SetToonDistanceBlendIntensity(t
                .ToonDistanceBlendIntensity), i.SpotLightComponent.SetToonIntensity(t.ToonIntensity), i
            .SpotLightComponent.SetLightToonColor(t.LightToonColor), i.SpotLightComponent
            .SetToonShadowColorIntensity(t.ToonShadowColorIntensity), i.SpotLightComponent
            .SetToonRealTimeShadowIntensity(t.ToonRealTimeShadowIntensity), i.SpotLightComponent
            .SetToonLightingPriority(t.ToonLightingPriority), i.SpotLightComponent.SetIESTexture(t
                .IESTexture), i.SpotLightComponent.SetLightQualityType(3), this.Config = t, this
            .LastPitchRad = INVALID_PITCH_RAD, this.FlashLightActor = i, this.UpdateFlashLightTransform(0))
    }
    UpdateFlashLightTransform(i) {
        var s = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        if (s && this.Config?.IsValid() && this.FlashLightActor?.IsValid()) {
            var s = s.GetComponent(1),
                h = (this.TmpTrans1.FromUeTransform(s.ActorTransform), this.Config.RelativeTrans
                    .ComposeTransforms(this.TmpTrans1, this.TmpTrans2), this.TmpTrans1.Reset(), this.TmpTrans1
                    .SetLocation(this.TmpTrans2.GetLocation()), this.TmpVector1.DeepCopy(s.ActorForwardProxy),
                    GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(s, this.TmpVector1),
                    GravityUtils_1.GravityUtils.GetBaseQuatInGravityForActor(s, this.TmpQuat1), this.TmpQuat1
                    .Inverse(this.TmpQuat2), this.TmpQuat2.RotateVector(this.TmpVector1, this.TmpVector2), this
                    .TmpVector2.GetSafeNormal(this.TmpVector1), this.TmpVector1.HeadingAngle());
            let t = Math.PI / 2;
            this.Config.IsUseCameraPitch && (ControllerHolder_1.ControllerHolder.CameraController
                    .GetCameraRotation(this.TmpRotator), this.TmpRotator.Vector(this.TmpVector1), s =
                    GravityUtils_1.GravityUtils.GetZnInGravityForActor(s, this.TmpVector1), s = Math.acos(
                        MathUtils_1.MathUtils.Clamp(s, -1, 1)), t = s, this.Config.IsUsePitchLerp) && this
                .LastPitchRad !== INVALID_PITCH_RAD && 0 < i && (e = Math.abs(s - this.LastPitchRad) *
                    MathUtils_1.MathUtils.RadToDeg, e = this.Config.GetLerpDegAlpha(MathUtils_1.MathUtils.Clamp(
                        e / this.Config.LerpBeginDeg, 0, 1)), e = MathUtils_1.MathUtils.Lerp(this.Config
                        .MinTurnSpeed, this.Config.MaxTurnSpeed, e) * MathUtils_1.MathUtils.DegToRad, t =
                    MathUtils_1.MathUtils.InterpConstantTo(this.LastPitchRad, s, i, e));
            var s = Math.cos(h) * Math.sin(t),
                i = Math.sin(h) * Math.sin(t),
                e = Math.cos(t);
            this.TmpVector1.Set(s, i, e), this.TmpVector1.Rotation(this.TmpRotator), this.TmpQuat1.Multiply(this
                    .TmpRotator.Quaternion(), this.TmpQuat2), this.TmpTrans1.SetRotation(this.TmpQuat2), this
                .FlashLightActor.D_K2_SetActorTransform(this.TmpTrans1.ToUeTransform(), !1, void 0, !1), this
                .LastPitchRad = t
        }
    }
};
PlayerFlashLightComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(367)], PlayerFlashLightComponent),
    exports.PlayerFlashLightComponent = PlayerFlashLightComponent;
//# sourceMappingURL=PlayerFlashLightComponent.js.map
