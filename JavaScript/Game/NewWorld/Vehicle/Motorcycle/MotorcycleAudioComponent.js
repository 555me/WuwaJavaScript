"use strict";
var MotorcycleAudioComponent_1, __decorate = this && this.__decorate || function (t, i, o, s) {
    var e, r = arguments.length,
        _ = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, o) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) _ = Reflect.decorate(t, i, o, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(e = t[h]) && (_ = (r < 3 ? e(_) : 3 < r ? e(i, o, _) : e(i, o)) ||
            _);
    return 3 < r && _ && Object.defineProperty(i, o, _), _
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleAudioComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Time_1 = require("../../../../Core/Common/Time"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FormationAttributeController_1 = require("../../../Module/Abilities/FormationAttributeController"),
    AudioUtils_1 = require("../../../Utils/AudioUtils"),
    VehicleAudioComponent_1 = require("../Common/VehicleAudioComponent"),
    MATERIAL_ID_WAT = 6,
    MATERIAL_ID_SHR = 14,
    SPEED_TOLERANCE = 20,
    ACC_CHANGE_TOLERANCE = 10,
    STRENGTH_TOLERANCE = 5,
    MS_TO_SECOND = .001,
    IN_AIR_MAX_DURATION = 10,
    LEAVE_MOTOR_TIME = 200,
    HANG_CHANGE_SPEED_TOLERANCE = 25,
    HANG_AUDIO_INTERVAL_TIME = 100;
let MotorcycleAudioComponent = MotorcycleAudioComponent_1 =
    class MotorcycleAudioComponent extends VehicleAudioComponent_1.VehicleAudioComponent {
        constructor() {
            super(...arguments), this.cz = Vector_1.Vector.Create(), this.Gtg = Vector_1.Vector.Create(), this.osg =
                0, this.Khg = Vector_1.Vector.Create(), this.ssg = 0, this.Xhg = Vector_1.Vector.Create(), this
                .Gce = void 0, this.Lie = void 0, this.Ikg = void 0, this.Ftg = new Map, this.AYg = void 0, this
                .bkg = "DirtSurface", this.wXg = new Map, this.Ntg = !1, this.OnVehicleBeenEntered = t => {
                    t.IsNpcPassenger() && ModelManager_1.ModelManager.GameAudioModel?.CheckMotorState() &&
                        ModelManager_1.ModelManager.GameAudioModel.PlayMotorPlotAudio(IAction_1
                            .EGondolaVoiceTriggeredType.InviteRole), t.IsRolePassenger(!0) && (this.Ntg = !0, this
                            .Vtg("play_sfx_motor_engine"), this.Htg(), this.pYf = FormationAttributeController_1
                            .FormationAttributeController.GetValue(14), this.vYf = FormationAttributeController_1
                            .FormationAttributeController.GetMax(14), this.yYf(this.pYf, this.vYf))
                }, this.OnVehicleBeenLeaved = t => {
                    t.IsRolePassenger(!0) && (this.Ntg = !1, this.Htg(!0), this.jtg())
                }, this.$tg = !1, this.pYf = 0, this.vYf = 0, this.Pni = (t, i, o) => {
                    Math.abs(i - this.pYf) < STRENGTH_TOLERANCE && 0 !== i || (i < STRENGTH_TOLERANCE ? this.pYf =
                        0 : this.pYf = i, this.yYf(this.pYf, this.vYf))
                }, this.bni = (t, i, o) => {
                    this.vYf = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                        "[MotorAudio] OnStrengthMaxChanged", ["MaxStrength", i])
                }, this.Wtg = 0, this.Qtg = 0, this.Ktg = (t, i) => {
                    !this.ActorComp || Math.abs(this.Wtg - this.SYf) < SPEED_TOLERANCE || (this.Wtg = this.SYf, this
                        .cz.DeepCopy(i.Normal), this.Qtg = Math.abs(this.Gtg.DotProduct(this.cz)), AudioSystem_1
                        .AudioSystem.SetRtpcValue("motor_crash_strength", this.Qtg, {
                            Actor: this.ActorComp.Owner
                        }), AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_crash", this.ActorComp.Owner),
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] MotorOnHit", [
                            "LastMotorOnHitStrength", this.Qtg
                        ], ["LastMotorSpeed", this.Wtg]))
                }, this.Xtg = (t, i) => {
                    i ? this.Vtg("play_sfx_motor_drift") : this.Vtg("play_sfx_motor_drift", !0)
                }, this.c_p = (t, i) => {
                    this.ActorComp && (-1809415382 === t ? this.Vtg("play_sfx_motor_gliding_loop", !i) : (this.Vtg(
                            "play_sfx_motor_gliding_nos_loop", !i), i ? AudioSystem_1.AudioSystem.PostEvent(
                            "play_sfx_motor_gliding_nos_start", this.ActorComp.Owner) : AudioSystem_1
                        .AudioSystem.PostEvent("play_sfx_motor_gliding_nos_end", this.ActorComp.Owner)))
                }, this.Mvg = (t, i) => {
                    this.Evg(i)
                }, this.Ytg = 0, this.lzf = 6, this._zf = (t, i) => {
                    var o, s;
                    this.ActorComp && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                            "[MotorAudio] MotorSubStateModeChange", ["newValue", t]), o = this.d_p(i), s = this
                        .d_p(t), !o && s && (this.Ytg = 0, AudioSystem_1.AudioSystem.PostEvent(
                            "play_sfx_motor_takeoff", this.ActorComp.Owner), Log_1.Log.CheckDebug()) && Log_1
                        .Log.Debug("Audio", 42, "[MotorAudio] 滞空音效", ["newValue", t]), o && !s && (this.Ytg = 0,
                            AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_touchdown", this.ActorComp
                                .Owner), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42,
                            "[MotorAudio] 滞空后落地音效", ["newValue", t]), 4 === t && this.Vtg(
                            "play_sfx_motor_burnout"), 4 === i && this.Vtg("play_sfx_motor_burnout", !0), this
                        .lzf = t)
                }, this.SYf = 0, this.ztg = 0, this.Kxg = !1, this.Xxg = !1, this.hsg = 0
        }
        get Tkg() {
            return this.AYg || (this.AYg = new UE.HitResult), this.AYg
        }
        set Tkg(t) {
            this.AYg = t
        }
        OnStart() {
            return this.Gce = this.Entity.GetComponent(269), this.Lie = this.Entity.GetComponent(221), this.Ikg =
                this.Entity.GetComponent(270), this.osg = this.Gce?.VehicleMovement?.MotorFrontWheelHang.GPerCm ??
                .07, this.ssg = this.Gce?.VehicleMovement?.MotorBackWheelHang.GPerCm ?? .07, !0
        }
        OnTick(t) {
            var i;
            this.Gce && this.Ntg && (i = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp
                .ActorForwardProxy) < 0 ? -1 : 1, i = this.Gce.Speed * i, this.lsg(t), this.Rkg(), this.TYf(
                t, i), this.bVf(t, i), this.Jtg(t))
        }
        OnEnd() {
            return !0
        }
        Htg(t = !1) {
            t || this.$tg ? t && this.$tg && (this.$tg = !1, this.Lie?.RemoveTagAddOrRemoveListener(312204375, this
                    .Xtg), this.Lie?.RemoveTagAddOrRemoveListener(-595765206, this.Mvg), this.Lie
                ?.RemoveTagAddOrRemoveListener(-1809415382, this.c_p), this.Lie?.RemoveTagAddOrRemoveListener(-
                    605460490, this.c_p), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1
                    .EEventName.MotorOnHit, this.Ktg), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.MotorSubStateModeChange, this._zf), FormationAttributeController_1
                .FormationAttributeController.RemoveValueListener(14, this.Pni), FormationAttributeController_1
                .FormationAttributeController.RemoveValueListener(14, this.bni)) : (this.$tg = !0, this.Lie
                ?.AddTagAddOrRemoveListener(312204375, this.Xtg), this.Lie?.AddTagAddOrRemoveListener(-
                    595765206, this.Mvg), this.Lie?.AddTagAddOrRemoveListener(-1809415382, this.c_p), this.Lie
                ?.AddTagAddOrRemoveListener(-605460490, this.c_p), EventSystem_1.EventSystem.AddWithTarget(this
                    .Entity, EventDefine_1.EEventName.MotorOnHit, this.Ktg), EventSystem_1.EventSystem
                .AddWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange, this._zf),
                FormationAttributeController_1.FormationAttributeController.AddValueListener(14, this.Pni),
                FormationAttributeController_1.FormationAttributeController.AddMaxListener(14, this.bni))
        }
        jtg() {
            this.ActorComp && (AudioSystem_1.AudioSystem.SetRtpcValue("motor_speed", 0, {
                Actor: this.ActorComp.Owner,
                TransitionDuration: LEAVE_MOTOR_TIME
            }), AudioSystem_1.AudioSystem.SetRtpcValue("motor_nos_energe", 0, {
                Actor: this.ActorComp.Owner,
                TransitionDuration: LEAVE_MOTOR_TIME
            }), AudioSystem_1.AudioSystem.SetRtpcValue("motor_nos_energe_percent", 0, {
                Actor: this.ActorComp.Owner,
                TransitionDuration: LEAVE_MOTOR_TIME
            }), AudioSystem_1.AudioSystem.SetRtpcValue("motor_engine_speed", 0, {
                Actor: this.ActorComp.Owner,
                TransitionDuration: LEAVE_MOTOR_TIME
            }), AudioSystem_1.AudioSystem.SetRtpcValue("motor_crash_strength", 0, {
                Actor: this.ActorComp.Owner,
                TransitionDuration: LEAVE_MOTOR_TIME
            }), AudioSystem_1.AudioSystem.SetRtpcValue("motor_air_land_time_seconds", 0, {
                Actor: this.ActorComp.Owner,
                TransitionDuration: LEAVE_MOTOR_TIME
            }), this.Vtg("play_sfx_motor_nos", !0), this.Vtg("play_sfx_motor_engine", !0), this.Vtg(
                "play_sfx_motor_wheel", !0), this.Vtg("play_sfx_motor_burnout", !0), this.Vtg(
                "play_sfx_motor_drift", !0), this.Vtg("play_sfx_motor_gliding_loop", !0), this.Vtg(
                "play_sfx_motor_gliding_nos_loop", !0))
        }
        yYf(t, i) {
            !this.ActorComp || i < t || (AudioSystem_1.AudioSystem.SetRtpcValue("motor_nos_energe", t, {
                Actor: this.ActorComp.Owner
            }), t = t / i, AudioSystem_1.AudioSystem.SetRtpcValue("motor_nos_energe_percent", t, {
                Actor: this.ActorComp.Owner
            }))
        }
        Jtg(t) {
            var i;
            this.ActorComp && (i = MathUtils_1.MathUtils.Clamp(this.Ytg + t * (this.d_p(this.lzf) ? 1 : -1) *
                MS_TO_SECOND, -IN_AIR_MAX_DURATION, IN_AIR_MAX_DURATION), this.Ytg !== i) && (this.Ytg = i,
                AudioSystem_1.AudioSystem.SetRtpcValue("motor_air_land_time_seconds", this.Ytg, {
                    Actor: this.ActorComp.Owner,
                    TransitionDuration: t
                }))
        }
        bVf(t, i) {
            !this.ActorComp?.Owner || 0 === i && 0 === this.SYf || Math.abs(this.SYf - i) < SPEED_TOLERANCE && 0 !==
                this.SYf || (this.SYf = i, this.Gtg.DeepCopy(this.ActorComp.ActorVelocityProxy), AudioSystem_1
                    .AudioSystem.SetRtpcValue("motor_speed", i, {
                        Actor: this.ActorComp.Owner,
                        TransitionDuration: t
                    }), Math.abs(i) < SPEED_TOLERANCE || this.d_p(this.lzf) ? this.Vtg("play_sfx_motor_wheel", !0) :
                    this.Vtg("play_sfx_motor_wheel"))
        }
        TYf(t, i) {
            var o, s, e, r = this.Gce?.VehicleMovement;
            this.ActorComp?.Owner && r && (o = r.GetCurrentMotorPower(), s = r.MotorAccelConfig.PowerAccel.ToMax,
                r = r.MotorAccelConfig.PowerAccel.ToMax, e = this.d_p(this.lzf) ? 1.6 : 1, i = MathUtils_1
                .MathUtils.Clamp(Math.abs(i) / r, 0, 1), 0 === (r = MathUtils_1.MathUtils.Clamp(-2500 * i * (i -
                    2) + o / s * 3e3 * e, 0, 6e3)) && 0 === this.ztg || Math.abs(this.ztg - r) <
                ACC_CHANGE_TOLERANCE && 0 !== this.ztg || (this.ztg = r, AudioSystem_1.AudioSystem.SetRtpcValue(
                    "motor_engine_speed", r, {
                        Actor: this.ActorComp.Owner,
                        TransitionDuration: t
                    })))
        }
        Evg(t) {
            this.ActorComp?.Owner && (t ? (AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_nos_start", this
                .ActorComp.Owner), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                "[MotorAudio] 氮气加速开始"), this.Vtg("play_sfx_motor_nos")) : (this.Vtg("play_sfx_motor_nos", !
                0), this.Gce.BackBraking ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                "[MotorAudio] 氮气加速刹停") : (AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_nos_end",
                this.ActorComp.Owner), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                "[MotorAudio] 氮气加速停止"))))
        }
        MotorNitroAccelerationFailure(t, i, o) {
            this.ActorComp?.Owner && (t && (this.Xxg !== i || !this.Kxg && o) && (AudioSystem_1.AudioSystem
                    .PostEvent("play_sfx_motor_nos_failed", this.ActorComp.Owner), Log_1.Log.CheckDebug()) &&
                Log_1.Log.Debug("Audio", 42, "[MotorAudio] 氮气加速失败"), this.Kxg = o, this.Xxg = i)
        }
        lsg(t) {
            var i;
            this.ActorComp && this.Gce?.VehicleMovement && (this.cz.FromUeVector(this.Gce.VehicleMovement
                        .GetCurrentMotorFrontPulling()), i = this.Khg.SubtractionEqual(this.cz)
                    .Size() * this.osg / (t * MS_TO_SECOND), this.Khg.DeepCopy(this.cz), this.cz.FromUeVector(this
                        .Gce.VehicleMovement.GetCurrentMotorRearPulling()), t = this.Xhg.SubtractionEqual(this.cz)
                    .Size() * this.ssg / (t * MS_TO_SECOND), this.Xhg.DeepCopy(this.cz), i >
                    HANG_CHANGE_SPEED_TOLERANCE || t > HANG_CHANGE_SPEED_TOLERANCE) && Time_1.Time.Now - this.hsg >
                HANG_AUDIO_INTERVAL_TIME && (this.hsg = Time_1.Time.Now, AudioSystem_1.AudioSystem.PostEvent(
                    "play_sfx_motor_suspension", this.ActorComp.Owner))
        }
        Vtg(t, i = !1) {
            var o;
            this.ActorComp && (o = this.Ftg.has(t), i || o ? i && o && (i = this.Ftg.get(t), AudioSystem_1
                    .AudioSystem.ExecuteAction(i, 0), this.Ftg.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log
                .Debug("Audio", 42, "[MotorAudio] 停止音效", ["类型", this.Ztg(t)]) : (o = this.wXg.get(t) ?? t, i =
                    AudioSystem_1.AudioSystem.PostEvent(o, this.ActorComp.Owner), this.Ftg.set(t, i), Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] 播放音效", ["类型", this.Ztg(t)])))
        }
        Ztg(t) {
            switch (t) {
                case "play_sfx_motor_wheel":
                    return "轮胎音效";
                case "play_sfx_motor_burnout":
                    return "烧胎音效";
                case "play_sfx_motor_drift":
                    return "漂移音效";
                case "play_sfx_motor_engine":
                    return "引擎音效";
                case "play_sfx_motor_nos":
                    return "氮气音效";
                case "play_sfx_motor_gliding_loop":
                    return "翱翔音效";
                case "play_sfx_motor_gliding_nos_loop":
                    return "翱翔冲刺音效"
            }
            return "未知音效"
        }
        Rkg() {
            var t;
            this.ActorComp?.Owner && (MotorcycleAudioComponent_1.Lkg.Start(), t = this.wkg(), this.bkg !== t && (
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                        "[MotorAudio] UpdateMotorWheelTexture", ["last", this.bkg], ["now", t]), this.bkg = t,
                    AudioSystem_1.AudioSystem.SetSwitch("motor_wheel_texture", t, this.ActorComp.Owner)),
                MotorcycleAudioComponent_1.Lkg.Stop())
        }
        wkg() {
            var t = this.ActorComp?.Actor;
            if (!this.Gce?.VehicleMovement || !t) return "DirtSurface";
            if (this.d_p(this.lzf)) return this.bkg;
            if (this.Ikg?.InSwimArea) return this.uQ_();
            if (!this.Pkg()) return this.bkg;
            this.cz.DeepCopy(this.Tkg.Location);
            var t = AudioUtils_1.AudioUtils.QueryFoliageAudioPhysicalMaterial(this.cz.ToUeVector(), this.Entity);
            return t.IsHitFoliage && t.PhysicalMaterial ? this.Akg(t.PhysicalMaterial) : (t = this.Tkg.PhysMaterial,
                this.Akg(t))
        }
        Pkg() {
            var t = t => {
                    var i = (0, puerts_1.$ref)(this.Tkg);
                    t ? this.Gce?.VehicleMovement?.GetFrontMotorHitResult(i) : this.Gce?.VehicleMovement
                        ?.GetBackMotorHitResult(i), this.Tkg = (0, puerts_1.$unref)(i)
                },
                i = 0 < this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorForwardProxy);
            return t(i), this.Tkg.bBlockingHit || t(!i), this.Tkg.bBlockingHit
        }
        Akg(t) {
            if (t?.IsValid()) {
                if (t.SurfaceType === MATERIAL_ID_WAT || t.SurfaceType === MATERIAL_ID_SHR) return "DirtSurface";
                t = UE.KuroAudioMaterialSettings.GetFootstepTextureName(t.SurfaceType)
                    .toString();
                if (0 < t.length) return t
            }
            return "DirtSurface"
        }
        uQ_() {
            if (this.ActorComp) {
                var t = this.ActorComp.Owner?.GetComponentByClass(UE.KuroEnviInteractionComponent.StaticClass());
                if (t && this.ActorComp.Owner) {
                    var i = UE.KuroInteractionEffectSystem.GetKuroInteractionEffectSystem(this.ActorComp.Owner
                        .GetWorld());
                    if (i)
                        if (1 === i.EnviInteractionCollections.Get(t)
                            ?.WaterType) return "VoicelessSurface"
                }
            }
            return "WaterSurface"
        }
        d_p(t) {
            return 3 === t || 5 === t
        }
        SetAudioEventOverride(t, i) {
            i ? this.wXg.set(t, i) : this.wXg.delete(t);
            var i = this.Ftg.get(t);
            i && this.ActorComp && (AudioSystem_1.AudioSystem.ExecuteAction(i, 0), this.Ftg.delete(t), i = this.wXg
                .get(t) ?? t, i = AudioSystem_1.AudioSystem.PostEvent(i, this.ActorComp.Owner), this.Ftg.set(t,
                    i))
        }
        ClearAudioEventOverrides() {
            this.wXg.clear()
        }
    };
MotorcycleAudioComponent.Lkg = Stats_1.Stat.Create("MotorcycleAudioComponent.DetectFloorHandle"),
    MotorcycleAudioComponent = MotorcycleAudioComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(
        307)], MotorcycleAudioComponent), exports.MotorcycleAudioComponent = MotorcycleAudioComponent;
//# sourceMappingURL=MotorcycleAudioComponent.js.map
