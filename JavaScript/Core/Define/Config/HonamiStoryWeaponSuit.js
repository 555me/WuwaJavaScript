"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryWeaponSuit = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class HonamiStoryWeaponSuit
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
    get WeaponPluginType()
    {

        return this.weaponplugintype()
    }
    get NeedNum()
    {

        return this.neednum()
    }
    get BuffTempId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bufftempidLength(); this.bufftempid, this)
    }
    get EnhanceLevel()
    {

        return this.enhancelevel()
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
    get DescSimple()
    {

        return this.descsimple()
    }
    get DescSimpleArgs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descsimpleargsLength(); this.descsimpleargs, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsHonamiStoryWeaponSuit(t, s)
    {

        return (s || new HonamiStoryWeaponSuit).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weaponplugintype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    neednum()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBufftempidAt(t)
    {

        return this.bufftempid(t)
    }
    bufftempid(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    bufftempidLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bufftempidArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    enhancelevel()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescargsAt(t)
    {

        return this.descargs(t)
    }
    descargs(t, s)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descargsLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    descsimple(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescsimpleargsAt(t)
    {

        return this.descsimpleargs(t)
    }
    descsimpleargs(t, s)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descsimpleargsLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.HonamiStoryWeaponSuit = HonamiStoryWeaponSuit;
//# sourceMappingURL=HonamiStoryWeaponSuit.js.map
