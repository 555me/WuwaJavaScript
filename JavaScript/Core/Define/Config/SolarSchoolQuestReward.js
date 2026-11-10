"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SolarSchoolQuestReward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SolarSchoolQuestReward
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
    get Desc()
    {
        return this.desc()
    }
    get Sort()
    {
        return this.sort()
    }
    get ConditionId()
    {
        return this.conditionid()
    }
    get LocalCondition()
    {
        return this.localcondition()
    }
    get TxtHelpInfo()
    {
        return this.txthelpinfo()
    }
    get RewardProgress()
    {
        return this.rewardprogress()
    }
    get JumpMap()
    {
        return this.jumpmap()
    }
    get JumpSchedule()
    {
        return this.jumpschedule()
    }
    get JumpFriend()
    {
        return this.jumpfriend()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSolarSchoolQuestReward(t, s)
    {
        return (s || new SolarSchoolQuestReward).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    sort()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditionid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    localcondition()
    {
        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    txthelpinfo(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    rewardprogress()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    jumpmap()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
    jumpschedule()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
    jumpfriend()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
}
exports.SolarSchoolQuestReward = SolarSchoolQuestReward;
//# sourceMappingURL=SolarSchoolQuestReward.js.map
