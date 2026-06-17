"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HurtCapability = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    WuWaGoGlobal_1 = require("../../../WuWaGoGlobal"),
    WuWaGoUtil_1 = require("../../../WuWaGoUtil"),
    CapabilityBase_1 = require("./CapabilityBase");
class HurtCapability extends CapabilityBase_1.CapabilityBase {
    async TakeAttack(t) {
        var i;
        this.Role.IsDead || (i = !this.Role.IsDead, this.Role.SetHp(0), i = i && this.Role.IsDead, t &&
            await this.Kc0(), i && (this.gJ0(), await this.Qc0(), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnWuWaGoRoleDead, this.Role.Id)))
    }
    async Kc0() {
        var t = WuWaGoUtil_1.WuWaGoUtil.PickRandomMontage(WuWaGoGlobal_1.WuWaGoGlobal.GetRoleBeHitAnimations(
            this.RoleType));
        t && await WuWaGoUtil_1.WuWaGoUtil.PlayMontageOnActor(this.Role, t)
    }
    async Qc0() {
        var t = WuWaGoUtil_1.WuWaGoUtil.PickRandomMontage(WuWaGoGlobal_1.WuWaGoGlobal.GetRoleDeathAnimations(
            this.RoleType));
        t && await WuWaGoUtil_1.WuWaGoUtil.PlayMontageOnActor(this.Role, t)
    }
    gJ0() {
        return "AircraftSoldiers" === this.RoleType
    }
}
exports.HurtCapability = HurtCapability;
//# sourceMappingURL=HurtCapability.js.map
