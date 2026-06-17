"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbInteractPointIconConfig = void 0;
class FbInteractPointIconConfig
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.lk1 = !1;
        this._k1 = 0
    }
    static Create(t)
    {

        if (t) return new FbInteractPointIconConfig(t)
    }
    get MaxShowDistance()
    {

        return this.lk1 || (this.lk1 = !0; this._k1 = this.FbDataInternal.maxShowDistance());
        this._k1
    }
}
exports.FbInteractPointIconConfig = FbInteractPointIconConfig;
//# sourceMappingURL=FbInteractPointIconConfig.js.map
