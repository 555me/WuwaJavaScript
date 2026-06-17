"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseMonster = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TrapDefenseMonster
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
    get Name()
    {

        return this.name()
    }
    get Desc()
    {

        return this.desc()
    }
    get DescArgs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descargsLength(); this.descargs, this)
    }
    get MonsterType()
    {

        return this.monstertype()
    }
    get SimpleCombatSubtypeId()
    {

        return this.simplecombatsubtypeid()
    }
    get InitBuffs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.initbuffsLength(); this.initbuffs, this)
    }
    get DropGold()
    {

        return this.dropgold()
    }
    get Deathrattle()
    {

        return this.deathrattle()
    }
    get CampDamage()
    {

        return this.campdamage()
    }
    get Tag()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.tagLength(); this.tag, this)
    }
    get TagDesc()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.tagdescLength(); this.tagdesc, this)
    }
    get AttrShow()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.attrshowLength(); this.attrshow, this)
    }
    get Sort()
    {

        return this.sort()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTrapDefenseMonster(t, s)
    {

        return (s || new TrapDefenseMonster).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescargsAt(t)
    {

        return this.descargs(t)
    }
    descargs(t, s)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descargsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    monstertype()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplecombatsubtypeid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInitbuffsAt(t)
    {

        return this.initbuffs(t)
    }
    initbuffs(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    initbuffsLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initbuffsArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    dropgold()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    deathrattle()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    campdamage()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTagAt(t)
    {

        return this.tag(t)
    }
    tag(t)
    {

        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    tagLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tagArray()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTagdescAt(t)
    {

        return this.tagdesc(t)
    }
    tagdesc(t, s)
    {

        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tagdescLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetAttrshowAt(t)
    {

        return this.attrshow(t)
    }
    attrshow(t)
    {

        var s = this.J7.__offset(this.z7, 28);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    attrshowLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attrshowArray()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    sort()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TrapDefenseMonster = TrapDefenseMonster;
//# sourceMappingURL=TrapDefenseMonster.js.map
