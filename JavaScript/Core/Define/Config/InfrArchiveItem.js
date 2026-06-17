"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InfrArchiveItem = void 0;
class InfrArchiveItem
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
    get ItemId()
    {

        return this.itemid()
    }
    get AccessPath()
    {

        return this.accesspath()
    }
    get InfoDisplayId()
    {

        return this.infodisplayid()
    }
    get EffectId()
    {

        return this.effectid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsInfrArchiveItem(t, i)
    {

        return (i || new InfrArchiveItem).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    accesspath()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    infodisplayid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    effectid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.InfrArchiveItem = InfrArchiveItem;
//# sourceMappingURL=InfrArchiveItem.js.map
