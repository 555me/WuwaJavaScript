"use strict";
var MotorcycleWindFieldComponent_1, __decorate = this && this.__decorate || function (t, i, e, o) {
    var s, r = arguments.length,
        n = r < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, e) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (n = (r < 3 ? s(n) : 3 < r ? s(i, e, n) : s(i, e)) ||
            n);
    return 3 < r && n && Object.defineProperty(i, e, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleWindFieldComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    tmpTrans = Transform_1.Transform.Create(),
    tmpVector = Vector_1.Vector.Create(),
    tmpVector2 = Vector_1.Vector.Create();
class WindFieldParams {
    constructor() {
        this.oxr = Vector_1.Vector.Create(), this.zKg = 0, this.s7 = 100, this.nun = 100, this.jvp = 10, this.qsr =
            void 0, this.$vp = 0
    }
    Init(t, i, e, o, s) {
        this.oxr.FromUeVector(i), this.zKg = t.DotProduct(this.oxr), this.s7 = Math.max(100, e), this.nun = Math
            .max(100, o), this.jvp = Math.max(10, s), this.$vp = 0
    }
    InitByConfig(t, i) {
        tmpTrans.FromUeTransform(t), tmpVector.Set(i.Offset?.X ?? 0, i.Offset?.Y ?? 0, i.Offset?.Z ?? 0), tmpTrans
            .TransformPosition(tmpVector, tmpVector), i.Direction ? tmpVector2.Set(i.Direction?.X ?? 0, i.Direction
                ?.Y ?? 0, i.Direction?.Z ?? 0) : tmpVector2.DeepCopy(Vector_1.Vector.UpVectorProxy), tmpTrans
            .TransformVector(tmpVector2, tmpVector2), this.Init(tmpVector, tmpVector2, i.WindFieldDepth, i
                .MaxAdditionalSpeed, i.SpeedTolerance), i.SpeedCurve && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Vehicle", 6, "LoadWindField SpeedCurve", ["path", i.SpeedCurve]), ResourceSystem_1
                .ResourceSystem.LoadAsync(i.SpeedCurve, UE.CurveFloat, t => {
                    this.qsr = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6,
                        "LoadWindField SpeedCurve Complete", ["curve", !!t])
                }))
    }
    GetVelocityInWindField(t, i) {
        let e = (t.DotProduct(this.oxr) - this.zKg) / this.s7;
        e = this.qsr ? this.qsr.GetFloatValue(e) : 1 - e, e = MathUtils_1.MathUtils.Clamp(e, 0, 1);
        t = this.nun * e;
        this.$vp = MathUtils_1.MathUtils.Clamp(this.$vp, t - this.jvp, t), this.oxr.Multiply(this.$vp, i)
    }
    ToString() {
        return `Direct: ${this.oxr.ToString()}, StartPos: ${this.zKg}, Length: ${this.s7}, MaxSpeed: ${this.nun}, Tolerance: ` +
            this.jvp
    }
}
let MotorcycleWindFieldComponent = MotorcycleWindFieldComponent_1 =
    class MotorcycleWindFieldComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Rne = void 0, this.Wvp = void 0, this.Hte = void 0, this.Kvp = new Map, this
                .Qvp = Vector_1.Vector.Create(), this.AIC = (t, i) => {
                    i ? void 0 !== this.Wvp && (this.Enable(this.Wvp, "WindField.InSoar"), this.Wvp = void 0) :
                        void 0 === this.Wvp && (this.Wvp = this.Disable("WindField.NoInSoar"))
                }
        }
        OnStart() {
            this.Hte = this.Entity.GetComponent(1);
            var t = this.Entity.GetComponent(221);
            return t ? (t.HasTag(-1809415382) || (this.Wvp = this.Disable("WindField.NoInSoar")), t
                .AddTagAddOrRemoveListener(-1809415382, this.AIC)) : this.Wvp = this.Disable(
                "WindField.NotInSoar"), this.Rne = this.Disable("WindField.NotUsed"), !0
        }
        OnEnd() {
            var t = this.Entity.GetComponent(221);
            return t && t.RemoveTagAddOrRemoveListener(-1809415382, this.AIC), !0
        }
        OnTick(t) {
            this.Qvp.Reset();
            for (var [, i] of this.Kvp) i.GetVelocityInWindField(this.Hte.ActorLocationProxy,
                MotorcycleWindFieldComponent_1.TmpVector), this.Qvp.AdditionEqual(MotorcycleWindFieldComponent_1
                .TmpVector);
            this.Qvp.IsNearlyZero() || (this.Qvp.MultiplyEqual(t * MathUtils_1.MathUtils.MillisecondToSecond), this
                .Hte?.AddActorWorldOffset(this.Qvp.ToUeVector(), "WindField", !0))
        }
        TestStartWindField() {
            var t = new WindFieldParams;
            t.Init(this.Hte.ActorLocationProxy, Vector_1.Vector.UpVectorProxy, 5e3, 1500, 10), this
                .StartWindFieldInternal(0, t)
        }
        TestEndWindField() {
            this.EndWindFieldInternal(0)
        }
        StartWindField(t, i, e) {
            var o;
            this.Kvp.has(t) ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "重复进入WindField", ["Motor", this
                .Hte?.Owner?.GetName()
            ], ["id", t]) : ((o = new WindFieldParams)
                .InitByConfig(i, e), this.StartWindFieldInternal(t, o))
        }
        EndWindField(t) {
            this.EndWindFieldInternal(t)
        }
        StartWindFieldInternal(t, i) {
            0 === this.Kvp.size && void 0 !== this.Rne && (this.Enable(this.Rne, "WindField.Used"), this.Rne =
                void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "WindFieldComp.StartWindField",
                ["id", t], ["Vehicle", this.Hte?.Owner?.GetName()], ["Params", i.ToString()]), this.Kvp.set(t,
                i)
        }
        EndWindFieldInternal(t) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 6, "WindFieldComp.EndWindField", ["id", t], [
                "Vehicle", this.Hte?.Owner?.GetName()
            ]), this.Kvp.delete(t), 0 === this.Kvp.size && void 0 === this.Rne && (this.Rne = this.Disable(
                "WindField.NotUsed"))
        }
    };
MotorcycleWindFieldComponent.TmpVector = Vector_1.Vector.Create(), MotorcycleWindFieldComponent =
    MotorcycleWindFieldComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(281)],
        MotorcycleWindFieldComponent), exports.MotorcycleWindFieldComponent = MotorcycleWindFieldComponent;
//# sourceMappingURL=MotorcycleWindFieldComponent.js.map
