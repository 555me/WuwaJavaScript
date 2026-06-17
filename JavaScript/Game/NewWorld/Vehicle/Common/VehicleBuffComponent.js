"use strict";
var __decorate = this && this.__decorate || function (e, t, r, o) {
    var n, s = arguments.length,
        a = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, r, o);
    else
        for (var i = e.length - 1; 0 <= i; i--)(n = e[i]) && (a = (s < 3 ? n(a) : 3 < s ? n(t, r, a) : n(t, r)) ||
            a);
    return 3 < s && a && Object.defineProperty(t, r, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleBuffComponent = void 0;
const RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CharacterBuffComponent_1 = require("../../Character/Common/Component/Abilities/CharacterBuffComponent"),
    CharacterBuffIds_1 = require("../../Character/Common/Component/Abilities/CharacterBuffIds");
let VehicleBuffComponent = class VehicleBuffComponent extends CharacterBuffComponent_1.CharacterBuffComponent {
    constructor() {
        super(...arguments), this.VehiclePerformComp = void 0, this.MotorContextId = 0n
    }
    OnStart() {
        return this.VehiclePerformComp = this.Entity.GetComponent(250), this.MotorContextId = this.Entity
            .GetComponent(0)
            ?.MotorContextId ?? 0n, super.OnStart()
    }
    HasBuffAuthority() {
        var e = this.CreatureDataComponent?.GetPlayerId();
        return ModelManager_1.ModelManager.PlayerInfoModel.GetId() === e
    }
    NeedBroadcastBuff(e, t = !1) {
        return (!e || !CharacterBuffIds_1.noBroadCastBuff.has(e.Id ?? 0)) && super.NeedBroadcastBuff(e, t)
    }
    AddBuff(e, t) {
        t.PreMessageId || 0n === this.MotorContextId || (t.PreMessageId = this.MotorContextId), super.AddBuff(e,
            t)
    }
};
VehicleBuffComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(261)], VehicleBuffComponent), exports
    .VehicleBuffComponent = VehicleBuffComponent;
//# sourceMappingURL=VehicleBuffComponent.js.map
