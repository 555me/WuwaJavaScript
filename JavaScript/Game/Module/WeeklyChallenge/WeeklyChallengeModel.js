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
class WeeklyChallengeModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Mne = 0;
        this.RCp = 0;
        this.Cfe = 0;
        this.LCp = [];
        this.$b0 = 0;
        this.Wb0 = -1;
        this.HFe = 0;
        this.GWp = 0;
        this.OWp = new Map;
        this.kt0 = new Map;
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
        return [...this.kt0.keys()]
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
        return this.$b0
    }
    get WeeklyMaxScore()
    {
        return this.GWp
    }
    get WeeklyGoalMap()
    {
        return this.OWp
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
        this.$b0 = Number(e.B7_ ?? 0);
        this.qt0(e.wt0);
        this.InitGoalData();
        this.FWp();
        this.RefreshCurrentScore(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeRefresh)
    }
    InitGoalData()
    {
        if (0 === this.OWp.size || this.Wb0 !== this.$b0)
        {
            this.OWp.clear();
            var e = ConfigManager_1.ConfigManager.WeeklyChallengeConfig?.GetAllScoreRewardTasks();
            if (e && 0 !== e.length)
            {
                for (const r of e)
                {
                    var t = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardPreviewRewardList(r.DropId; this.$b0);
                    t = {
                        Id: r.Id,
                        Goal: r.Score,
                        Rewards: t,
                        Achieved: !1,
                        State: 2
                    };
                    this.OWp.set(r.Id, t)
                }
                this.GWp = e[e.length - 1].Score;
                this.Wb0 = this.$b0
            }
        }
        else this.OWp.forEach(e =>
        {
            e.Achieved = !1;
            e.State = 2
        })
    }
    FWp()
    {
        this.OWp.forEach(e =>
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
        return this.OWp.forEach((e, t) =>
        {
            1 === e.State && r.push(t)
        }), r
    }
    qt0(e)
    {
        this.kt0.clear();
        for (const t of e) this.kt0.set(t.s5n,
        {
            PlayId: t.s5n,
            Type: t.h5n,
            HasRecord: this.Gt0(t)
        })
    }
    GetWeeklyPlayData(e)
    {
        return this.kt0.get(e)
    }
    Gt0(e)
    {
        switch (e.h5n)
        {
            case Protocol_1.Aki.Protocol.uks.Proto_RogueWeekly:
                return void 0 !== e.bt0 && e.bt0.At0;
            case Protocol_1.Aki.Protocol.uks.Proto_FloroRanchActivity:
                return void 0 !== e.Pt0 && e.Pt0.At0;
            default:
                return !1
        }
    }
    GetRewardById(e)
    {
        return this.OWp.get(e)?.Rewards ?? []
    }
    Lyp()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("WeeklyChallengeScoreId")
    }
    GetWeeklyScoreStr()
    {
        return this.HFe + "/" + this.GWp
    }
    RefreshCurrentScore()
    {
        var e = this.Lyp();
        e <= 0 || (this.HFe = ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(e) ?? 0; this.OWp.forEach(e =>
        {
            e.Achieved || (e.State = this.GetGoalState(e.Goal, !1))
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeScoreChanged))
    }
    OnScoreTasksClaimed(e)
    {
        for (const r of e)
        {
            this.LCp.includes(r) || this.LCp.push(r);
            var t = this.OWp.get(r);
            t && (t.Achieved = !0; t.State = 3)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeRewardStateChanged)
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
        return 0 === this.Mne || this.GWp <= 0 || this.HFe >= this.GWp
    }
    GetLastNotTaken()
    {
        let t = 0;
        var r = Array.from(this.OWp.keys());
        for (let e = r.length - 1; 0 <= e; e--)
        {
            var i = this.OWp.get(r[e]);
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
