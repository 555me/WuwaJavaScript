"use strict";
var VehicleActionComponent_1, __decorate = this && this.__decorate || function (t, e, i, o) {
    var n, c = arguments.length,
        r = c < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);
    else
        for (var s = t.length - 1; 0 <= s; s--)(n = t[s]) && (r = (c < 3 ? n(r) : 3 < c ? n(e, i, r) : n(e, i)) ||
            r);
    return 3 < c && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleActionComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ActionUtils_1 = require("../../../Utils/ActionUtils"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    DEFAULT_CATAPULT_TIME = .6,
    DEFAULT_CATAPULT_GRAVITY = 1960;
let VehicleActionComponent = VehicleActionComponent_1 = class VehicleActionComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.VehicleCatapultComponent = void 0, this.VehicleSkillComponent = void 0, this
                .VehicleActorComponent = void 0
        }
        static get Dependencies() {
            return [338, 46, 251]
        }
        OnStart() {
            return this.VehicleCatapultComponent = this.Entity.CheckGetComponent(338), this.VehicleSkillComponent =
                this.Entity.CheckGetComponent(46), this.VehicleActorComponent = this.Entity.CheckGetComponent(251),
                !0
        }
        async StartBounce(t) {
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "StartCatapult StartBounce"), !this
                .VehicleSkillComponent?.Valid || !this.VehicleActorComponent?.Valid || !this
                .VehicleCatapultComponent?.Valid) return !1;
            if (this.VehicleActorComponent.ActorGravityDirectProxy.DotProduct(this.VehicleActorComponent
                    .ActorUpProxy) > MathUtils_1.MathUtils.KindaSmallNumber) return !1;
            var e = t.CurvePath ?? "";
            if ((t.UseLocalUp ? (this.VehicleActorComponent.ActorUpProxy.Multiply(t.Height, MathUtils_1.MathUtils
                    .CommonTempVector), MathUtils_1.MathUtils.CommonTempVector.AdditionEqual(this
                    .VehicleActorComponent.ActorLocationProxy)) : (MathUtils_1.MathUtils.CommonTempVector
                    .DeepCopy(this.VehicleActorComponent.ActorLocationProxy), GravityUtils_1.GravityUtils
                    .AddZnInGravity(this.VehicleActorComponent.ActorGravityDirectProxy, MathUtils_1.MathUtils
                        .CommonTempVector, t.Height)), this.VehicleCatapultComponent.SetConfig(t.Time ?? 0, this
                    .VehicleActorComponent.ActorLocationProxy, MathUtils_1.MathUtils.CommonTempVector,
                    MathUtils_1.MathUtils.CommonTempVector, e, 0, void 0, this.VehicleActorComponent
                    .ActorGravityDirectProxy), this.VehicleCatapultComponent.StartCatapult(!1, t
                    .NotClearDownVelocity), t.SkillId) && !await this.VehicleSkillComponent.BeginSkillAsync(t
                    .SkillId, {
                        Reason: "VehicleActionComponent.StartBounce"
                    })) return !1;
            return !0
        }
        async StartCatapultToTarget(t, e, i, o = DEFAULT_CATAPULT_GRAVITY, n = 0) {
            if (!this.VehicleActorComponent?.Valid || !this.VehicleCatapultComponent?.Valid || !this
                .VehicleSkillComponent?.Valid) return !1;
            if (n) {
                const r = await this.VehicleSkillComponent.BeginSkillAsync(n, {
                    Reason: "VehicleActionComponent.StartCatapultToTarget"
                });
                if (!r) return !1
            }
            var n = this.VehicleActorComponent.ActorLocationProxy,
                c = this.VehicleActorComponent.ActorGravityDirectProxy;
            const r = VehicleActionComponent_1.CatapultResult;
            return ActionUtils_1.ActionUtils.CalcCatapultToTargetConfigByGravity(n, t, e, i, o, c, this
                    .VehicleActorComponent.ActorForwardProxy, r), this.VehicleCatapultComponent.SetConfig(r.Time1, r
                    .StartPoint, r.MiddlePoint, r.EndPoint, "", r.GravityMagnitude, r.EndRotator, r.GravityDirect),
                this.VehicleCatapultComponent.StartCatapult(!0, !1, !0), !0
        }
        async StartCatapult(t, e, i = 0) {
            if (!this.VehicleSkillComponent?.Valid || !this.VehicleActorComponent?.Valid || !this
                .VehicleCatapultComponent?.Valid) return !1;
            if (i && !await this.VehicleSkillComponent.BeginSkillAsync(i, {
                    Reason: "VehicleActionComponent.StartBounce"
                })) return !1;
            var i = t.GetComponent(0)
                .D_GetTransform(),
                t = Vector_1.Vector.Create(i.GetLocation()),
                i = Quat_1.Quat.Create(i.GetRotation()),
                o = e.Time ?? DEFAULT_CATAPULT_TIME,
                n = e.Gravity ?? DEFAULT_CATAPULT_GRAVITY;
            VehicleActionComponent_1.TmpVector.FromConfigVector(e.P1), i.RotateVector(VehicleActionComponent_1
                    .TmpVector, VehicleActionComponent_1.TmpVector), VehicleActionComponent_1.TmpVector
                .AdditionEqual(t), VehicleActionComponent_1.TmpVector2.FromConfigVector(e.P2), i.RotateVector(
                    VehicleActionComponent_1.TmpVector2, VehicleActionComponent_1.TmpVector2),
                VehicleActionComponent_1.TmpVector2.AdditionEqual(t);
            let c = void 0;
            return c = e.P2Rot ? (VehicleActionComponent_1.TmpRotator.Set(e.P2Rot.Y ?? 0, e.P2Rot.Z ?? 0, e.P2Rot
                    .X ?? 0), VehicleActionComponent_1.TmpRotator) : this.VehicleActorComponent.ActorRotationProxy,
                this.VehicleCatapultComponent.SetConfig(o, t, VehicleActionComponent_1.TmpVector,
                    VehicleActionComponent_1.TmpVector2, e.MotionCurve, n, c, this.VehicleActorComponent
                    .ActorGravityDirectProxy, e.P2RotCurve), this.VehicleCatapultComponent.StartCatapult(!0), !0
        }
    };
VehicleActionComponent.TmpVector = Vector_1.Vector.Create(), VehicleActionComponent.TmpVector2 = Vector_1.Vector
    .Create(), VehicleActionComponent.TmpVector3 = Vector_1.Vector.Create(), VehicleActionComponent.TmpRotator =
    Rotator_1.Rotator.Create(), VehicleActionComponent.TmpQuat = Quat_1.Quat.Create(), VehicleActionComponent
    .CatapultResult = new ActionUtils_1.CatapultToTargetResult, VehicleActionComponent = VehicleActionComponent_1 =
    __decorate([(0, RegisterComponent_1.RegisterComponent)(282)], VehicleActionComponent), exports
    .VehicleActionComponent = VehicleActionComponent;
//# sourceMappingURL=VehicleActionComponent.js.map
