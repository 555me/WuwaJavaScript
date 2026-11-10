"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DownLoadSubPackage = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DownLoadSubPackage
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
    get Version()
    {
        return this.version()
    }
    get SortId()
    {
        return this.sortid()
    }
    get Type()
    {
        return this.type()
    }
    get BelongBranch()
    {
        return this.belongbranch()
    }
    get Area()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.areaLength(); this.area, this)
    }
    get BelongKey()
    {
        return this.belongkey()
    }
    get Title()
    {
        return this.title()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDownLoadSubPackage(t, s)
    {
        return (s || new DownLoadSubPackage).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    version()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    belongbranch()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetAreaAt(t)
    {
        return this.area(t)
    }
    area(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    areaLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    areaArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    belongkey()
    {
        var t = this.J7.__offset(this.z7, 16);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    title(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.DownLoadSubPackage = DownLoadSubPackage;
//# sourceMappingURL=DownLoadSubPackage.js.map
