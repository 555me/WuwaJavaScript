"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbBvbAiRearrangeData = void 0;
const UnionVarRefHelper_1 = require("../Var/UnionVarRefHelper");
class FbBvbAiRearrangeData
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.Zw1 = !1;
        this.eA1 = void 0;
        this.Qw1 = !1;
        this.Kw1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbBvbAiRearrangeData(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get BoardCard()
    {

        var t, e;
        return !this.Zw1 && (this.Zw1 = !0; t = this.FbDataInternal.boardCardType(); e = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.eA1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.boardCard(e)));
        this.eA1
    }
    get BoardPos()
    {

        var t, e;
        return !this.Qw1 && (this.Qw1 = !0; t = this.FbDataInternal.boardPosType(); e = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.Kw1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.boardPos(e)));
        this.Kw1
    }
}
exports.FbBvbAiRearrangeData = FbBvbAiRearrangeData;
//# sourceMappingURL=FbBvbAiRearrangeData.js.map
