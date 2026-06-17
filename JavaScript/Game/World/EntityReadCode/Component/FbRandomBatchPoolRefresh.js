"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbRandomBatchPoolRefresh = void 0;
const UnionEntityBatchHelper_1 = require("./UnionEntityBatchHelper");
class FbRandomBatchPoolRefresh
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.Sw1 = !1;
        this.Mw1 = void 0;
        this.Ew1 = !1;
        this.Iw1 = !1
    }
    static Create(t)
    {

        if (t) return new FbRandomBatchPoolRefresh(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get EntityBatches()
    {

        if (!this.Sw1)
        {

            this.Sw1 = !0;
            this.Mw1 = new Array;
            var i = this.FbDataInternal.entityBatchesLength();
            if (i)
                for (let t = 0; t < i;
                    ++t)
                {

                    var s = this.FbDataInternal.entityBatchesType(t);
                    e = UnionEntityBatchHelper_1.UnionEntityBatchHelper.GetUnionEntityBatchObject(s);
                    e && void 0 !== (s = UnionEntityBatchHelper_1.UnionEntityBatchHelper.ReadUnionEntityBatch(s; this.FbDataInternal.entityBatches(t, e))) && this.Mw1.push(s)
                }
        }
        return this.Mw1
    }
    get IsRestartAfterAllBatchesFinished()
    {

        return this.Ew1 || (this.Ew1 = !0; this.Iw1 = this.FbDataInternal.isRestartAfterAllBatchesFinished());
        this.Iw1
    }
}
exports.FbRandomBatchPoolRefresh = FbRandomBatchPoolRefresh;
//# sourceMappingURL=FbRandomBatchPoolRefresh.js.map
