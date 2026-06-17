"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s) {
    var r, o = arguments.length,
        h = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(r = t[n]) && (h = (o < 3 ? r(h) : 3 < o ? r(e, i, h) : r(e, i)) ||
            h);
    return 3 < o && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleAttributeComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    CharacterAttributeComponent_1 = require("../../Character/Common/Component/Abilities/CharacterAttributeComponent"),
    CharacterAttributeTypes_1 = require("../../Character/Common/Component/Abilities/CharacterAttributeTypes"),
    specialEnergyBuffIds = [7100000056, 7100000057, 7100000058],
    specialEnergyBuffIdsUpgraded = [7100000059, 7100000060, 7100000061],
    CANNOT_RECOVER_SP_EN_TIMER = 500;
let MotorcycleAttributeComponent = class MotorcycleAttributeComponent extends CharacterAttributeComponent_1
    .CharacterAttributeComponent {
        constructor() {
            super(...arguments), this.Lie = void 0, this.UIp = !1, this.n$p = void 0, this.s$p = !1, this.xIp = !1,
                this.BIp = !1, this.kIp = !1, this.cFm = (t, e) => {
                    this.BeRidden = !!e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute", [
                        "BeRidden", this.BeRidden
                    ])
                }, this.qIp = (t, e) => {
                    this.TwoWheelOnGround = 1 === t || 0 === t
                }, this.GIp = (t, e, i) => {
                    this.NeedRecoverSpEn = e < this.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId
                            .Proto_SpecialEnergy1Max), this.SpEnEmpty = e < 100, Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Test", 6, "MotorAttribute", ["AttrSpEn", e], ["NeedRecoverSpEn", this
                            .NeedRecoverSpEn
                        ])
                }, this.a$p = () => {
                    this.OIp()
                }
        }
        get BeRidden() {
            return this.UIp
        }
        set BeRidden(t) {
            this.UIp !== t && (this.UIp = t, this.OIp())
        }
        get TwoWheelOnGround() {
            return this.s$p
        }
        set TwoWheelOnGround(t) {
            t ? (void 0 !== this.n$p && (TimerSystem_1.TimerSystem.Remove(this.n$p), this.n$p = void 0), this
                .s$p = !0, this.OIp()) : this.n$p || (this.n$p = TimerSystem_1.TimerSystem.Delay(() => {
                this.n$p = void 0, this.s$p = !1, this.OIp()
            }, CANNOT_RECOVER_SP_EN_TIMER))
        }
        get NeedRecoverSpEn() {
            return this.xIp
        }
        set NeedRecoverSpEn(t) {
            this.xIp !== t && (this.xIp = t, this.OIp())
        }
        get BuffForRecoverSpEn() {
            return this.BIp
        }
        set BuffForRecoverSpEn(t) {
            if (this.BIp !== t)
                if (this.BIp = t) {
                    t = this.Lie?.HasTag(-1422019999) ? specialEnergyBuffIdsUpgraded : specialEnergyBuffIds;
                    this.BuffComponent?.AddBuff(t[0], {
                        InstigatorId: this.BuffComponent.CreatureDataId,
                        Reason: "蓄能飞跃体力"
                    }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute.AddBuff", ["Id", t[
                        0]])
                } else {
                    t = this.Lie?.HasTag(-1422019999) ? specialEnergyBuffIdsUpgraded : specialEnergyBuffIds;
                    for (const e of t) this.BuffComponent?.RemoveBuff(e, -1, "蓄能飞跃体力");
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute.RemoveBuff", ["Buffs", t])
                }
        }
        get SpEnEmpty() {
            return this.kIp
        }
        set SpEnEmpty(t) {
            this.kIp !== t && ((this.kIp = t) ? this.Lie?.AddTag(-1880160816) : this.Lie?.RemoveTag(-1880160816))
        }
        OnStart() {
            var t = super.OnStart();
            return t && (this.Lie = this.Entity.GetComponent(221), this.FIp(), !0)
        }
        OnEnd() {
            return this.NIp(), this.n$p && (TimerSystem_1.TimerSystem.Remove(this.n$p), this.n$p = void 0), super
                .OnEnd()
        }
        FIp() {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute.AddMotorListen"), this.BeRidden =
                void 0 !== this.Entity.GetComponent(254)
                ?.Driver, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnVehicleDriverChange, this.cFm);
            var t = this.Entity.GetComponent(269)
                ?.MotorSubState;
            this.TwoWheelOnGround = 1 === t || 0 === t, EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                    EventDefine_1.EEventName.MotorSubStateModeChange, this.qIp), this.NeedRecoverSpEn = this
                .GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1) < this
                .GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max), this.AddListener(
                    CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1, this.GIp), this.Lie
                ?.AddTagAddOrRemoveListener(353314508, this.a$p), this.OIp()
        }
        NIp() {
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange,
                this.cFm), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                .MotorSubStateModeChange, this.qIp), this.RemoveListener(CharacterAttributeTypes_1.EAttributeId
                .Proto_SpecialEnergy1, this.GIp), this.Lie?.RemoveTagAddOrRemoveListener(353314508, this.a$p)
        }
        OIp() {
            this.BuffForRecoverSpEn = !this.Lie?.HasTag(353314508) && this.BeRidden && this.NeedRecoverSpEn && this
                .TwoWheelOnGround
        }
    };
MotorcycleAttributeComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(368)],
    MotorcycleAttributeComponent), exports.MotorcycleAttributeComponent = MotorcycleAttributeComponent;
//# sourceMappingURL=MotorcycleAttributeComponent.js.map
