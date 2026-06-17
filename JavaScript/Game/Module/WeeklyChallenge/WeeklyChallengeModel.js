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
        this.Ygp = 0;
        this.Cfe = 0;
        this.zgp = [];
        this.no0 = 0;
        this.so0 = -1;
        this.HFe = 0;
        this.p6p = 0;
        this.v6p = new Map;
        this.FWp = new Map;
        this.qdi = (e, t) =>
        {

            e === this.G0p() && this.RefreshCurrentScore()
        }
    }
    get WeeklyConfigId()
    {

        return this.Mne
    }
    get WeeklyPlayIds()
    {

        return [...this.FWp.keys()]
    }
    get WeeklyBeginTime()
    {

        return this.Ygp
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

        return this.zgp
    }
    get WeeklyWorldLevel()
    {

        return this.no0
    }
    get WeeklyMaxScore()
    {

        return this.p6p
    }
    get WeeklyGoalMap()
    {

        return this.v6p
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
        this.Ygp = Number(MathUtils_1.MathUtils.LongToBigInt(e.cps ?? 0));
        this.Cfe = Number(MathUtils_1.MathUtils.LongToBigInt(e.dps ?? 0));
        this.zgp = [...e.jif ?? []];
        this.no0 = Number(e.B7_ ?? 0);
        this.NWp(e.UWp);
        this.InitGoalData();
        this.y6p();
        this.RefreshCurrentScore(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeRefresh)
    }
    InitGoalData()
    {

        if (0 === this.v6p.size || this.so0 !== this.no0)
        {

            this.v6p.clear();
            var e = ConfigManager_1.ConfigManager.WeeklyChallengeConfig?.GetAllScoreRewardTasks();
            if (e && 0 !== e.length)
            {

                for (const r of e)
                {

                    var t = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardPreviewRewardList(r.DropId; this.no0);
                    t = {

                        Id: r.Id,
                        Goal: r.Score,
                        Rewards: t,
                        Achieved: !1,
                        State: 2
                    };
                    this.v6p.set(r.Id, t)
                }
                this.p6p = e[e.length - 1].Score;
                this.so0 = this.no0
            }
        }
        else this.v6p.forEach(e =>
        {

            e.Achieved = !1;
            e.State = 2
        })
    }
    y6p()
    {

        this.v6p.forEach(e =>
        {

            var t = this.zgp.includes(e.Id);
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
        return this.v6p.forEach((e, t) =>
        {

            1 === e.State && r.push(t)
        }), r
    }
    NWp(e)
    {

        this.FWp.clear();
        for (const t of e) this.FWp.set(t.s5n,
        {

            PlayId: t.s5n,
            Type: t.h5n,
            HasRecord: this.VWp(t)
        })
    }
    GetWeeklyPlayData(e)
    {

        return this.FWp.get(e)
    }
    VWp(e)
    {

        switch (e.h5n)
        {

            case Protocol_1.Aki.Protocol.uks.Proto_RogueWeekly:
                return void 0 !== e.DWp && e.DWp.BWp;
            case Protocol_1.Aki.Protocol.uks.Proto_FloroRanchActivity:
                return void 0 !== e.xWp && e.xWp.BWp;
            default:
                return !1
        }
    }
    GetRewardById(e)
    {

        return this.v6p.get(e)?.Rewards ?? []
    }
    G0p()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("WeeklyChallengeScoreId")
    }
    GetWeeklyScoreStr()
    {

        return this.HFe + "/" + this.p6p
    }
    RefreshCurrentScore()
    {

        var e = this.G0p();
        e <= 0 || (this.HFe = ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(e) ?? 0; this.v6p.forEach(e =>
        {

            e.Achieved || (e.State = this.GetGoalState(e.Goal, !1))
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeScoreChanged))
    }
    OnScoreTasksClaimed(e)
    {

        for (const r of e)
        {

            this.zgp.includes(r) || this.zgp.push(r);
            var t = this.v6p.get(r);
            t && (t.Achieved = !0; t.State = 3)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyChallengeRewardStateChanged)
    }
    IsScoreTaskClaimed(e)
    {

        return this.zgp.includes(e)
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

        return 0 === this.Mne || this.p6p <= 0 || this.HFe >= this.p6p
    }
    GetLastNotTaken()
    {

        let t = 0;
        var r = Array.from(this.v6p.keys());
        for (let e = r.length - 1; 0 <= e; e--)
        {

            var i = this.v6p.get(r[e]);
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
