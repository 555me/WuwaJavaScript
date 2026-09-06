"use strict";
var __decorate = this && this.__decorate || function (t, e, o, i)
{
    var r;
    s = arguments.length;
    n = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, o, i);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(e, o, n) : r(e, o)) || n);
    return 3 < s && n && Object.defineProperty(e, o, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VehicleGravityComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
BaseGravityComponent_1 = require("../../Character/Common/Component/BaseGravityComponent");
let VehicleGravityComponent = class VehicleGravityComponent extends BaseGravityComponent_1.BaseGravityComponent
{
    constructor()
    {
        super(...arguments);
        this.Kbl = void 0;
        this.ph_ = void 0;
        this.NeedResetPassengerGravity = !1
    }
    OnStart()
    {
        return this.Kbl = this.Entity.GetComponent(257);
        this.Kbl || Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 4, "[VehicleGravityComponent] VehicleMoveComponent not found");
        this.ph_ = this.Entity.GetComponent(254);
        this.InitGravityDirect(), !0
    }
    OnEnd()
    {
        return this.Kbl = void 0;
        this.ph_ = void 0;
        this.NeedResetPassengerGravity = !1, super.OnEnd()
    }
    ApplyGravityToMoveComp(t; e = 0; o = -1; i = !1)
    {
        this.Kbl && (i ? this.Kbl.SetGravityDirectWithoutRotate(t) : this.Kbl.SetGravityDirect(t, o))
    }
    OnPassengerLeave(t)
    {
        var e;
        this.NeedResetPassengerGravity && (t = t.GetComponent(51), void 0 !== (e = this.GetActivePriority())) && 0 < e && t?.StopGravityByPriority(e, !0, -1, !1)
    }
    SetGravityDirectForVehicle(t, e; o = !1; i = -1; r = !1)
    {
        this.NeedResetPassengerGravity = o;
        this.SetGravityByPriority(t, e, !0, i, r);
        this.fcv(e, t)
    }
    StopGravityDirectForVehicle(t; e = -1)
    {
        this.NeedResetPassengerGravity = !1;
        this.StopGravityByPriority(t, !0, e, !1);
        this.Ccv(t, e)
    }
    fcv(t, e)
    {
        if (this.ph_)
            for (const o of this.ph_.PassengerInfoMap.values())(o.PassengerEntity?.GetComponent(51))?.SetGravityByPriority(e, t, !0, -1, !0)
    }
    Ccv(t; e = -1)
    {
        if (this.ph_)
            for (const o of this.ph_.PassengerInfoMap.values())(o.PassengerEntity?.GetComponent(51))?.StopGravityByPriority(t, !0, e, !0)
    }
};
VehicleGravityComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(258)], VehicleGravityComponent);
exports.VehicleGravityComponent = VehicleGravityComponent;
//# sourceMappingURL=VehicleGravityComponent.js.map
