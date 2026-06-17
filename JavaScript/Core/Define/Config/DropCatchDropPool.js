"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchDropPool = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class DropCatchDropPool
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
    get DropItemList()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.dropitemlistLength(); this.dropitemlistKey; this.dropitemlistValue, this)
    }
    dropitemlistKey(t)
    {

        return this.dropitemlist(t)?.key()
    }
    dropitemlistValue(t)
    {

        return this.dropitemlist(t)?.value()
    }
    get DropInitPosX()
    {

        return this.dropinitposx()
    }
    get DropTimeInterval()
    {

        return this.droptimeinterval()
    }
    get DropPosInterval()
    {

        return this.dropposinterval()
    }
    get TimeRange()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.timerangeLength(); this.timerange, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDropCatchDropPool(t, i)
    {

        return (i || new DropCatchDropPool).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDropitemlistAt(t, i)
    {

        return this.dropitemlist(t)
    }
    dropitemlist(t, i)
    {

        var r = this.J7.__offset(this.z7, 6);
        return r ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + r) + 4 * t); this.J7) : null
    }
    dropitemlistLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dropinitposx()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readFloat32(this.z7 + t) : 9999
    }
    droptimeinterval()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    dropposinterval()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    GetTimerangeAt(t)
    {

        return this.timerange(t)
    }
    timerange(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    timerangeLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    timerangeArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.DropCatchDropPool = DropCatchDropPool;
//# sourceMappingURL=DropCatchDropPool.js.map
