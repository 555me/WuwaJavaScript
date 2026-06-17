"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbBvbAiDiscardData = void 0;
const UnionVarRefHelper_1 = require("../Var/UnionVarRefHelper");
class FbBvbAiDiscardData
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.Xw1 = !1;
        this.Yw1 = void 0;
        this.zw1 = !1;
        this.Jw1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbBvbAiDiscardData(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get ReserveHandCard()
    {

        var t, i;
        return !this.Xw1 && (this.Xw1 = !0; t = this.FbDataInternal.reserveHandCardType(); i = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(t)) && (this.Yw1 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(t; this.FbDataInternal.reserveHandCard(i)));
        this.Yw1
    }
    get Strategy()
    {

        return this.zw1 || (this.zw1 = !0; this.Jw1 = this.FbDataInternal.strategy());
        this.Jw1
    }
}
exports.FbBvbAiDiscardData = FbBvbAiDiscardData;
//# sourceMappingURL=FbBvbAiDiscardData.js.map
