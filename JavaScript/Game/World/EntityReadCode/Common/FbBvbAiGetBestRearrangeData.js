"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbBvbAiGetBestRearrangeData = void 0;
const UnionVarRefHelper_1 = require("../Var/UnionVarRefHelper");
class FbBvbAiGetBestRearrangeData
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.tA1 = !1;
        this.iA1 = void 0;
        this.rA1 = !1;
        this.oA1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbBvbAiGetBestRearrangeData(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get HandCardStored()
    {

        var t, e;
        return !this.tA1 && (this.tA1 = !0; t = this.FbDataInternal.handCardStoredType(); e = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.iA1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.handCardStored(e)));
        this.iA1
    }
    get BoardPosStored()
    {

        var t, e;
        return !this.rA1 && (this.rA1 = !0; t = this.FbDataInternal.boardPosStoredType(); e = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.oA1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.boardPosStored(e)));
        this.oA1
    }
}
exports.FbBvbAiGetBestRearrangeData = FbBvbAiGetBestRearrangeData;
//# sourceMappingURL=FbBvbAiGetBestRearrangeData.js.map
