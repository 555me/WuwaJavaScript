"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsLegMatchData = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RacingBetsDefine_1 = require("../RacingBetsDefine");
class RacingBetsLegMatchData {
    constructor() {
        this.FFe = 0, this.KIc = !1, this.XIc = 0, this.YIc = 0, this.zIc = 0, this.JIc = 0, this.PM1 = !1, this.ZIc = 0, this.eTc = StringUtils_1.EMPTY_STRING, this.tTc = 0, this.Qs1 = 0, this.kbC = 0, this.vS1 = 0, this.iTc = 0, this.rTc = 0, this.oTc = 0, this.nTc = 0, this.sTc = void 0, this.aTc = [], this.Uxc = void 0, this.Bxc = [], this.qbC = void 0
    }
    get Id() {
        return this.FFe
    }
    get Name() {
        return this.sTc.Name
    }
    get SimpleName() {
        return this.sTc.SimpleName
    }
    get Type() {
        return this.sTc.Type
    }
    get GroupMatchType() {
        return this.Uxc.MatchType
    }
    get ParentGroupMatchData() {
        return this.Uxc
    }
    get BetsStartTime() {
        return this.iTc
    }
    get BetsEndTime() {
        return this.rTc
    }
    get MatchStartTime() {
        return this.oTc
    }
    get MatchEndTime() {
        return this.nTc
    }
    get HasBetting() {
        return this.KIc
    }
    get BetDangoId() {
        return this.XIc
    }
    get MatchBtnBgPath() {
        return this.sTc.BtnBgPath
    }
    GetBetDangoRank() {
        if (this.aTc.length < 0) return 0;
        let e = 0;
        for (let t = 0; t < this.aTc.length; ++t)
            if (this.BetDangoId === this.aTc[t]) {
                e = t + 1;
                break
            } return e
    }
    get BetGearId() {
        return this.YIc
    }
    get BetGearCash() {
        return this.zIc
    }
    get NextOddsRateRefreshTime() {
        return this.JIc
    }
    get IsFinalOddsRefresh() {
        return this.PM1
    }
    get Odds() {
        return this.ZIc
    }
    get OddsVersion() {
        return this.eTc
    }
    get LeaveCancelNum() {
        return this.tTc
    }
    get OddsReward() {
        return this.Qs1
    }
    Init(t, e) {
        this.FFe = t.s5n, this.sTc = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsLegMatches(this.FFe), this.Uxc = e, this.kbC = Number(MathUtils_1.MathUtils.LongToBigInt(t.uv1.cps)), this.vS1 = Number(MathUtils_1.MathUtils.LongToBigInt(t.uv1.dps)), this.iTc = Number(MathUtils_1.MathUtils.LongToBigInt(t.Zz_.cps)), this.rTc = Number(MathUtils_1.MathUtils.LongToBigInt(t.Zz_.dps)), this.oTc = Number(MathUtils_1.MathUtils.LongToBigInt(t.Jz_.cps)), this.nTc = Number(MathUtils_1.MathUtils.LongToBigInt(t.Jz_.dps)), this.Refresh(t)
    }
    RefreshBetInfo(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 58, "RacingBetsLegMatchData刷新下注信息", ["Id", this.Id], ["BetDangoId", t.Kz_], ["BetGearId", t.Xz_], ["BetGearCash", t.Yz_], ["Odds", t.YZ_], ["OddsVersion", t.zZ_], ["LeaveCancelNum", t.sJ_], ["OddsReward", t.pn1]), this.KIc = 0 < t.Kz_, this.XIc = t.Kz_, this.YIc = t.Xz_, this.zIc = t.Yz_, this.ZIc = t.YZ_, this.eTc = t.zZ_, this.tTc = t.sJ_, this.Qs1 = t.pn1
    }
    RefreshLegMatchResultNotify(t) {
        this.XIc = t.I8c, this.zIc = t.T8c, this.Qs1 = t.DS_
    }
    Refresh(t) {
        this.aTc = t.eJ_;
        var e = Number(MathUtils_1.MathUtils.LongToBigInt(t.JZ_)),
            i = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        this.PM1 = e <= i, this.JIc = e, this.eTc = t.zZ_, this.kxc(t.zz_)
    }
    RefreshDangoOdds(t) {
        var e = Number(MathUtils_1.MathUtils.LongToBigInt(t.JZ_)),
            i = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        this.PM1 = e <= i, this.JIc = e, this.eTc = t.zZ_, this.kxc(t.zz_)
    }
    kxc(e) {
        if (this.Bxc.length <= 0 && !this.qbC) {
            let t = 0;
            for (const h of e) {
                var i, s, a;
                1 === (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(h.s5n))?.Type ? this.qbC = {
                    UiModelUseWay: 15,
                    DangoId: h.s5n,
                    Odds: 0,
                    DangoPointCase: "DangoCase7",
                    DangoCamera: "Camera_DangoFocus_7",
                    DangoOffset: RacingBetsDefine_1.racingBetsDangoOddsOffsetList[6],
                    IsAbuDango: !0
                } : (a = "DangoCase" + (t + 1), i = "Camera_DangoFocus_" + (t + 1), s = RacingBetsDefine_1.racingBetsDangoOddsOffsetList[t], a = {
                    UiModelUseWay: 15,
                    DangoId: h.s5n,
                    Odds: h.YZ_,
                    DangoPointCase: a,
                    DangoCamera: i,
                    DangoOffset: s,
                    IsAbuDango: !1
                }, this.Bxc.push(a), t++)
            }
        } else
            for (const r of e) {
                var t;
                1 === (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(r.s5n))?.Type || (t = this.GetDangoActorData(r.s5n)) && (t.Odds = r.YZ_)
            }
    }
    RefreshLegMatchResult(t) {
        this.aTc = t.eJ_
    }
    GetLegMatchState() {
        var t = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        return t < this.kbC ? 0 : t < this.rTc ? 1 : t < this.oTc ? 2 : t < this.nTc ? this.aTc.length <= 0 ? 3 : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RacingBets", 78, "半场赛已有排名但比赛时间还没结束", ["LegMatchId", this.Id], ["serverTime", t], ["MatchEndTimeInternal", this.nTc]), 4) : t < this.vS1 ? 0 < this.aTc.length ? 4 : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("RacingBets", 78, "半场赛比赛时间已结束但没有排名", ["LegMatchId", this.Id], ["serverTime", t], ["MatchEndTimeInternal", this.nTc]), 3) : 5
    }
    GetLegRemindTime() {
        var t, e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData();
        return e ? (t = TimeUtil_1.TimeUtil.GetServerTimeStamp()) < this.iTc || this.Bxc.length <= 0 ? TimeUtil_1.TimeUtil.SetTimeSecond(this.iTc - t) : t < this.rTc ? TimeUtil_1.TimeUtil.SetTimeSecond(this.rTc - t) : t < this.oTc ? TimeUtil_1.TimeUtil.SetTimeSecond(this.oTc - t) : this.aTc.length <= 0 && t < this.nTc ? TimeUtil_1.TimeUtil.SetTimeSecond(this.nTc - t) : (e = e.GetNextLegMatchData(this.FFe)) ? TimeUtil_1.TimeUtil.SetTimeSecond(e.iTc - t) : 0 : 0
    }
    IsLegMatchFinished() {
        var t = this.GetLegMatchState();
        return 4 === t || 5 === t
    }
    $9C() {
        var t = this.Uxc.GetLegMatchList();
        return t[t.length - 1]?.Id === this.FFe
    }
    GetResultShowConfig() {
        var t, e, i = {
            Type: 0,
            AdvancedNextMatchName: StringUtils_1.EMPTY_STRING,
            LoserNextMatchName: StringUtils_1.EMPTY_STRING
        };
        return 4 !== this.GroupMatchType && this.$9C() ? 3 === this.GroupMatchType ? {
            Type: 3,
            AdvancedNextMatchName: StringUtils_1.EMPTY_STRING,
            LoserNextMatchName: StringUtils_1.EMPTY_STRING
        } : (t = RacingBetsDefine_1.racingBetsGroupMatchResultConfigMap[this.Uxc.Id]) ? {
            Type: t.ResultType,
            AdvancedNextMatchName: (e = t => void 0 === t ? StringUtils_1.EMPTY_STRING : ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(t)?.Name ?? StringUtils_1.EMPTY_STRING)(t.AdvancedNextGroupMatchId),
            LoserNextMatchName: e(t.LoserNextGroupMatchId)
        } : i : i
    }
    GetLegMatchResultList() {
        var e = this.Uxc.GetPromoteDangoList(),
            i = [],
            s = ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(this.FFe),
            a = this.GetResultShowConfig();
        for (let t = 0; t < this.aTc.length; t++) {
            var h = this.aTc[t],
                r = e.includes(h),
                h = {
                    DangoId: h,
                    Rank: t + 1,
                    HasAdvanced: r,
                    LegMatchType: this.Type,
                    IsChampion: s && 0 === t,
                    ResultShowType: a.Type,
                    AdvancedNextMatchName: a.AdvancedNextMatchName,
                    LoserNextMatchName: a.LoserNextMatchName
                };
            i.push(h)
        }
        return i
    }
    GetChampionDangoId() {
        return this.aTc.length <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "半场赛没有排名数据", ["LegMatchId", this.Id]), 0) : this.aTc[0]
    }
    GetDangoActorData(t) {
        for (const e of this.Bxc)
            if (e.DangoId === t) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetsLegMatchData Invalid DangoId", ["MatchId", this.Id], ["DangoId", t])
    }
    GetDangoActorDataList() {
        return this.Bxc
    }
    GetAllDangoActorDataList() {
        return this.qbC ? [...this.Bxc, this.qbC] : this.Bxc
    }
    GetAbuDangoData() {
        return this.qbC
    }
    IsAbuDango(t) {
        return this.qbC?.DangoId === t
    }
    GetOddsRewardCount() {
        return Math.ceil(this.BetGearCash * this.Odds / 100)
    }
    GetRacingBetsMainViewActorShowType(t) {
        return 0 < this.aTc.length && 4 === t ? 0 : 1
    }
    GetMainViewCameraHandleName(t) {
        return 0 === t ? RacingBetsDefine_1.CAMERA_DANGO_PREVIEW_ONE_PLAYER : RacingBetsDefine_1.CAMERA_DANGO_PREVIEW_SIX_PLAYER
    }
    GetChampionDangoActorData() {
        if (!(this.aTc.length <= 0)) return {
            UiModelUseWay: 14,
            DangoId: this.aTc[0],
            Odds: 0,
            DangoPointCase: RacingBetsDefine_1.DANGO_PREVIEW_POINT_CASE_ONE_PLAYER,
            DangoCamera: StringUtils_1.EMPTY_STRING,
            DangoOffset: 0
        };
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "半场赛没有排名数据", ["LegMatchId", this.Id])
    }
    GetDangoBroadcastText() {
        let t = 0;
        t = 0 < this.aTc.length ? this.aTc[0] : (h = Math.floor(Math.random() * this.Bxc.length), this.Bxc[h].DangoId);
        let e = StringUtils_1.EMPTY_STRING;
        var i, s, a, h = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsDangoBroadcast(t);
        return h && (i = this.GetLegMatchState(), s = this.Uxc.MatchType, a = Math.floor(2 * Math.random()), 1 === s && (4 === i && (e = h.GroupStageChampText), 0 === a && (e = h.GroupStageCheerText1), e = h.GroupStageCheerText2), 2 === s && (4 === i && (e = h.AdvanceStageChampText), 0 === a && (e = h.AdvanceStageCheerText1), e = h.AdvanceStageCheerText2), 4 === i && (e = h.FinalStageChampText), 0 === a && (e = h.FinalStageCheerText1), e = h.FinalStageCheerText2), {
            Text: e,
            DangoId: t
        }
    }
}
exports.RacingBetsLegMatchData = RacingBetsLegMatchData;
//# sourceMappingURL=RacingBetsLegMatchData.js.map