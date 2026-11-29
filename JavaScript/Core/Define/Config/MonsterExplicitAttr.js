"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MonsterExplicitAttr = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MonsterExplicitAttr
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
    get AttrId()
    {
        return this.attrid()
    }
    get LowerAttrList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.lowerattrlistLength(); this.lowerattrlist, this)
    }
    get Path()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.pathLength(); this.path, this)
    }
    get IconType()
    {
        return this.icontype()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMonsterExplicitAttr(t, i)
    {
        return (i || new MonsterExplicitAttr).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attrid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetLowerattrlistAt(t)
    {
        return this.lowerattrlist(t)
    }
    lowerattrlist(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    lowerattrlistLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    lowerattrlistArray()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetPathAt(t)
    {
        return this.path(t)
    }
    path(t, i)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    pathLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    icontype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.MonsterExplicitAttr = MonsterExplicitAttr;
//# sourceMappingURL=MonsterExplicitAttr.js.map
