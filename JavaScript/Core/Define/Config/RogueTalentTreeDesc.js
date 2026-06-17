"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueTalentTreeDesc = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntArray_1 = require("./SubType/IntArray");
class RogueTalentTreeDesc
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
    get BaseDesc()
    {

        return this.basedesc()
    }
    get Args()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.argsLength(); this.args, this)
    }
    get Params()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.paramsLength(); this.params, this)
    }
    get TalentIcon()
    {

        return this.talenticon()
    }
    get TalentName()
    {

        return this.talentname()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRogueTalentTreeDesc(t, s)
    {

        return (s || new RogueTalentTreeDesc).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    basedesc(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetArgsAt(t, s)
    {

        return this.args(t)
    }
    args(t, s)
    {

        var e = this.J7.__offset(this.z7, 8);
        return e ? (s || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    argsLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetParamsAt(t)
    {

        return this.params(t)
    }
    params(t, s)
    {

        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    paramsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    talenticon(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    talentname(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.RogueTalentTreeDesc = RogueTalentTreeDesc;
//# sourceMappingURL=RogueTalentTreeDesc.js.map
