"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n)
{

    var r;
    c = arguments.length;
    i = c < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, o, n);
    else
        for (var s = e.length - 1; 0 <= s; s--)(r = e[s]) && (i = (c < 3 ? r(i) : 3 < c ? r(t, o, i) : r(t, o)) || i);
    return 3 < c && i && Object.defineProperty(t, o, i), i
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleMovementSyncComponent = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../../Core/Net/Net");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
VehicleMovementSyncComponent_1 = require("../Common/VehicleMovementSyncComponent");
let MotorcycleMovementSyncComponent = class MotorcycleMovementSyncComponent extends VehicleMovementSyncComponent_1.VehicleMovementSyncComponent
{

    constructor()
    {

        super(...arguments);
        this.j_p = (e, t) =>
        {

            var o;
            this.ActorComp.IsMoveAutonomousProxy && ((o = Protocol_1.Aki.Protocol.Vtp.create()).LWn = e; o.F4n = MathUtils_1.MathUtils.NumberToLong(this.ActorComp.CreatureData.GetCreatureDataId()), Net_1.Net.Send(17444, o))
        }
    }
    OnPostActivate()
    {

        super.OnPostActivate(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange; this.j_p)
    }
    OnEnd()
    {

        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange; this.j_p), super.OnEnd()
    }
};
MotorcycleMovementSyncComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(279)], MotorcycleMovementSyncComponent);
exports.MotorcycleMovementSyncComponent = MotorcycleMovementSyncComponent;
//# sourceMappingURL=MotorcycleMovementSyncComponent.js.map
