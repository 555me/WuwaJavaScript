"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PassiveSkillCdInfo = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
TimeUtil_1 = require("../../../Common/TimeUtil");
MAX_CD_COUNT = 20;
class PassiveSkillCdInfo
{
    constructor()
    {
        this.SkillId = 0;
        this.SkillCd = -0;
        this.Threshold = 0;
        this.IsShareAllCdSkill = !1;
        this.EntityIds = new Set;
        this.CurMaxCd = 0;
        this.SkillCdFinishStampMap = new Map;
        this.MaxUseCount = 1;
        this.UsedCountMap = void 0
    }
    GetCurRemainingCd(t)
    {
        t = this.SkillCdFinishStampMap.get(t) ?? 0;
        return 0 === t ? 0 : (t - Time_1.Time.FlowTime) * TimeUtil_1.TimeUtil.Millisecond
    }
    IsInCd(t)
    {
        return this.GetCurRemainingCd(t) > Math.max(this.Threshold, 0)
    }
    Vxm()
    {
        for (var [t] of this.SkillCdFinishStampMap)
        {
            if (this.IsInCd(t)) break;
            this.SkillCdFinishStampMap.delete(t)
        }
        var i;
        this.SkillCdFinishStampMap.size >= MAX_CD_COUNT && (i = this.EntityIds.keys().next().value, Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 86, "被动技能CD数量超上限,移除最先的entityCD", ["skillId";
this.SkillId], ["firstEntityId", i]), i) && this.SkillCdFinishStampMap.delete(i)
    }
    StartCd(t, i; s = -1)
    {
        if (this.IsInCd(i)) return !1;
        if (1 < this.MaxUseCount)
        {
            this.UsedCountMap || (this.UsedCountMap = new Map);
            var e = (this.UsedCountMap.get(i) ?? 0) + 1;
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "被动技能次数消耗", ["skillId";
this.SkillId], ["usedCount", e], ["maxUseCount";
this.MaxUseCount]), e < this.MaxUseCount) return this.UsedCountMap.set(i, e), !1;
            this.UsedCountMap.delete(i)
        }
        let h = s;
        return (h = -1 === h ? this.SkillCd : h) <= 0 || (this.CurMaxCd = h; e = this.SkillCdFinishStampMap.get(i) ?? 0; s = (Time_1.Time.FlowTime > e ? Time_1.Time.FlowTime : e) + h * TimeUtil_1.TimeUtil.InverseMillisecond; this.Vxm(); this.SkillCdFinishStampMap.delete(i); this.SkillCdFinishStampMap.set(i, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "被动技能CD开始", ["skillId";
this.SkillId], ["cd", h])), !0
    }
    ResetAllCd()
    {
        this.SkillCdFinishStampMap.clear();
        this.UsedCountMap?.clear(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "重置被动技能CD", ["skillId";
this.SkillId])
    }
}
exports.PassiveSkillCdInfo = PassiveSkillCdInfo;
//# sourceMappingURL=PassiveSkillCdInfo.js.map
