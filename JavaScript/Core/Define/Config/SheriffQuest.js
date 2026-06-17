"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffQuest = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntString_1 = require("./SubType/DicIntString");
class SheriffQuest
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
    get SheriffZoneId()
    {
        return this.sheriffzoneid()
    }
    get QuestId()
    {
        return this.questid()
    }
    get MarkId()
    {
        return this.markid()
    }
    get QuestType()
    {
        return this.questtype()
    }
    get UnlockConditionGroupId()
    {
        return this.unlockconditiongroupid()
    }
    get UnFinishDesc()
    {
        return this.unfinishdesc()
    }
    get GlobalVar()
    {
        return this.globalvar()
    }
    get FinishedDescDic()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.finisheddescdicLength(); this.finisheddescdicKey; this.finisheddescdicValue, this)
    }
    finisheddescdicKey(t)
    {
        return this.finisheddescdic(t)?.key()
    }
    finisheddescdicValue(t)
    {
        return this.finisheddescdic(t)?.value()
    }
    get Picture()
    {
        return this.picture()
    }
    get TextVisibleScale()
    {
        return this.textvisiblescale()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSheriffQuest(t, i)
    {
        return (i || new SheriffQuest).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sheriffzoneid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questtype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unfinishdesc(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    globalvar(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetFinisheddescdicAt(t, i)
    {
        return this.finisheddescdic(t)
    }
    finisheddescdic(t, i)
    {
        var s = this.J7.__offset(this.z7, 20);
        return s ? (i || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    finisheddescdicLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    picture(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    textvisiblescale()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SheriffQuest = SheriffQuest;
//# sourceMappingURL=SheriffQuest.js.map
