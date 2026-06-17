"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbBvbAiDeployData = void 0;
const UnionVarRefHelper_1 = require("../Var/UnionVarRefHelper");
class FbBvbAiDeployData
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.$w1 = !1;
        this.Ww1 = void 0;
        this.Qw1 = !1;
        this.Kw1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbBvbAiDeployData(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get HandCard()
    {

        var t, e;
        return !this.$w1 && (this.$w1 = !0; t = this.FbDataInternal.handCardType(); e = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.Ww1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.handCard(e)));
        this.Ww1
    }
    get BoardPos()
    {

        var t, e;
        return !this.Qw1 && (this.Qw1 = !0; t = this.FbDataInternal.boardPosType(); e = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.Kw1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.boardPos(e)));
        this.Kw1
    }
}
exports.FbBvbAiDeployData = FbBvbAiDeployData;
//# sourceMappingURL=FbBvbAiDeployData.js.map
