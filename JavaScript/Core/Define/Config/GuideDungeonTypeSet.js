"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuideDungeonTypeSet = void 0;
class GuideDungeonTypeSet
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
    get InstType()
    {

        return this.insttype()
    }
    get InstSubType()
    {

        return this.instsubtype()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsGuideDungeonTypeSet(t, e)
    {

        return (e || new GuideDungeonTypeSet).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    insttype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instsubtype()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.GuideDungeonTypeSet = GuideDungeonTypeSet;
//# sourceMappingURL=GuideDungeonTypeSet.js.map
