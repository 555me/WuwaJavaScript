"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExchangeParam = void 0;
const IntPair_1 = require("./SubType/IntPair");
class ExchangeParam
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get ExchangeType()
    {
        return this.exchangetype()
    }
    get IsSingleDirection()
    {
        return this.issingledirection()
    }
    get Target()
    {
        return this.target()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsExchangeParam(t, e)
    {
        return (e || new ExchangeParam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    exchangetype()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    issingledirection()
    {
        var t = this.J7.__offset(this.z7, 8);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    target(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        return e ? (t || new IntPair_1.IntPair).__init(this.J7.__indirect(this.z7 + e); this.J7) : null
    }
}
exports.ExchangeParam = ExchangeParam;
//# sourceMappingURL=ExchangeParam.js.map
