"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GaChaShare = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GaChaShare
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
    get Type()
    {
        return this.type()
    }
    get ShareTypes()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.sharetypesLength(); this.sharetypes, this)
    }
    get Desc()
    {
        return this.desc()
    }
    get SharePic()
    {
        return this.sharepic()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGaChaShare(t, s)
    {
        return (s || new GaChaShare).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSharetypesAt(t)
    {
        return this.sharetypes(t)
    }
    sharetypes(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    sharetypesLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    sharetypesArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    sharepic(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.GaChaShare = GaChaShare;
//# sourceMappingURL=GaChaShare.js.map
