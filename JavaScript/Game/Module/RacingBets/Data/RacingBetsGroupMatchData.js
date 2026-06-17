"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RacingBetsGroupMatchData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
RacingBetsLegMatchData_1 = require("./RacingBetsLegMatchData");
class RacingBetsGroupMatchData
{

    constructor()
    {

        this.Id = 0;
        this.HIc = void 0;
        this.$Ic = [];
        this.kxh = 1;
        this.ADC = [];
        this.Dxc = [];
        this.$Pp = [];
        this.aqp = [];
        this.hqp = []
    }
    Init(t)
    {

        this.Id = t.ZZ_;
        this.HIc = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsGroupMatch(this.Id);
        this.kxh = this.HIc.Type;
        this.QIc(t.tJ_);
        this.Dxc = t.iJ_;
        this.pap(t.dTC)
    }
    Refresh(t)
    {

        this.Dxc = t.iJ_;
        this.pap(t.dTC)
    }
    pap(t)
    {

        this.ADC = [];
        for (const e of t) 1 !== (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(e))?.Type && this.ADC.push(e);
        if (0 < this.Dxc.length)
        {

            const s = new Set(this.Dxc);
            this.$Pp = this.ADC.filter(t => !s.has(t))
        }
    }
    QIc(t)
    {

        this.$Ic = [];
        for (const s of t)
        {

            var e = new RacingBetsLegMatchData_1.RacingBetsLegMatchData;
            e.Init(s, this);
            this.$Ic.push(e)
        }
    }
    RefreshGroupMatchResult(t)
    {

        this.Dxc = t.eJ_.slice(0, t.YP1)
    }
    GetLegMatchList()
    {

        return this.$Ic
    }
    GetPromoteDangoList()
    {

        return this.Dxc
    }
    GetLossDangoList()
    {

        return this.$Pp
    }
    get MatchType()
    {

        return this.kxh
    }
    get Name()
    {

        return this.HIc.Name
    }
    get ShortName()
    {

        return this.HIc.ShortName
    }
    get ResultShowType()
    {

        return this.HIc.ResultShowType
    }
    get AdvancedNextGroupMatchId()
    {

        return this.HIc.AdvancedGroupId
    }
    get LoserNextGroupMatchId()
    {

        return this.HIc.LoseGroupId
    }
    IsGroupMatchFinished()
    {

        for (const t of this.$Ic)
            if (!t.IsLegMatchFinished()) return !1;
        return !0
    }
    GetInGameDangoList()
    {

        if (0 !== this.ADC.length || this.HIc.DangoIsOnlyReadServerData) return this.ADC;
        if (0 < this.HIc.DangoList.length) return this.HIc.DangoList;
        if (0 !== this.HIc.DangoSourceMatchScheduleId) return this.GetMatchDangoListByLastScheduleAdvanced();
        var t = [];
        for (const r of this.aqp)
        {

            var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(r);
            t.push(...e.GetPromoteDangoList())
        }
        for (const i of this.hqp)
        {

            var s = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(i);
            t.push(...s.GetLossDangoList())
        }
        return t
    }
    GetMatchDangoListByLastScheduleAdvanced()
    {

        var t = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(this.HIc.DangoSourceMatchScheduleId);
        e = t.AdvancedDangoIdTargetGroupMatchList.find(t => t !== this.Id);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 71, "上一赛程晋级的团子去向配置错误", ["groupMatchId";
this.Id], ["scheduleId", t.Id]), [];
        const s = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(e).GetInGameDangoList();
        return 0 === s.length ? [] : ModelManager_1.ModelManager.RacingBetsModel.GetAdvanceMatchDangoList(this.HIc.DangoSourceMatchScheduleId).filter(t => !s.includes(t))
    }
    GetTimeRange()
    {

        let t = 0;
        e = 0;
        for (const r of this.$Ic)
        {

            var s = r.MatchStartTime;
            (0 === t || s < t) && (t = s), (0 === e || s > e) && (e = s)
        }
        return [t, e]
    }
    PushSourceAdvancedGroupMatchId(t)
    {

        this.aqp.push(t)
    }
    PushSourceLossGroupMatchId(t)
    {

        this.hqp.push(t)
    }
}
exports.RacingBetsGroupMatchData = RacingBetsGroupMatchData;
//# sourceMappingURL=RacingBetsGroupMatchData.js.map
