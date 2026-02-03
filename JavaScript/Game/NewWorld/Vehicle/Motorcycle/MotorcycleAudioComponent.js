"use strict";
var MotorcycleAudioComponent_1, __decorate = this && this.__decorate || function(t, i, o, e) {
    var s, r = arguments.length,
        _ = r < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, o) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) _ = Reflect.decorate(t, i, o, e);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (_ = (r < 3 ? s(_) : 3 < r ? s(i, o, _) : s(i, o)) || _);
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
let MotorcycleAudioComponent = MotorcycleAudioComponent_1 = class MotorcycleAudioComponent extends VehicleAudioComponent_1.VehicleAudioComponent {
    constructor() {
        super(...arguments), this.cz = Vector_1.Vector.Create(), this.Otg = Vector_1.Vector.Create(), this.rsg = 0, this.Qhg = Vector_1.Vector.Create(), this.nsg = 0, this.Khg = Vector_1.Vector.Create(), this.Gce = void 0, this.Lie = void 0, this.Ckg = void 0, this.Gtg = new Map, this.V9g = void 0, this.vkg = "DirtSurface", this.d9g = new Map, this.Ftg = !1, this.OnVehicleBeenEntered = t => {
            t.IsNpcPassenger() && ModelManager_1.ModelManager.GameAudioModel?.CheckMotorState() && ModelManager_1.ModelManager.GameAudioModel.PlayMotorPlotAudio(IAction_1.EGondolaVoiceTriggeredType.InviteRole), t.IsRolePassenger(!0) && (this.Ftg = !0, this.Ntg("play_sfx_motor_engine"), this.Vtg(), this.CYf = FormationAttributeController_1.FormationAttributeController.GetValue(14), this.pYf = FormationAttributeController_1.FormationAttributeController.GetMax(14), this.vYf(this.CYf, this.pYf))
        }, this.OnVehicleBeenLeaved = t => {
            t.IsRolePassenger(!0) && (this.Ftg = !1, this.Vtg(!0), this.Htg())
        }, this.jtg = !1, this.CYf = 0, this.pYf = 0, this.Pni = (t, i, o) => {
            Math.abs(i - this.CYf) < STRENGTH_TOLERANCE && 0 !== i || (i < STRENGTH_TOLERANCE ? this.CYf = 0 : this.CYf = i, this.vYf(this.CYf, this.pYf))
        }, this.bni = (t, i, o) => {
            this.pYf = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] OnStrengthMaxChanged", ["MaxStrength", i])
        }, this.$tg = 0, this.Wtg = 0, this.Qtg = (t, i) => {
            !this.ActorComp || Math.abs(this.$tg - this.yYf) < SPEED_TOLERANCE || (this.$tg = this.yYf, this.cz.DeepCopy(i.Normal), this.Wtg = Math.abs(this.Otg.DotProduct(this.cz)), AudioSystem_1.AudioSystem.SetRtpcValue("motor_crash_strength", this.Wtg, {
                Actor: this.ActorComp.Owner
            }), AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_crash", this.ActorComp.Owner), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] MotorOnHit", ["LastMotorOnHitStrength", this.Wtg], ["LastMotorSpeed", this.$tg]))
        }, this.Ktg = (t, i) => {
            i ? this.Ntg("play_sfx_motor_drift") : this.Ntg("play_sfx_motor_drift", !0)
        }, this.Svg = (t, i) => {
            this.Mvg(i)
        }, this.Xtg = 0, this.hzf = 5, this.lzf = (t, i) => {
            if (this.ActorComp) {
                switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] MotorSubStateModeChange", ["newValue", t]), t) {
                    case 3:
                        this.Xtg = 0, AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_takeoff", this.ActorComp.Owner), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] 滞空音效", ["newValue", t]);
                        break;
                    case 4:
                        this.Ntg("play_sfx_motor_burnout")
                }
                switch (i) {
                    case 3:
                        this.Xtg = 0, AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_touchdown", this.ActorComp.Owner), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] 滞空后落地音效", ["newValue", t]);
                        break;
                    case 4:
                        this.Ntg("play_sfx_motor_burnout", !0)
                }
                this.hzf = t
            }
        }, this.yYf = 0, this.Ytg = 0, this.oBg = !1, this.nBg = !1, this.asg = 0
    }
    get pkg() {
        return this.V9g || (this.V9g = new UE.HitResult), this.V9g
    }
    set pkg(t) {
        this.V9g = t
    }
    OnStart() {
        return this.Gce = this.Entity.GetComponent(265), this.Lie = this.Entity.GetComponent(217), this.Ckg = this.Entity.GetComponent(266), this.rsg = this.Gce?.VehicleMovement?.MotorFrontWheelHang.GPerCm ?? .07, this.nsg = this.Gce?.VehicleMovement?.MotorBackWheelHang.GPerCm ?? .07, !0
    }
    OnTick(t) {
        var i;
        this.Gce && this.Ftg && (i = this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorForwardProxy) < 0 ? -1 : 1, i = this.Gce.Speed * i, this.hsg(t), this.ykg(), this.IYf(t, i), this.T8f(t, i), this.ztg(t))
    }
    OnEnd() {
        return !0
    }
    Vtg(t = !1) {
        t || this.jtg ? t && this.jtg && (this.jtg = !1, this.Lie?.RemoveTagAddOrRemoveListener(312204375, this.Ktg), this.Lie?.RemoveTagAddOrRemoveListener(-595765206, this.Svg), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.MotorOnHit, this.Qtg), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange, this.lzf), FormationAttributeController_1.FormationAttributeController.RemoveValueListener(14, this.Pni), FormationAttributeController_1.FormationAttributeController.RemoveValueListener(14, this.bni)) : (this.jtg = !0, this.Lie?.AddTagAddOrRemoveListener(312204375, this.Ktg), this.Lie?.AddTagAddOrRemoveListener(-595765206, this.Svg), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.MotorOnHit, this.Qtg), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange, this.lzf), FormationAttributeController_1.FormationAttributeController.AddValueListener(14, this.Pni), FormationAttributeController_1.FormationAttributeController.AddMaxListener(14, this.bni))
    }
    Htg() {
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
        }), this.Ntg("play_sfx_motor_nos", !0), this.Ntg("play_sfx_motor_engine", !0), this.Ntg("play_sfx_motor_wheel", !0), this.Ntg("play_sfx_motor_burnout", !0), this.Ntg("play_sfx_motor_drift", !0))
    }
    vYf(t, i) {
        !this.ActorComp || i < t || (AudioSystem_1.AudioSystem.SetRtpcValue("motor_nos_energe", t, {
            Actor: this.ActorComp.Owner
        }), t = t / i, AudioSystem_1.AudioSystem.SetRtpcValue("motor_nos_energe_percent", t, {
            Actor: this.ActorComp.Owner
        }))
    }
    ztg(t) {
        var i;
        this.ActorComp && (i = MathUtils_1.MathUtils.Clamp(this.Xtg + t * (3 === this.hzf ? 1 : -1) * MS_TO_SECOND, -IN_AIR_MAX_DURATION, IN_AIR_MAX_DURATION), this.Xtg !== i) && (this.Xtg = i, AudioSystem_1.AudioSystem.SetRtpcValue("motor_air_land_time_seconds", this.Xtg, {
            Actor: this.ActorComp.Owner,
            TransitionDuration: t
        }))
    }
    T8f(t, i) {
        !this.ActorComp?.Owner || 0 === i && 0 === this.yYf || Math.abs(this.yYf - i) < SPEED_TOLERANCE && 0 !== this.yYf || (this.yYf = i, this.Otg.DeepCopy(this.ActorComp.ActorVelocityProxy), AudioSystem_1.AudioSystem.SetRtpcValue("motor_speed", i, {
            Actor: this.ActorComp.Owner,
            TransitionDuration: t
        }), Math.abs(i) < SPEED_TOLERANCE || 3 === this.hzf ? this.Ntg("play_sfx_motor_wheel", !0) : this.Ntg("play_sfx_motor_wheel"))
    }
    IYf(t, i) {
        var o, e, s, r = this.Gce?.VehicleMovement;
        this.ActorComp?.Owner && r && (o = r.GetCurrentMotorPower(), e = r.MotorAccelConfig.PowerAccel.ToMax, r = r.MotorAccelConfig.PowerAccel.ToMax, s = 3 === this.hzf ? 1.6 : 1, i = MathUtils_1.MathUtils.Clamp(Math.abs(i) / r, 0, 1), 0 === (r = MathUtils_1.MathUtils.Clamp(-2500 * i * (i - 2) + o / e * 3e3 * s, 0, 6e3)) && 0 === this.Ytg || Math.abs(this.Ytg - r) < ACC_CHANGE_TOLERANCE && 0 !== this.Ytg || (this.Ytg = r, AudioSystem_1.AudioSystem.SetRtpcValue("motor_engine_speed", r, {
            Actor: this.ActorComp.Owner,
            TransitionDuration: t
        })))
    }
    Mvg(t) {
        this.ActorComp?.Owner && (t ? (AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_nos_start", this.ActorComp.Owner), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] 氮气加速开始"), this.Ntg("play_sfx_motor_nos")) : (this.Ntg("play_sfx_motor_nos", !0), this.Gce.BackBraking ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] 氮气加速刹停") : (AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_nos_end", this.ActorComp.Owner), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] 氮气加速停止"))))
    }
    MotorNitroAccelerationFailure(t, i, o) {
        this.ActorComp?.Owner && (t && (this.nBg !== i || !this.oBg && o) && (AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_nos_failed", this.ActorComp.Owner), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42, "[MotorAudio] 氮气加速失败"), this.oBg = o, this.nBg = i)
    }
    hsg(t) {
        var i;
        this.ActorComp && this.Gce?.VehicleMovement && (this.cz.FromUeVector(this.Gce.VehicleMovement.GetCurrentMotorFrontPulling()), i = this.Qhg.SubtractionEqual(this.cz).Size() * this.rsg / (t * MS_TO_SECOND), this.Qhg.DeepCopy(this.cz), this.cz.FromUeVector(this.Gce.VehicleMovement.GetCurrentMotorRearPulling()), t = this.Khg.SubtractionEqual(this.cz).Size() * this.nsg / (t * MS_TO_SECOND), this.Khg.DeepCopy(this.cz), i > HANG_CHANGE_SPEED_TOLERANCE || t > HANG_CHANGE_SPEED_TOLERANCE) && Time_1.Time.Now - this.asg > HANG_AUDIO_INTERVAL_TIME && (this.asg = Time_1.Time.Now, AudioSystem_1.AudioSystem.PostEvent("play_sfx_motor_suspension", this.ActorComp.Owner))
    }
    Ntg(t, i = !1) {
        var o;
        this.ActorComp && (o = this.Gtg.has(t), i || o ? i && o && (i = this.Gtg.get(t), AudioSystem_1.AudioSystem.ExecuteAction(i, 0), this.Gtg.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42, "[MotorAudio] 停止音效", ["类型", this.Jtg(t)]) : (o = this.d9g.get(t) ?? t, i = AudioSystem_1.AudioSystem.PostEvent(o, this.ActorComp.Owner), this.Gtg.set(t, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] 播放音效", ["类型", this.Jtg(t)])))
    }
    Jtg(t) {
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
                return "氮气音效"
        }
        return "未知音效"
    }
    ykg() {
        var t;
        this.ActorComp?.Owner && (MotorcycleAudioComponent_1.Skg.Start(), t = this.Mkg(), this.vkg !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[MotorAudio] UpdateMotorWheelTexture", ["last", this.vkg], ["now", t]), this.vkg = t, AudioSystem_1.AudioSystem.SetSwitch("motor_wheel_texture", t, this.ActorComp.Owner)), MotorcycleAudioComponent_1.Skg.Stop())
    }
    Mkg() {
        var t = this.ActorComp?.Actor;
        if (!this.Gce?.VehicleMovement || !t) return "DirtSurface";
        if (3 === this.hzf) return this.vkg;
        if (this.Ckg?.InSwimArea) return this.uQ_();
        if (!this.Ekg()) return this.vkg;
        this.cz.DeepCopy(this.pkg.Location);
        var t = AudioUtils_1.AudioUtils.QueryFoliageAudioPhysicalMaterial(this.cz.ToUeVector(), this.Entity);
        return t.IsHitFoliage && t.PhysicalMaterial ? this.Ikg(t.PhysicalMaterial) : (t = this.pkg.PhysMaterial, this.Ikg(t))
    }
    Ekg() {
        var t = t => {
                var i = (0, puerts_1.$ref)(this.pkg);
                t ? this.Gce?.VehicleMovement?.GetFrontMotorHitResult(i) : this.Gce?.VehicleMovement?.GetBackMotorHitResult(i), this.pkg = (0, puerts_1.$unref)(i)
            },
            i = 0 < this.ActorComp.ActorVelocityProxy.DotProduct(this.ActorComp.ActorForwardProxy);
        return t(i), this.pkg.bBlockingHit || t(!i), this.pkg.bBlockingHit
    }
    Ikg(t) {
        if (t?.IsValid()) {
            if (t.SurfaceType === MATERIAL_ID_WAT || t.SurfaceType === MATERIAL_ID_SHR) return "DirtSurface";
            t = UE.KuroAudioMaterialSettings.GetFootstepTextureName(t.SurfaceType).toString();
            if (0 < t.length) return t
        }
        return "DirtSurface"
    }
    uQ_() {
        if (this.ActorComp) {
            var t = this.ActorComp.Owner?.GetComponentByClass(UE.KuroEnviInteractionComponent.StaticClass());
            if (t && this.ActorComp.Owner) {
                var i = UE.KuroInteractionEffectSystem.GetKuroInteractionEffectSystem(this.ActorComp.Owner.GetWorld());
                if (i)
                    if (1 === i.EnviInteractionCollections.Get(t)?.WaterType) return "VoicelessSurface"
            }
        }
        return "WaterSurface"
    }
    SetAudioEventOverride(t, i) {
        i ? this.d9g.set(t, i) : this.d9g.delete(t);
        var i = this.Gtg.get(t);
        i && this.ActorComp && (AudioSystem_1.AudioSystem.ExecuteAction(i, 0), this.Gtg.delete(t), i = this.d9g.get(t) ?? t, i = AudioSystem_1.AudioSystem.PostEvent(i, this.ActorComp.Owner), this.Gtg.set(t, i))
    }
    ClearAudioEventOverrides() {
        this.d9g.clear()
    }
};
MotorcycleAudioComponent.Skg = Stats_1.Stat.Create("MotorcycleAudioComponent.DetectFloorHandle"), MotorcycleAudioComponent = MotorcycleAudioComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(299)], MotorcycleAudioComponent), exports.MotorcycleAudioComponent = MotorcycleAudioComponent;
//# sourceMappingURL=MotorcycleAudioComponent.js.map