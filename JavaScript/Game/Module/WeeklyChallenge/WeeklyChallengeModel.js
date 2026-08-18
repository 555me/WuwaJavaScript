"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeeklyChallengeModel = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
LogReportController_1 = require("../LogReport/LogReportController");
LogReportDefine_1 = require("../LogReport/LogReportDefine");
class WeeklyChallengeModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Mne = 0;
        this.RCp = 0;
        this.Cfe = 0;
        this.LCp = [];
        this.EP0 = 0;
        this.IP0 = -1;
        this.HFe = 0;
        this.HWp = 0;
        this.jWp = new Map;
        this.Ft0 = new Map;
        this.qdi = (e, t) =>
        {
            e === this.Lyp() && this.RefreshCurrentScore()
        }
    }
    get WeeklyConfigId()
    {
        return this.Mne
    }
    get WeeklyPlayIds()
    {
        return [...this.Ft0.keys()]
    }
    get WeeklyBeginTime()
    {
        return this.RCp
    }
    get WeeklyEndTime()
    {
        return this.Cfe
    }
    get WeeklyCurrentScore()
    {
        return this.HFe
    }
    get WeeklyClaimedScoreTaskIds()
    {
        return this.LCp
    }
    get WeeklyWorldLevel()
    {
        return this.EP0
    }
    get WeeklyMaxScore()
    {
        return this.HWp
    }
    get WeeklyGoalMap()
    {
        return this.jWp
    }
    OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), !0
    }
    OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), !0
    }
    RefreshData(e)
    {
        this.Mne = e.v9n ?? 0;
        this.RCp = Number(MathUtils_1.MathUtils.LongToBigInt(e.cps ?? 0));
        this.Cfe = Number(MathUtils_1.MathUtils.LongToBigInt(e.dps ?? 0));
        this.LCp = [...e.jif ?? []];
        this.EP0 = Number(e.B7_ ?? 0);
        this.Nt0(e.Ut0);
        this.InitGoalData();
        this.$Wp();
        this.RefreshCurrentScore();
        this.ReportEndTimeRefreshLogEvent(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeRefresh)
    }
    InitGoalData()
    {
        if (0 === this.jWp.size || this.IP0 !== this.EP0)
        {
            this.jWp.clear();
            var e = ConfigManager_1.ConfigManager.WeeklyChallengeConfig?.GetAllScoreRewardTasks();
            if (e && 0 !== e.length)
            {
                for (const r of e)
                {
                    var t = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardPreviewRewardList(r.DropId; this.EP0);
                    t = {
                        Id: r.Id,
                        Goal: r.Score,
                        Rewards: t,
                        Achieved: !1,
                        State: 2
                    };
                    this.jWp.set(r.Id, t)
                }
                this.HWp = e[e.length - 1].Score;
                this.IP0 = this.EP0
            }
        }
        else this.jWp.forEach(e =>
        {
            e.Achieved = !1;
            e.State = 2
        })
    }
    $Wp()
    {
        this.jWp.forEach(e =>
        {
            var t = this.LCp.includes(e.Id);
            e.Achieved = t;
            e.State = this.GetGoalState(e.Goal, t)
        })
    }
    GetGoalState(e, t)
    {
        return t ? 3 : this.HFe >= e ? 1 : 2
    }
    GetCanRewardIdList()
    {
        const r = [];
        return this.jWp.forEach((e, t) =>
        {
            1 === e.State && r.push(t)
        }), r
    }
    Nt0(e)
    {
        this.Ft0.clear();
        for (const t of e) this.Ft0.set(t.s5n,
        {
            PlayId: t.s5n,
            Type: t.h5n,
            HasRecord: this.Vt0(t)
        })
    }
    GetWeeklyPlayData(e)
    {
        return this.Ft0.get(e)
    }
    Vt0(e)
    {
        switch (e.h5n)
        {
            case Protocol_1.Aki.Protocol.uks.Proto_RogueWeekly:
                return void 0 !== e.Dt0 && e.Dt0.Bt0;
            case Protocol_1.Aki.Protocol.uks.Proto_FloroRanchActivity:
                return void 0 !== e.xt0 && e.xt0.Bt0;
            default:
                return !1
        }
    }
    GetRewardById(e)
    {
        return this.jWp.get(e)?.Rewards ?? []
    }
    Lyp()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("WeeklyChallengeScoreId")
    }
    GetWeeklyScoreStr()
    {
        return this.HFe + "/" + this.HWp
    }
    RefreshCurrentScore()
    {
        var e = this.Lyp();
        e <= 0 || (this.HFe = ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(e) ?? 0; this.jWp.forEach(e =>
        {
            e.Achieved || (e.State = this.GetGoalState(e.Goal, !1))
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeScoreChanged))
    }
    OnScoreTasksClaimed(e)
    {
        for (const r of e)
        {
            this.LCp.includes(r) || this.LCp.push(r);
            var t = this.jWp.get(r);
            t && (t.Achieved = !0; t.State = 3)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeRewardStateChanged)
    }
    ReportEndTimeRefreshLogEvent()
    {
        var e = ModelManager_1.ModelManager.DailyActivityModel.GetWeeklyChallengeRefreshTime();
        t = this.WeeklyEndTime;
        t !== e && ((e = new LogReportDefine_1.WeeklyChallengeEndTimeRefreshLogEvent).i_season_id = this.WeeklyConfigId, LogReportController_1.LogReportController.LogReport(e), ModelManager_1.ModelManager.DailyActivityModel.SetWeeklyChallengeRefreshTime(t))
    }
    IsScoreTaskClaimed(e)
    {
        return this.LCp.includes(e)
    }
    CheckIsRewardWaitTake()
    {
        if (0 !== this.Mne && ConfigManager_1.ConfigManager.WeeklyChallengeConfig)
        {
            var e = ConfigManager_1.ConfigManager.WeeklyChallengeConfig.GetAllScoreRewardTasks();
            if (e)
                for (const t of e)
                    if (this.HFe >= t.Score && !this.IsScoreTaskClaimed(t.Id)) return !0
        }
        return !1
    }
    CheckIsFinish()
    {
        return 0 === this.Mne || this.HWp <= 0 || this.HFe >= this.HWp
    }
    GetLastNotTaken()
    {
        let t = 0;
        var r = Array.from(this.jWp.keys());
        for (let e = r.length - 1; 0 <= e; e--)
        {
            var i = this.jWp.get(r[e]);
            if (i && 1 === i.State)
            {
                t = e + 1;
                break
            }
        }
        return t
    }
}
exports.WeeklyChallengeModel = WeeklyChallengeModel;
//# sourceMappingURL=WeeklyChallengeModel.js.map
