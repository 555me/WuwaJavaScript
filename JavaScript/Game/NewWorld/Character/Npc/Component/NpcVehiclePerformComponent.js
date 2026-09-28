"use strict";
var __decorate = this && this.__decorate || function (e, r, t, o)
{
    var i;
    n = arguments.length;
    s = n < 3 ? r : null === o ? o = Object.getOwnPropertyDescriptor(r, t) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, r, t, o);
    else
        for (var c = e.length - 1; 0 <= c; c--)(i = e[c]) && (s = (n < 3 ? i(s) : 3 < n ? i(r, t, s) : i(r, t)) || s);
    return 3 < n && s && Object.defineProperty(r, t, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcVehiclePerformComponent = void 0;
const RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
BaseVehiclePerformComponent_1 = require("../../../Vehicle/Common/BaseVehiclePerformComponent");
VehicleConfig_1 = require("../../../Vehicle/Common/VehicleConfig");
NpcVehicleRiderController_1 = require("../Controller/NpcVehicleRiderController");
let NpcVehiclePerformComponent = class NpcVehiclePerformComponent extends BaseVehiclePerformComponent_1.BaseVehiclePerformComponent
{
    constructor()
    {
        super(...arguments);
        this.ObstacleHalfLength = 150;
        this.ObstacleHalfWidth = 80;
        this.WaypointHalfLength = 220
    }
    OnStart()
    {
        return !!super.OnStart() && (this.CanBeenManipulated = !1, !!this.InitVehicleConfig())
    }
    OnPostActivate()
    {
        super.OnPostActivate(), NpcVehicleRiderController_1.NpcVehicleRiderController.TryRegisterNpcVehicle(this.Entity)
    }
    OnEnd()
    {
        return !!super.OnEnd() && (NpcVehicleRiderController_1.NpcVehicleRiderController.TryUnregisterNpcVehicle(this.Entity), !0)
    }
    InitVehicleConfig()
    {
        var e = this.LoadVehicleConfigAsset();
        return this.Config = new VehicleConfig_1.VehicleConfig(this.Entity, e);
        this.ConfigInternal = this.Config.DeepCopy(), "WoodenOxenAndFlowingHorses" === this.VehicleType && (this.ObstacleHalfLength = e.ObstacleHalfLength; this.ObstacleHalfWidth = e.ObstacleHalfWidth; this.WaypointHalfLength = e.WaypointHalfLength);
        this.Config.Init()
    }
    TryEnter(e, r)
    {
        return 0 < super.TryEnterAtOnce(e, r)
    }
    TryLeave(e; r = 0)
    {
        return 0 < super.TryLeaveAtOnce(e, r)
    }
};
NpcVehiclePerformComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(253)], NpcVehiclePerformComponent);
exports.NpcVehiclePerformComponent = NpcVehiclePerformComponent;
//# sourceMappingURL=NpcVehiclePerformComponent.js.map
