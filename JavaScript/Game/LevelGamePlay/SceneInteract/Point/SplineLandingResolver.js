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
        this.V0S = void 0;
        this.H0S = !1;
        this.j0S = void 0;
        this.$0S = void 0;
        this.W0S = void 0
    }
    Clear()
    {
        this.H0S = !1
    }
    GetResolvedLocation()
    {
        return this.H0S ? this.V0S : void 0
    }
    TryResolve(e, s, o, r)
    {
        if (this.H0S = !1, e && s)
        {
            this.V0S || (this.V0S = Vector_1.Vector.Create());
            let t = void 0;
            i = void 0;
            r?.IsValid() && (this.j0S && this.$0S && this.W0S || (this.j0S = Vector_1.Vector.Create(); this.$0S = Rotator_1.Rotator.Create(); this.W0S = Quat_1.Quat.Create()); this.j0S.FromUeVector(r.D_K2_GetActorLocation()); this.$0S.FromUeRotator(r.K2_GetActorRotation()); this.$0S.Quaternion(this.W0S); t = this.j0S; i = this.W0S);
            this.H0S = SplineLandingSelector_1.SplineLandingSelector.SelectLandingLocation(e, s, o; this.V0S, t, i)
        }
    }
}
exports.SplineLandingResolver = SplineLandingResolver;
//# sourceMappingURL=SplineLandingResolver.js.map
