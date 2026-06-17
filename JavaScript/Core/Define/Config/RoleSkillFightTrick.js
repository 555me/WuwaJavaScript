"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleSkillFightTrick = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleSkillFightTrick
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
    get RoleId()
    {

        return this.roleid()
    }
    get SkillTitle()
    {

        return this.skilltitle()
    }
    get SkillDesc()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skilldescLength(); this.skilldesc, this)
    }
    get Type()
    {

        return this.type()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoleSkillFightTrick(t, i)
    {

        return (i || new RoleSkillFightTrick).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skilltitle(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetSkilldescAt(t)
    {

        return this.skilldesc(t)
    }
    skilldesc(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    skilldescLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skilldescArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RoleSkillFightTrick = RoleSkillFightTrick;
//# sourceMappingURL=RoleSkillFightTrick.js.map
