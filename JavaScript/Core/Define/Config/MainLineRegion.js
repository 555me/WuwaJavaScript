"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MainLineRegion = void 0;
class MainLineRegion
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
    get RegionName()
    {
        return this.regionname()
    }
    get Order()
    {
        return this.order()
    }
    get IsFinalRegion()
    {
        return this.isfinalregion()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMainLineRegion(t, i)
    {
        return (i || new MainLineRegion).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    regionname()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    order()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isfinalregion()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.MainLineRegion = MainLineRegion;
//# sourceMappingURL=MainLineRegion.js.map
