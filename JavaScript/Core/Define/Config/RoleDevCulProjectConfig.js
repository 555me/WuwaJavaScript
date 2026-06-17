"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevCulProjectConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleDevCulProjectConfig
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
    get RoleLvUp()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rolelvupLength(); this.rolelvup, this)
    }
    get WeaponLvUp()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.weaponlvupLength(); this.weaponlvup, this)
    }
    get SkillLvUp()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skilllvupLength(); this.skilllvup, this)
    }
    get UnknownItemId()
    {

        return this.unknownitemid()
    }
    get UnknownItemIcon()
    {

        return this.unknownitemicon()
    }
    get OverflowExperience()
    {

        return this.overflowexperience()
    }
    get WeaponQualityThreshold()
    {

        return this.weaponqualitythreshold()
    }
    get PhantomNumThreshold()
    {

        return this.phantomnumthreshold()
    }
    get PhantomQualityThreshold()
    {

        return this.phantomqualitythreshold()
    }
    get PhantomLevelThreshold()
    {

        return this.phantomlevelthreshold()
    }
    get PhantomSpecialGroupList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.phantomspecialgrouplistLength(); this.phantomspecialgrouplist, this)
    }
    get PopTipsTime()
    {

        return this.poptipstime()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoleDevCulProjectConfig(t, i)
    {

        return (i || new RoleDevCulProjectConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRolelvupAt(t)
    {

        return this.rolelvup(t)
    }
    rolelvup(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rolelvupLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rolelvupArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetWeaponlvupAt(t)
    {

        return this.weaponlvup(t)
    }
    weaponlvup(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    weaponlvupLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    weaponlvupArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSkilllvupAt(t)
    {

        return this.skilllvup(t)
    }
    skilllvup(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    skilllvupLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skilllvupArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    unknownitemid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unknownitemicon(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    overflowexperience()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weaponqualitythreshold()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    phantomnumthreshold()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    phantomqualitythreshold()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    phantomlevelthreshold()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPhantomspecialgrouplistAt(t)
    {

        return this.phantomspecialgrouplist(t)
    }
    phantomspecialgrouplist(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    phantomspecialgrouplistLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    phantomspecialgrouplistArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    poptipstime()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RoleDevCulProjectConfig = RoleDevCulProjectConfig;
//# sourceMappingURL=RoleDevCulProjectConfig.js.map
