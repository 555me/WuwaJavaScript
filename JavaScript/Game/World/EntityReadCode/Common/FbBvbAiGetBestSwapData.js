"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbBvbAiGetBestSwapData = void 0;
const UnionVarRefHelper_1 = require("../Var/UnionVarRefHelper");
class FbBvbAiGetBestSwapData
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.nA1 = !1;
        this.sA1 = void 0;
        this.aA1 = !1;
        this.hA1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbBvbAiGetBestSwapData(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get HandCard1Stored()
    {

        var t, e;
        return !this.nA1 && (this.nA1 = !0; t = this.FbDataInternal.handCard1StoredType(); e = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.sA1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.handCard1Stored(e)));
        this.sA1
    }
    get HandCard2Stored()
    {

        var t, e;
        return !this.aA1 && (this.aA1 = !0; t = this.FbDataInternal.handCard2StoredType(); e = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.hA1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.handCard2Stored(e)));
        this.hA1
    }
}
exports.FbBvbAiGetBestSwapData = FbBvbAiGetBestSwapData;
//# sourceMappingURL=FbBvbAiGetBestSwapData.js.map
