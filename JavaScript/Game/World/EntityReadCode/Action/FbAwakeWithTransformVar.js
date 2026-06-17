"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbAwakeWithTransformVar = void 0;
const UnionVarRefHelper_1 = require("../Var/UnionVarRefHelper");
class FbAwakeWithTransformVar
{

    constructor(r)
    {

        this.FbDataInternal = r;
        this.u_h = !1;
        this.f8o = void 0;
        this.z11 = !1;
        this.J11 = void 0
    }
    static Create(r)
    {

        if (r) return new FbAwakeWithTransformVar(r)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get TransformVar()
    {

        var r, t;
        return !this.z11 && (this.z11 = !0; r = this.FbDataInternal.transformVarType(); t = UnionVarRefHelper_1.UnionVarRefHelper.GetUnionVarRefObject(r)) && (this.J11 = UnionVarRefHelper_1.UnionVarRefHelper.ReadUnionVarRef(r; this.FbDataInternal.transformVar(t)));
        this.J11
    }
}
exports.FbAwakeWithTransformVar = FbAwakeWithTransformVar;
//# sourceMappingURL=FbAwakeWithTransformVar.js.map
