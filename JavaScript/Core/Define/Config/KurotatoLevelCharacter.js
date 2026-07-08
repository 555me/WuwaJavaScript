"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoLevelCharacter = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoLevelCharacter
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
    get CharacterId()
    {
        return this.characterid()
    }
    get LevelId()
    {
        return this.levelid()
    }
    get InitItemIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.inititemidsLength(); this.inititemids, this)
    }
    get InitWeaponIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.initweaponidsLength(); this.initweaponids, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsKurotatoLevelCharacter(t, i)
    {
        return (i || new KurotatoLevelCharacter).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    characterid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInititemidsAt(t)
    {
        return this.inititemids(t)
    }
    inititemids(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    inititemidsLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    inititemidsArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetInitweaponidsAt(t)
    {
        return this.initweaponids(t)
    }
    initweaponids(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    initweaponidsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initweaponidsArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.KurotatoLevelCharacter = KurotatoLevelCharacter;
//# sourceMappingURL=KurotatoLevelCharacter.js.map
