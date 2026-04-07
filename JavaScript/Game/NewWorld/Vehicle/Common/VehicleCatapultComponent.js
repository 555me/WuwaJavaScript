"use strict";
var VehicleCatapultComponent_1, __decorate = this && this.__decorate || function(t, e, i, o) {
    var n, a = arguments.length,
        s = a < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(n = t[h]) && (s = (a < 3 ? n(s) : 3 < a ? n(e, i, s) : n(e, i)) || s);
    return 3 < a && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleCatapultComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    BigJumpUnit_1 = require("../../Character/Common/Component/Move/BigJumpUnit");
let VehicleCatapultComponent = VehicleCatapultComponent_1 = class VehicleCatapultComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.MoveComp = void 0, this.RunTime = -0, this.CatapultUnit = void 0, this.DisableKey = void 0
    }
    static get Dependencies() {
        return [250, 252]
    }
    OnInitData() {
        return this.CatapultUnit = new BigJumpUnit_1.BigJumpUnit, !0
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(250), this.MoveComp = this.Entity.GetComponent(252), this.DisableKey = this.Disable("[VehicleCatapult.OnStart] 默认Disable"), !0
    }
    OnEnd() {
        return !0
    }
    OnTick(t) {
        t < MathUtils_1.MathUtils.SmallNumber || (t = t * MathUtils_1.MathUtils.MillisecondToSecond, this.CatapultUnit.GetOffset(this.RunTime, t, VehicleCatapultComponent_1.TmpVector), this.ActorComp.AddActorWorldOffset(VehicleCatapultComponent_1.TmpVector.ToUeVector(), "VehicleCatapult", !0), VehicleCatapultComponent_1.TmpVector.DeepCopy(this.ActorComp.ActorVelocityProxy), GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.ActorComp, VehicleCatapultComponent_1.TmpVector) < 0 && (GravityUtils_1.GravityUtils.SetZnInGravityForActor(this.ActorComp, VehicleCatapultComponent_1.TmpVector, 0), this.MoveComp.SetForceSpeed(VehicleCatapultComponent_1.TmpVector)), this.RunTime += t, this.RunTime > this.CatapultUnit.TimeLength && (this.MoveComp.VehicleMovement.EnableFixFlyMode(!1, 1), this.DisableKey = this.Disable("[VehicleCatapult.OnTick] Catapult结束"), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 6, "StopCatapult", ["Actor", this.ActorComp.Actor.GetName()], ["CatapultUnit", this.CatapultUnit]))
    }
    SetConfig(t, e, i, o, n = "", a = BigJumpUnit_1.DEFAULT_GRAVITY, s = void 0, h, l) {
        this.CatapultUnit.SetAll(t, e, i, o, n, a, s, h)
    }
    StartCatapult() {
        this.CatapultUnit.SetStartPoint(this.ActorComp.ActorLocationProxy), this.CatapultUnit.Init(), this.RunTime = 0, this.DisableKey && (this.Enable(this.DisableKey, "VehicleCatapult.StartCatapult"), this.DisableKey = void 0), this.MoveComp.VehicleMovement.EnableFixFlyMode(!0, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 6, "StartCatapult", ["Actor", this.ActorComp.Actor.GetName()], ["CatapultUnit", this.CatapultUnit])
    }
    GetCatapultUnit() {
        return this.CatapultUnit
    }
};
VehicleCatapultComponent.TmpVector = Vector_1.Vector.Create(), VehicleCatapultComponent = VehicleCatapultComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(333)], VehicleCatapultComponent), exports.VehicleCatapultComponent = VehicleCatapultComponent;
//# sourceMappingURL=VehicleCatapultComponent.js.map