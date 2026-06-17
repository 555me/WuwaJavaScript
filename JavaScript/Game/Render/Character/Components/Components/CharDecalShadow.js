"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharDecalShadow = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    RenderConfig_1 = require("../../../Config/RenderConfig"),
    RenderDataManager_1 = require("../../../Data/RenderDataManager"),
    CharRenderBase_1 = require("../../Manager/CharRenderBase"),
    materialParameterNameOpacity = new UE.FName("Opacity");
class CharDecalShadow extends CharRenderBase_1.CharRenderBase {
        constructor() {
            super(...arguments), this.Grm = !0, this.Frm = !1, this.Nrm = !0, this.thr = void 0, this.Lo = void 0,
                this.ihr = new Map, this.ohr = void 0, this.rhr = void 0, this.nhr = void 0, this.shr = 1
        }
        static OnSetDecalShadowEnabled(e) {
            if (0 < e)
                for (const t of CharDecalShadow.hhr) t.EnableDecalShadow();
            else
                for (const i of CharDecalShadow.hhr) i.DisableDecalShadow()
        }
        Start() {
            this.thr = this.GetRenderingComponent()
                .GetOwner(), this.Lo = this.GetRenderingComponent()
                .DecalShadowConfig, this.Lo || (this.Lo = RenderDataManager_1.RenderDataManager.Get()
                    .GetGlobalDecalShadowConfig()), this.Lo && (this.lhr(), CharDecalShadow.hhr.add(this),
                    CharDecalShadow._hr || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                            .SetDecalShadowEnabled, CharDecalShadow.OnSetDecalShadowEnabled), CharDecalShadow
                        ._hr = !0), this.OnInitSuccess())
        }
        Destroy() {
            this.ohr?.K2_DestroyActor(), CharDecalShadow.hhr.delete(this)
        }
        lhr() {
            var t = this.thr.K2_GetComponentsByClass(UE.PrimitiveComponent.StaticClass()),
                i = t.Num();
            for (let e = 0; e < i; e++) {
                var h = t.Get(e);
                h.CastShadow && this.ihr.set(h.GetName(), h)
            }
        }
        AddPrimitiveComponent(e, t) {
            t.CastShadow && (this.RemovePrimitiveComponent(e), this.ihr.set(e, t), this.Nrm || (t.CastShadow = !1))
        }
        RemovePrimitiveComponent(e) {
            var t = this.ihr.get(e);
            t && (t.CastShadow = !0, this.ihr.delete(e))
        }
        EnableDecalShadow() {
            this.Frm || this.Lo && (this.Frm = !0, this.Grm) && this.UpdateDecalShadow(!0)
        }
        DisableDecalShadow() {
            this.Frm && (this.Frm = !1, this.Grm) && this.UpdateDecalShadow(!1)
        }
        UpdateDecalShadow(e) {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderCharacter", 25,
                    "CharDecalShadow UpdateDecalShadow", ["visible", e], ["name", this.GetRenderingComponent()
                        ?.GetCachedOwnerName()
                    ]), e) {
                e = this.Lo;
                if (!e) return;
                var t = this.thr,
                    i = t.GetComponentByClass(UE.CapsuleComponent.StaticClass());
                if (!i) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Render", 25, "Decal Shadow找不到胶囊体", [
                    "Actor: ", t.GetName()
                ]));
                this.ohr ? (this.rhr.SetVisibility(!0), Info_1.Info.IsGameRunning() || this.uhr(e, i.CapsuleRadius,
                    i.CapsuleHalfHeight)) : (this.ohr = ActorSystem_1.ActorSystem.Spawn(UE.Actor.StaticClass(),
                        void 0, this.thr), this.rhr = this.ohr.AddComponentByClass(UE.DecalComponent
                        .StaticClass(), !1, void 0, !1), ControllerHolder_1.ControllerHolder
                    .AttachToActorController.AttachToActor(this.ohr, this.thr, 2,
                        "CharDecalShadow.EnableDecalShadow", void 0, 0, 0, 0, !1), this.ohr.K2_SetActorRotation(
                        UE.Rotator.MakeFromEuler(new UE.Vector(0, -90, 0)), !0), this.ohr
                    .D_K2_SetActorRelativeLocation(new UE.VectorDouble(0, 0, -i.CapsuleHalfHeight), !1, void 0,
                        !0), this.uhr(e, i.CapsuleRadius, i.CapsuleHalfHeight))
            } else this.rhr?.SetVisibility(!1);
            this.SetDecalShadowOpacity(this.shr)
        }
        EnableRealTimeShadow() {
            this.Nrm || (this.Nrm = !0, this.Grm && this.UpdateRealTimeShadow(!0))
        }
        DisableRealTimeShadow() {
            this.Nrm && (this.Nrm = !1, this.Grm) && this.UpdateRealTimeShadow(!1)
        }
        UpdateRealTimeShadow(e) {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderCharacter", 25,
                    "CharDecalShadow UpdateRealTimeShadow", ["visible", e], ["name", this.GetRenderingComponent()
                        ?.GetCachedOwnerName()
                    ]), e) {
                for (const t of this.ihr.values()) t.SetCastShadow(!0), t.ForceCastShadowInRayTracing = !0;
                e = this.GetRenderingComponent()
                    .GetComponent(RenderConfig_1.RenderConfig.IdBodyEffect);
                e && e.SetCastShadow(!0)
            } else {
                for (const i of this.ihr.values()) i.SetCastShadow(!1), i.ForceCastShadowInRayTracing = !1;
                e = this.GetRenderingComponent()
                    .GetComponent(RenderConfig_1.RenderConfig.IdBodyEffect);
                e && e.SetCastShadow(!1)
            }
            this.SetRealTimeShadowOpacity(this.shr)
        }
        DisableAllShadow() {
            this.DisableDecalShadow(), this.DisableRealTimeShadow()
        }
        SetShouldCastShadow(e) {
            e !== this.Grm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("RenderCharacter", 25,
                    "CharDecalShadow SetShouldCastShadow", ["castShadow", e], ["name", this
                        .GetRenderingComponent()
                        ?.GetCachedOwnerName()
                    ]), (this.Grm = e) ? (this.UpdateDecalShadow(this.Frm), this.UpdateRealTimeShadow(this
                .Nrm)) : (this.UpdateDecalShadow(!1), this.UpdateRealTimeShadow(!1)))
        }
        SetDecalShadowOpacity(e) {
            this.shr = e, this.rhr && this.Frm && this.Grm && (e < MathUtils_1.MathUtils.KindaSmallNumber ? this.rhr
                .SetVisibility(!1) : (this.rhr.SetVisibility(!0), this.nhr.SetScalarParameterValue(
                    materialParameterNameOpacity, e)))
        }
        SetRealTimeShadowOpacity(e) {
            if (this.shr = e, this.Nrm && 3 === this.GetRenderingComponent()
                .RenderType && this.Grm) {
                var t = e > CharDecalShadow.chr;
                for (const i of this.ihr.values()) i.SetCastShadow(t), i.ForceCastShadowInRayTracing = t
            }
        }
        uhr(e, t, i) {
            var h;
            this.rhr && (this.rhr.ZFadingFactor = e.ZDistanceFadeFactor, this.rhr.ZFadingPower = e
                .ZDistanceFadePower, this.nhr = UE.KismetMaterialLibrary.CreateDynamicMaterialInstance(this.rhr,
                    e.DecalShadowMaterial), this.rhr.SetDecalMaterial(this.nhr), h = 25 * e.DecalBoxScaleHori,
                i = i * e.DecalBoxScaleVerti, this.rhr.D_SetWorldScale3D(new UE.VectorDouble(i, h, h)))
        }
        GetStatName() {
            return "CharDecalShadow"
        }
        GetComponentId() {
            return RenderConfig_1.RenderConfig.IdDecalShadow
        }
    }(exports.CharDecalShadow = CharDecalShadow)
    ._hr = !1, CharDecalShadow.hhr = new Set, CharDecalShadow.chr = .2;
//# sourceMappingURL=CharDecalShadow.js.map
