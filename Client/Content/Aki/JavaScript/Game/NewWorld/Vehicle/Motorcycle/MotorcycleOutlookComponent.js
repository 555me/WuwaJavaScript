"use strict";
var __decorate = this && this.__decorate || function(o, t, e, r) {
    var i, n = arguments.length,
        s = n < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(o, t, e, r);
    else
        for (var c = o.length - 1; 0 <= c; c--)(i = o[c]) && (s = (n < 3 ? i(s) : 3 < n ? i(t, e, s) : i(t, e)) || s);
    return 3 < n && s && Object.defineProperty(t, e, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleOutlookComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    MotorStickerById_1 = require("../../../../Core/Define/ConfigQuery/MotorStickerById"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
class StickerParams {
    constructor(o, t = 0) {
        this.StickerId = 0, this.PdHandle = 0, this.StickerId = o, this.PdHandle = t
    }
}
let MotorcycleOutlookComponent = class MotorcycleOutlookComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.CurrentStickers = new Array, this.CharRenderComp = void 0
    }
    OnStart() {
        var o = this.Entity.GetComponent(247);
        return o && (this.CharRenderComp = o.Actor.CharRenderingComponent, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 6, "EquipMotor OnStart"), this.EquipMotor(o.CreatureData.MotorOutlookInfo)), !0
    }
    EquipMotor(t) {
        if (t) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 6, "EquipMotor Sticker", ["length", t.S0f.length]);
            for (let o = 0; o < t.S0f.length; ++o) {
                this.CurrentStickers.length <= o && this.CurrentStickers.push(new StickerParams(0));
                var e, r, i = this.CurrentStickers[o],
                    n = t.S0f[o];
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 6, "EquipMotor Sticker", ["Index", o], ["From", i.StickerId], ["To", n]), i.StickerId !== n && (i.PdHandle && (this.CharRenderComp?.RemoveMaterialControllerData(i.PdHandle), i.PdHandle = 0), i.StickerId = n) && ((e = MotorStickerById_1.configMotorStickerById.GetConfig(n))?.MaterialDA ? (r = ResourceSystem_1.ResourceSystem.Load(e.MaterialDA, UE.PD_CharacterControllerData_C)) ? i.PdHandle = this.CharRenderComp?.AddMaterialControllerData(r) ?? 0 : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Motor", 6, "Motor CharCtrl not found.", ["Path", e?.MaterialDA]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Motor", 6, "Motor stickerId not found.", ["Id", n]))
            }
            for (let o = t.S0f.length; o < this.CurrentStickers.length; ++o) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 6, "EquipMotor Clear", ["Index", o]);
                var s = this.CurrentStickers[o];
                s.PdHandle && (this.CharRenderComp?.RemoveMaterialControllerData(s.PdHandle), s.PdHandle = 0), s.StickerId = 0
            }
        } else {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 6, "EquipMotor Clear All");
            for (const o of this.CurrentStickers) o.PdHandle && (this.CharRenderComp?.RemoveMaterialControllerData(o.PdHandle), o.PdHandle = 0), o.StickerId = 0
        }
        return !0
    }
};
MotorcycleOutlookComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(269)], MotorcycleOutlookComponent), exports.MotorcycleOutlookComponent = MotorcycleOutlookComponent;
//# sourceMappingURL=MotorcycleOutlookComponent.js.map