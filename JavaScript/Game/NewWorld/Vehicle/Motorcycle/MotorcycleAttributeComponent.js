"use strict";
var __decorate = this && this.__decorate || function(t, e, i, s) {
    var r, o = arguments.length,
        h = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(r = t[n]) && (h = (o < 3 ? r(h) : 3 < o ? r(e, i, h) : r(e, i)) || h);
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
let MotorcycleAttributeComponent = class MotorcycleAttributeComponent extends CharacterAttributeComponent_1.CharacterAttributeComponent {
    constructor() {
        super(...arguments), this.Lie = void 0, this.i_p = !1, this.dCp = void 0, this.mCp = !1, this.o_p = !1, this.n_p = !1, this.s_p = !1, this.cFm = (t, e) => {
            this.BeRidden = !!e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute", ["BeRidden", this.BeRidden])
        }, this.a_p = (t, e) => {
            this.TwoWheelOnGround = 1 === t || 0 === t
        }, this.h_p = (t, e, i) => {
            this.NeedRecoverSpEn = e < this.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max), this.SpEnEmpty = e < 100, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute", ["AttrSpEn", e], ["NeedRecoverSpEn", this.NeedRecoverSpEn])
        }, this.gCp = () => {
            this.l_p()
        }
    }
    get BeRidden() {
        return this.i_p
    }
    set BeRidden(t) {
        this.i_p !== t && (this.i_p = t, this.l_p())
    }
    get TwoWheelOnGround() {
        return this.mCp
    }
    set TwoWheelOnGround(t) {
        t ? (void 0 !== this.dCp && (TimerSystem_1.TimerSystem.Remove(this.dCp), this.dCp = void 0), this.mCp = !0, this.l_p()) : this.dCp || (this.dCp = TimerSystem_1.TimerSystem.Delay(() => {
            this.dCp = void 0, this.mCp = !1, this.l_p()
        }, CANNOT_RECOVER_SP_EN_TIMER))
    }
    get NeedRecoverSpEn() {
        return this.o_p
    }
    set NeedRecoverSpEn(t) {
        this.o_p !== t && (this.o_p = t, this.l_p())
    }
    get BuffForRecoverSpEn() {
        return this.n_p
    }
    set BuffForRecoverSpEn(t) {
        if (this.n_p !== t)
            if (this.n_p = t) {
                t = this.Lie?.HasTag(-1422019999) ? specialEnergyBuffIdsUpgraded : specialEnergyBuffIds;
                this.BuffComponent?.AddBuff(t[0], {
                    InstigatorId: this.BuffComponent.CreatureDataId,
                    Reason: "蓄能飞跃体力"
                }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute.AddBuff", ["Id", t[0]])
            } else {
                t = this.Lie?.HasTag(-1422019999) ? specialEnergyBuffIdsUpgraded : specialEnergyBuffIds;
                for (const e of t) this.BuffComponent?.RemoveBuff(e, -1, "蓄能飞跃体力");
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute.RemoveBuff", ["Buffs", t])
            }
    }
    get SpEnEmpty() {
        return this.s_p
    }
    set SpEnEmpty(t) {
        this.s_p !== t && ((this.s_p = t) ? this.Lie?.AddTag(-1880160816) : this.Lie?.RemoveTag(-1880160816))
    }
    OnStart() {
        var t = super.OnStart();
        return t && (this.Lie = this.Entity.GetComponent(220), this.__p(), !0)
    }
    OnEnd() {
        return this.u_p(), this.dCp && (TimerSystem_1.TimerSystem.Remove(this.dCp), this.dCp = void 0), super.OnEnd()
    }
    __p() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute.AddMotorListen"), this.BeRidden = void 0 !== this.Entity.GetComponent(253)?.Driver, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange, this.cFm);
        var t = this.Entity.GetComponent(268)?.MotorSubState;
        this.TwoWheelOnGround = 1 === t || 0 === t, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange, this.a_p), this.NeedRecoverSpEn = this.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1) < this.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max), this.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1, this.h_p), this.Lie?.AddTagAddOrRemoveListener(353314508, this.gCp), this.l_p()
    }
    u_p() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange, this.cFm), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange, this.a_p), this.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1, this.h_p), this.Lie?.RemoveTagAddOrRemoveListener(353314508, this.gCp)
    }
    l_p() {
        this.BuffForRecoverSpEn = !this.Lie?.HasTag(353314508) && this.BeRidden && this.NeedRecoverSpEn && this.TwoWheelOnGround
    }
};
MotorcycleAttributeComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(363)], MotorcycleAttributeComponent), exports.MotorcycleAttributeComponent = MotorcycleAttributeComponent;
//# sourceMappingURL=MotorcycleAttributeComponent.js.map