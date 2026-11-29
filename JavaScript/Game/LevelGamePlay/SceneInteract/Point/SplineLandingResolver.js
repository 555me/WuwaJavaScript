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
        this.XWS = void 0;
        this.YWS = !1;
        this.zWS = void 0;
        this.JWS = void 0;
        this.ZWS = void 0
    }
    Clear()
    {
        this.YWS = !1
    }
    GetResolvedLocation()
    {
        return this.YWS ? this.XWS : void 0
    }
    TryResolve(e, s, o, r)
    {
        if (this.YWS = !1, e && s)
        {
            this.XWS || (this.XWS = Vector_1.Vector.Create());
            let t = void 0;
            i = void 0;
            r?.IsValid() && (this.zWS && this.JWS && this.ZWS || (this.zWS = Vector_1.Vector.Create(); this.JWS = Rotator_1.Rotator.Create(); this.ZWS = Quat_1.Quat.Create()); this.zWS.FromUeVector(r.D_K2_GetActorLocation()); this.JWS.FromUeRotator(r.K2_GetActorRotation()); this.JWS.Quaternion(this.ZWS); t = this.zWS; i = this.ZWS);
            this.YWS = SplineLandingSelector_1.SplineLandingSelector.SelectLandingLocation(e, s, o; this.XWS, t, i)
        }
    }
}
exports.SplineLandingResolver = SplineLandingResolver;
//# sourceMappingURL=SplineLandingResolver.js.map
