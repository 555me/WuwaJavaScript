"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbSummonEntity = void 0;
const UnionSummonEntityTypeHelper_1 = require("./UnionSummonEntityTypeHelper");
class FbSummonEntity
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.lc1 = !1;
        this._c1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbSummonEntity(t)
    }
    get SummonEntityConfig()
    {

        var t, n;
        return !this.lc1 && (this.lc1 = !0; t = this.FbDataInternal.summonEntityConfigType(); n = UnionSummonEntityTypeHelper_1.UnionSummonEntityTypeHelper.GetUnionSummonEntityTypeObject(t)) && (this._c1 = UnionSummonEntityTypeHelper_1.UnionSummonEntityTypeHelper.ReadUnionSummonEntityType(t; this.FbDataInternal.summonEntityConfig(n)));
        this._c1
    }
}
exports.FbSummonEntity = FbSummonEntity;
//# sourceMappingURL=FbSummonEntity.js.map
