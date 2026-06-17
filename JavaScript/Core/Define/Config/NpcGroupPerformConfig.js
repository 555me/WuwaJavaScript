"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NpcGroupPerformConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class NpcGroupPerformConfig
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
    get PerformMark()
    {

        return this.performmark()
    }
    get PerformType()
    {

        return this.performtype()
    }
    get RoleId()
    {

        return this.roleid()
    }
    get NpcType()
    {

        return this.npctype()
    }
    get RoleMontage()
    {

        return this.rolemontage()
    }
    get MaleVariantMontage()
    {

        return this.malevariantmontage()
    }
    get NpcAbp()
    {

        return this.npcabp()
    }
    get NpcAbpMontageId()
    {

        return this.npcabpmontageid()
    }
    get NpcMontage()
    {

        return this.npcmontage()
    }
    get RelativeOffset()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.relativeoffsetLength(); this.relativeoffset, this)
    }
    get RelativeZRotation()
    {

        return this.relativezrotation()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsNpcGroupPerformConfig(t, i)
    {

        return (i || new NpcGroupPerformConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    performmark(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    performtype()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    npctype(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    rolemontage(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    malevariantmontage(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    npcabp(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    npcabpmontageid()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    npcmontage(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetRelativeoffsetAt(t)
    {

        return this.relativeoffset(t)
    }
    relativeoffset(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    relativeoffsetLength()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    relativeoffsetArray()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    relativezrotation()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readFloat32(this.z7 + t) : 180
    }
}
exports.NpcGroupPerformConfig = NpcGroupPerformConfig;
//# sourceMappingURL=NpcGroupPerformConfig.js.map
