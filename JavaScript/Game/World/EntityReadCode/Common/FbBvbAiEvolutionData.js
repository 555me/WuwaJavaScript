"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbBvbAiEvolutionData = void 0;
const UnionVarRefHelper_1 = require("../Var/UnionVarRefHelper");
class FbBvbAiEvolutionData
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.$w1 = !1;
        this.Ww1 = void 0;
        this.Zw1 = !1;
        this.eA1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbBvbAiEvolutionData(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get HandCard()
    {

        var t, i;
        return !this.$w1 && (this.$w1 = !0; t = this.FbDataInternal.handCardType(); i = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.Ww1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.handCard(i)));
        this.Ww1
    }
    get BoardCard()
    {

        var t, i;
        return !this.Zw1 && (this.Zw1 = !0; t = this.FbDataInternal.boardCardType(); i = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.eA1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.boardCard(i)));
        this.eA1
    }
}
exports.FbBvbAiEvolutionData = FbBvbAiEvolutionData;
//# sourceMappingURL=FbBvbAiEvolutionData.js.map
