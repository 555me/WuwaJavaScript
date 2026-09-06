"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ProAddEntry = void 0;
class ProAddEntry
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get ProId()
    {
        return this.proid()
    }
    get IsPer()
    {
        return this.isper()
    }
    get ProValue()
    {
        return this.provalue()
    }
    __init(t, r)
    {
        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsProAddEntry(t, r)
    {
        return (r || new ProAddEntry).__init(t.readInt32(t.position()) + t.position(), t)
    }
    proid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isper()
    {
        var t = this.J7.__offset(this.z7, 6);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    provalue()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.ProAddEntry = ProAddEntry;
//# sourceMappingURL=ProAddEntry.js.map
