"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbCountDangoOverTargetLevel = void 0;
class FbCountDangoOverTargetLevel
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.o01 = !1;
        this.n01 = 0;
        this.s01 = !1;
        this.a01 = 0
    }
    static Create(t)
    {

        if (t) return new FbCountDangoOverTargetLevel(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get TargetNumber()
    {

        return this.o01 || (this.o01 = !0; this.n01 = this.FbDataInternal.targetNumber());
        this.n01
    }
    get TargetLevel()
    {

        return this.s01 || (this.s01 = !0; this.a01 = this.FbDataInternal.targetLevel());
        this.a01
    }
}
exports.FbCountDangoOverTargetLevel = FbCountDangoOverTargetLevel;
//# sourceMappingURL=FbCountDangoOverTargetLevel.js.map
