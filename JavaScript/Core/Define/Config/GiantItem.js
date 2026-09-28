"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantItem = void 0;
class GiantItem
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
    get AddStableValue()
    {
        return this.addstablevalue()
    }
    get Quality()
    {
        return this.quality()
    }
    get UnlockCondition()
    {
        return this.unlockcondition()
    }
    get GiantEcoType()
    {
        return this.giantecotype()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsGiantItem(t, i)
    {
        return (i || new GiantItem).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    addstablevalue()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    quality()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockcondition()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    giantecotype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.GiantItem = GiantItem;
//# sourceMappingURL=GiantItem.js.map
