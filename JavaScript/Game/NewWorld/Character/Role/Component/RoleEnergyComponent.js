"use strict";
var __decorate = this && this.__decorate || function (t, e, r, o)
{

    var n;
    i = arguments.length;
    s = i < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, r, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (s = (i < 3 ? n(s) : 3 < i ? n(e, r, s) : n(e, r)) || s);
    return 3 < i && s && Object.defineProperty(e, r, s), s
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleEnergyComponent = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
var EAttributeId = Protocol_1.Aki.Protocol.Vks;
const RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
energyAttrIds = [EAttributeId.Proto_Energy, EAttributeId.Proto_EnergyMax];
let RoleEnergyComponent = class RoleEnergyComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.n$t = void 0;
        this.$te = void 0;
        this.Rud = !0;
        this.Qin = (t, e, r) =>
        {

            this.RefreshStarScarMaterial()
        }
    }
    OnStart()
    {

        return this.n$t = this.Entity.CheckGetComponent(3);
        this.$te = this.Entity.CheckGetComponent(185);
        this.$te.AddListeners(energyAttrIds; this.Qin, "RoleEnergyComponent");
        this.Qin(), !0
    }
    OnEnd()
    {

        return this.$te.RemoveListeners(energyAttrIds; this.Qin), !0
    }
    RefreshStarScarMaterial()
    {

        var t, e;
        this.Rud && (t = this.$te.GetCurrentValue(EAttributeId.Proto_Energy); e = this.$te.GetCurrentValue(EAttributeId.Proto_EnergyMax); this.n$t.Actor?.CharRenderingComponent.SetStarScarEnergy(t / e))
    }
    SetEnableRefreshStarScarByEnergy(t)
    {

        this.Rud = t
    }
};
RoleEnergyComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(102)], RoleEnergyComponent);
exports.RoleEnergyComponent = RoleEnergyComponent;
//# sourceMappingURL=RoleEnergyComponent.js.map
