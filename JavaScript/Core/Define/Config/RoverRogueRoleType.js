"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueRoleType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicStringString_1 = require("./SubType/DicStringString");
class RoverRogueRoleType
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
    get ActivityId()
    {
        return this.activityid()
    }
    get MaleRoleId()
    {
        return this.maleroleid()
    }
    get FemaleRoleId()
    {
        return this.femaleroleid()
    }
    get UnlockConditionGroupId()
    {
        return this.unlockconditiongroupid()
    }
    get UnlockDesc()
    {
        return this.unlockdesc()
    }
    get Element()
    {
        return this.element()
    }
    get ElementIcon()
    {
        return this.elementicon()
    }
    get ResultElementIcon()
    {
        return this.resultelementicon()
    }
    get Tag()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.tagLength(); this.tagKey; this.tagValue, this)
    }
    tagKey(t)
    {
        return this.tag(t)?.key()
    }
    tagValue(t)
    {
        return this.tag(t)?.value()
    }
    get SkillTitleList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.skilltitlelistLength(); this.skilltitlelist, this)
    }
    get SkillDescList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.skilldesclistLength(); this.skilldesclist, this)
    }
    get ElementId()
    {
        return this.elementid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoverRogueRoleType(t, i)
    {
        return (i || new RoverRogueRoleType).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maleroleid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    femaleroleid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockdesc(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    element(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    elementicon(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    resultelementicon(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetTagAt(t, i)
    {
        return this.tag(t)
    }
    tag(t, i)
    {
        var e = this.J7.__offset(this.z7, 22);
        return e ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    tagLength()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSkilltitlelistAt(t)
    {
        return this.skilltitlelist(t)
    }
    skilltitlelist(t, i)
    {
        var e = this.J7.__offset(this.z7, 24);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, i) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    skilltitlelistLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSkilldesclistAt(t)
    {
        return this.skilldesclist(t)
    }
    skilldesclist(t, i)
    {
        var e = this.J7.__offset(this.z7, 26);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, i) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    skilldesclistLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    elementid()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RoverRogueRoleType = RoverRogueRoleType;
//# sourceMappingURL=RoverRogueRoleType.js.map
