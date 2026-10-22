"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SplineLandingResolver = void 0;
const Quat_1 = require("../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
SplineLandingSelector_1 = require("./SplineLandingSelector");
class SplineLandingResolver
{
    constructor()
    {
        this.OPS = void 0;
        this.qPS = !1;
        this.NPS = void 0;
        this.VPS = void 0;
        this.HPS = void 0
    }
    Clear()
    {
        this.qPS = !1
    }
    GetResolvedLocation()
    {
        return this.qPS ? this.OPS : void 0
    }
    TryResolve(e, s, o, r)
    {
        if (this.qPS = !1, e && s)
        {
            this.OPS || (this.OPS = Vector_1.Vector.Create());
            let t = void 0;
            i = void 0;
            r?.IsValid() && (this.NPS && this.VPS && this.HPS || (this.NPS = Vector_1.Vector.Create(); this.VPS = Rotator_1.Rotator.Create(); this.HPS = Quat_1.Quat.Create()); this.NPS.FromUeVector(r.D_K2_GetActorLocation()); this.VPS.FromUeRotator(r.K2_GetActorRotation()); this.VPS.Quaternion(this.HPS); t = this.NPS; i = this.HPS);
            this.qPS = SplineLandingSelector_1.SplineLandingSelector.SelectLandingLocation(e, s, o; this.OPS, t, i)
        }
    }
}
exports.SplineLandingResolver = SplineLandingResolver;
//# sourceMappingURL=SplineLandingResolver.js.map
