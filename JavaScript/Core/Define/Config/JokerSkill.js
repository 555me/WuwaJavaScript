"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.JokerSkill = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class JokerSkill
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
    get SkillDesc()
    {

        return this.skilldesc()
    }
    get ShortSkillDesc()
    {

        return this.shortskilldesc()
    }
    get SkillIconPath()
    {

        return this.skilliconpath()
    }
    get WhiteSkillIconPath()
    {

        return this.whiteskilliconpath()
    }
    get SkillPlayTexture()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skillplaytextureLength(); this.skillplaytexture, this)
    }
    get EffectPlayStrategy()
    {

        return this.effectplaystrategy()
    }
    get ShowGiveUpTip()
    {

        return this.showgiveuptip()
    }
    get HelpId()
    {

        return this.helpid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsJokerSkill(t, i)
    {

        return (i || new JokerSkill).__init(t.readInt32(t.position()) + t.position(), t)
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
    skilldesc(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    shortskilldesc(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    skilliconpath(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    whiteskilliconpath(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetSkillplaytextureAt(t)
    {

        return this.skillplaytexture(t)
    }
    skillplaytexture(t, i)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    skillplaytextureLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    effectplaystrategy()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showgiveuptip()
    {

        var t = this.J7.__offset(this.z7, 20);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    helpid()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.JokerSkill = JokerSkill;
//# sourceMappingURL=JokerSkill.js.map
