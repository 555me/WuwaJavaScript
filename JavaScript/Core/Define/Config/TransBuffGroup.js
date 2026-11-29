"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TransBuffGroup = void 0;
class TransBuffGroup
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
    get GroupId()
    {
        return this.groupid()
    }
    get SrcBuff()
    {
        return this.srcbuff()
    }
    get DstBuff()
    {
        return this.dstbuff()
    }
    get TransStack()
    {
        return this.transstack()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTransBuffGroup(t, s)
    {
        return (s || new TransBuffGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    srcbuff()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt64(this.z7 + t) : BigInt("0")
    }
    dstbuff()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt64(this.z7 + t) : BigInt("0")
    }
    transstack()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TransBuffGroup = TransBuffGroup;
//# sourceMappingURL=TransBuffGroup.js.map
