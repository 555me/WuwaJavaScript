"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RogueSkill = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RogueSkill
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
    get Icon()
    {

        return this.icon()
    }
    get SkillTypeText()
    {

        return this.skilltypetext()
    }
    get SkillName()
    {

        return this.skillname()
    }
    get SkillDesc()
    {

        return this.skilldesc()
    }
    get SkillDescParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skilldescparamLength(); this.skilldescparam, this)
    }
    get SkillResume()
    {

        return this.skillresume()
    }
    get SkillResumeParam()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skillresumeparamLength(); this.skillresumeparam, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRogueSkill(t, s)
    {

        return (s || new RogueSkill).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    skilltypetext(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    skillname(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    skilldesc(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetSkilldescparamAt(t)
    {

        return this.skilldescparam(t)
    }
    skilldescparam(t, s)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    skilldescparamLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skillresume(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetSkillresumeparamAt(t)
    {

        return this.skillresumeparam(t)
    }
    skillresumeparam(t, s)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    skillresumeparamLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RogueSkill = RogueSkill;
//# sourceMappingURL=RogueSkill.js.map
