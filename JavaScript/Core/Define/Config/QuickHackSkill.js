"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackSkill = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class QuickHackSkill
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
    get SkillName()
    {

        return this.skillname()
    }
    get SkillDescribe()
    {

        return this.skilldescribe()
    }
    get SkillTag()
    {

        return this.skilltag()
    }
    get Icon()
    {

        return this.icon()
    }
    get TargetType()
    {

        return this.targettype()
    }
    get RamCost()
    {

        return this.ramcost()
    }
    get SelfBuffIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.selfbuffidsLength(); this.selfbuffids, this)
    }
    get TargetBuffIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.targetbuffidsLength(); this.targetbuffids, this)
    }
    get UsageCount()
    {

        return this.usagecount()
    }
    get Duration()
    {

        return this.duration()
    }
    get ExtraEffectList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.extraeffectlistLength(); this.extraeffectlist, this)
    }
    get ExtraConditionType()
    {

        return this.extraconditiontype()
    }
    get ExtraConditionParams()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.extraconditionparamsLength(); this.extraconditionparams, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsQuickHackSkill(t, i)
    {

        return (i || new QuickHackSkill).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skillname(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    skilldescribe(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    skilltag(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    targettype()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ramcost()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSelfbuffidsAt(t)
    {

        return this.selfbuffids(t)
    }
    selfbuffids(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    selfbuffidsLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    selfbuffidsArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTargetbuffidsAt(t)
    {

        return this.targetbuffids(t)
    }
    targetbuffids(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readFloat64(this.J7.__vector(this.z7 + i) + 8 * t) : 0
    }
    targetbuffidsLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    targetbuffidsArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    usagecount()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
    duration()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetExtraeffectlistAt(t)
    {

        return this.extraeffectlist(t)
    }
    extraeffectlist(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    extraeffectlistLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    extraeffectlistArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    extraconditiontype(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetExtraconditionparamsAt(t)
    {

        return this.extraconditionparams(t)
    }
    extraconditionparams(t, i)
    {

        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    extraconditionparamsLength()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.QuickHackSkill = QuickHackSkill;
//# sourceMappingURL=QuickHackSkill.js.map
