"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbSequenceBatchRefresh = void 0;
const UnionEntityBatchHelper_1 = require("./UnionEntityBatchHelper");
class FbSequenceBatchRefresh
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

        if (t) return new FbSequenceBatchRefresh(t)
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
            var e = this.FbDataInternal.entityBatchesLength();
            if (e)
                for (let t = 0; t < e;
                    ++t)
                {

                    var i = this.FbDataInternal.entityBatchesType(t);
                    s = UnionEntityBatchHelper_1.UnionEntityBatchHelper.GetUnionEntityBatchObject(i);
                    s && void 0 !== (i = UnionEntityBatchHelper_1.UnionEntityBatchHelper.ReadUnionEntityBatch(i; this.FbDataInternal.entityBatches(t, s))) && this.Mw1.push(i)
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
exports.FbSequenceBatchRefresh = FbSequenceBatchRefresh;
//# sourceMappingURL=FbSequenceBatchRefresh.js.map
