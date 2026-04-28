"use strict";
var __decorate = this && this.__decorate || function(t, e, i, s) {
    var n, o = arguments.length,
        r = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (r = (o < 3 ? n(r) : 3 < o ? n(e, i, r) : n(e, i)) || r);
    return 3 < o && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleActionComponent = void 0;
const EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    GravityUtils_1 = require("../../../Utils/GravityUtils");
let VehicleActionComponent = class VehicleActionComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.VehicleCatapultComponent = void 0, this.VehicleSkillComponent = void 0, this.VehicleActorComponent = void 0
    }
    static get Dependencies() {
        return [335, 46, 250]
    }
    OnStart() {
        return this.VehicleCatapultComponent = this.Entity.CheckGetComponent(335), this.VehicleSkillComponent = this.Entity.CheckGetComponent(46), this.VehicleActorComponent = this.Entity.CheckGetComponent(250), !0
    }
    async StartBounce(t) {
        if (!this.VehicleSkillComponent?.Valid || !this.VehicleActorComponent?.Valid || !this.VehicleCatapultComponent?.Valid) return !1;
        if (this.VehicleActorComponent.ActorGravityDirectProxy.DotProduct(this.VehicleActorComponent.ActorUpProxy) > MathUtils_1.MathUtils.KindaSmallNumber) return !1;
        var e = t.CurvePath ?? "";
        if ((t.UseLocalUp ? (this.VehicleActorComponent.ActorUpProxy.Multiply(t.Height, MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.CommonTempVector.AdditionEqual(this.VehicleActorComponent.ActorLocationProxy)) : (MathUtils_1.MathUtils.CommonTempVector.DeepCopy(this.VehicleActorComponent.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravity(this.VehicleActorComponent.ActorGravityDirectProxy, MathUtils_1.MathUtils.CommonTempVector, t.Height)), this.VehicleCatapultComponent.SetConfig(t.Time ?? 0, this.VehicleActorComponent.ActorLocationProxy, MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector, e, 0, void 0, this.VehicleActorComponent.ActorGravityDirectProxy), this.VehicleCatapultComponent.StartCatapult(t.NotClearDownVelocity), t.SkillId) && !await this.VehicleSkillComponent.BeginSkillAsync(t.SkillId, {
                Reason: "VehicleActionComponent.StartBounce"
            })) return !1;
        return !0
    }
};
VehicleActionComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(281)], VehicleActionComponent), exports.VehicleActionComponent = VehicleActionComponent;
//# sourceMappingURL=VehicleActionComponent.js.map