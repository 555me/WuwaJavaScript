"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AdventureTaskChapterV2 = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AdventureTaskChapterV2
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
    get Sort()
    {
        return this.sort()
    }
    get Name()
    {
        return this.name()
    }
    get DropId()
    {
        return this.dropid()
    }
    get Roles()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.rolesLength(); this.roles, this)
    }
    get LevelUnlockCount()
    {
        return this.levelunlockcount()
    }
    get RewardUnlockCount()
    {
        return this.rewardunlockcount()
    }
    get LockedDesc()
    {
        return this.lockeddesc()
    }
    get ChapterTitle()
    {
        return this.chaptertitle()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsAdventureTaskChapterV2(t, s)
    {
        return (s || new AdventureTaskChapterV2).__init(t.readInt32(t.position()) + t.position(), t)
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
    sort()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRolesAt(t)
    {
        return this.roles(t)
    }
    roles(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    rolesLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rolesArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    levelunlockcount()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardunlockcount()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lockeddesc(t)
    {
        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    chaptertitle(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.AdventureTaskChapterV2 = AdventureTaskChapterV2;
//# sourceMappingURL=AdventureTaskChapterV2.js.map
