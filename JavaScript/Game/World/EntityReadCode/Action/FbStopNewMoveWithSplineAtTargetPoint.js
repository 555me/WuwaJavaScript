"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbStopNewMoveWithSplineAtTargetPoint = void 0;
class FbStopNewMoveWithSplineAtTargetPoint
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.ac1 = !1;
        this.hc1 = 0
    }
    static Create(t)
    {

        if (t) return new FbStopNewMoveWithSplineAtTargetPoint(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get PointId()
    {

        return this.ac1 || (this.ac1 = !0; this.hc1 = this.FbDataInternal.pointId());
        this.hc1
    }
}
exports.FbStopNewMoveWithSplineAtTargetPoint = FbStopNewMoveWithSplineAtTargetPoint;
//# sourceMappingURL=FbStopNewMoveWithSplineAtTargetPoint.js.map
