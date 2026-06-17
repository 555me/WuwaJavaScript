"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbBvbAiSwapData = void 0;
const UnionVarRefHelper_1 = require("../Var/UnionVarRefHelper");
class FbBvbAiSwapData
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.lA1 = !1;
        this._A1 = void 0;
        this.uA1 = !1;
        this.cA1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbBvbAiSwapData(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get BoardCard1()
    {

        var t, i;
        return !this.lA1 && (this.lA1 = !0; t = this.FbDataInternal.boardCard1Type(); i = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this._A1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.boardCard1(i)));
        this._A1
    }
    get BoardCard2()
    {

        var t, i;
        return !this.uA1 && (this.uA1 = !0; t = this.FbDataInternal.boardCard2Type(); i = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.cA1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.boardCard2(i)));
        this.cA1
    }
}
exports.FbBvbAiSwapData = FbBvbAiSwapData;
//# sourceMappingURL=FbBvbAiSwapData.js.map
