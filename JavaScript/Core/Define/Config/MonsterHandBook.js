"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MonsterHandBook = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MonsterHandBook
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
    get MonsterId()
    {

        return this.monsterid()
    }
    get Type()
    {

        return this.type()
    }
    get Name()
    {

        return this.name()
    }
    get Classification()
    {

        return this.classification()
    }
    get MeshId()
    {

        return this.meshid()
    }
    get Descrtption()
    {

        return this.descrtption()
    }
    get HandBookBp()
    {

        return this.handbookbp()
    }
    get MonsterBodyType()
    {

        return this.monsterbodytype()
    }
    get HandBookCamera()
    {

        return this.handbookcamera()
    }
    get ResistanceElement()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.resistanceelementLength(); this.resistanceelement, this)
    }
    get SortId()
    {

        return this.sortid()
    }
    get IsSkin()
    {

        return this.isskin()
    }
    get OriginalFormInfoId()
    {

        return this.originalforminfoid()
    }
    get DefaultUnlock()
    {

        return this.defaultunlock()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMonsterHandBook(t, s)
    {

        return (s || new MonsterHandBook).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    monsterid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    classification()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 16
    }
    meshid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    descrtption(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    handbookbp(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    monsterbodytype()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    handbookcamera(t)
    {

        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetResistanceelementAt(t)
    {

        return this.resistanceelement(t)
    }
    resistanceelement(t)
    {

        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    resistanceelementLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    resistanceelementArray()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isskin()
    {

        var t = this.J7.__offset(this.z7, 28);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    originalforminfoid()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultunlock()
    {

        var t = this.J7.__offset(this.z7, 32);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.MonsterHandBook = MonsterHandBook;
//# sourceMappingURL=MonsterHandBook.js.map
