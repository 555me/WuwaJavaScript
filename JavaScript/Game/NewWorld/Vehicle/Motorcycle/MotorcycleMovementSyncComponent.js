"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n) {
    var r, i = arguments.length,
        c = i < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) c = Reflect.decorate(e, t, o, n);
    else
        for (var s = e.length - 1; 0 <= s; s--)(r = e[s]) && (c = (i < 3 ? r(c) : 3 < i ? r(t, o, c) : r(t, o)) ||
            c);
    return 3 < i && c && Object.defineProperty(t, o, c), c
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleMovementSyncComponent = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    VehicleMovementSyncComponent_1 = require("../Common/VehicleMovementSyncComponent");
let MotorcycleMovementSyncComponent = class MotorcycleMovementSyncComponent extends VehicleMovementSyncComponent_1
    .VehicleMovementSyncComponent {
        constructor() {
            super(...arguments), this.zup = (e, t) => {
                var o = Protocol_1.Aki.Protocol.Htp.create();
                o.LWn = e, o.F4n = MathUtils_1.MathUtils.NumberToLong(this.ActorComp.CreatureData
                    .GetCreatureDataId()), Net_1.Net.Send(17444, o)
            }
        }
        OnPostActivate() {
            super.OnPostActivate(), this.ActorComp.IsMoveAutonomousProxy && EventSystem_1.EventSystem.AddWithTarget(
                this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange, this.zup)
        }
        OnEnd() {
            return this.ActorComp.IsMoveAutonomousProxy && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                EventDefine_1.EEventName.MotorSubStateModeChange, this.zup), super.OnEnd()
        }
    };
MotorcycleMovementSyncComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(280)],
    MotorcycleMovementSyncComponent), exports.MotorcycleMovementSyncComponent = MotorcycleMovementSyncComponent;
//# sourceMappingURL=MotorcycleMovementSyncComponent.js.map
