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
        this.FFe = 0, this.KIc = !1, this.XIc = 0, this.YIc = 0, this.zIc = 0, this.JIc = 0, this.PM1 = !1, this
            .ZIc = 0, this.eTc = StringUtils_1.EMPTY_STRING, this.tTc = 0, this.Qs1 = 0, this.DDC = 0, this.vS1 = 0,
            this.iTc = 0, this.rTc = 0, this.oTc = 0, this.nTc = 0, this.sTc = void 0, this.aTc = [], this.Uxc =
            void 0, this.Bxc = [], this.KOp = [], this.UDC = void 0
    }
    get Id() {
        return this.FFe
    }
    get Name() {
        return this.sTc.Name
    }
    get ShortName() {
        return this.sTc.ShortName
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
        this.FFe = t.s5n, this.sTc = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsLegMatches(this
                .FFe), this.Uxc = e, this.DDC = Number(MathUtils_1.MathUtils.LongToBigInt(t.uv1.cps)), this.vS1 =
            Number(MathUtils_1.MathUtils.LongToBigInt(t.uv1.dps)), this.iTc = Number(MathUtils_1.MathUtils
                .LongToBigInt(t.Zz_.cps)), this.rTc = Number(MathUtils_1.MathUtils.LongToBigInt(t.Zz_.dps)), this
            .oTc = Number(MathUtils_1.MathUtils.LongToBigInt(t.Jz_.cps)), this.nTc = Number(MathUtils_1.MathUtils
                .LongToBigInt(t.Jz_.dps)), Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 78,
                "RacingBetsLegMatchData Init", ["Id", this.Id], ["MatchWholeStartTimeInternal", this.DDC], [
                    "MatchWholeEndTimeInternal", this.vS1
                ], ["BetsStartTimeInternal", this.iTc], ["BetsEndTimeInternal", this.rTc], [
                    "MatchStartTimeInternal", this.oTc
                ], ["MatchEndTimeInternal", this.nTc]), this.Refresh(t)
    }
    RefreshBetInfo(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RacingBets", 58, "RacingBetsLegMatchData刷新下注信息", ["Id", this.Id], [
                "BetDangoId", t.Kz_
            ], ["BetGearId", t.Xz_], ["BetGearCash", t.Yz_], ["Odds", t.YZ_], ["OddsVersion", t.zZ_], [
                "LeaveCancelNum", t.sJ_
            ], ["OddsReward", t.pn1]), this.KIc = 0 < t.Kz_, this.XIc = t.Kz_, this.YIc = t.Xz_, this.zIc = t.Yz_,
            this.ZIc = t.YZ_, this.eTc = t.zZ_, this.tTc = t.sJ_, this.Qs1 = t.pn1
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
        if (this.Bxc.length <= 0 && !this.UDC) {
            let t = 0;
            for (const h of e) {
                var i, s, a;
                1 === (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(h.s5n))
                    ?.Type ? (this.UDC = {
                        UiModelUseWay: 15,
                        DangoId: h.s5n,
                        Odds: 0,
                        DangoPointCase: "DangoCase7",
                        DangoCamera: "Camera_DangoFocus_7",
                        IsAbuDango: !0
                    }, this.KOp.push(this.UDC)) : (a = "DangoCase" + (t + 1), i = "Camera_DangoFocus_" + (t + 1),
                        s = RacingBetsDefine_1.racingBetsDangoOddsOffsetList[t], a = {
                            UiModelUseWay: 15,
                            DangoId: h.s5n,
                            Odds: h.YZ_,
                            DangoPointCase: a,
                            DangoCamera: i,
                            DangoOffset: s,
                            IsAbuDango: !1
                        }, this.Bxc.push(a), this.KOp.push(a), t++)
            }
        } else
            for (const r of e) {
                var t;
                1 === (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(r.s5n))
                    ?.Type || (t = this.GetDangoActorData(r.s5n)) && (t.Odds = r.YZ_)
            }
    }
    RefreshLegMatchResult(t) {
        this.aTc = t.eJ_
    }
    GetLegMatchState() {
        var t = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        return t < this.DDC ? 0 : t < this.rTc ? 1 : t < this.oTc ? 2 : t < this.nTc ? this.aTc.length <= 0 ? 3 :
            4 : t < this.vS1 ? 0 < this.aTc.length ? 4 : 3 : 5
    }
    GetLegRemindTime() {
        var t, e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData();
        return e ? (t = TimeUtil_1.TimeUtil.GetServerTimeStamp()) < this.iTc || this.Bxc.length <= 0 ? TimeUtil_1
            .TimeUtil.SetTimeSecond(this.iTc - t) : t < this.rTc ? TimeUtil_1.TimeUtil.SetTimeSecond(this.rTc - t) :
            t < this.oTc ? TimeUtil_1.TimeUtil.SetTimeSecond(this.oTc - t) : this.aTc.length <= 0 && t < this.nTc ?
            TimeUtil_1.TimeUtil.SetTimeSecond(this.nTc - t) : (e = e.GetNextLegMatchData(this.FFe)) ? TimeUtil_1
            .TimeUtil.SetTimeSecond(e.iTc - t) : 0 : 0
    }
    IsLegMatchFinished() {
        var t = this.GetLegMatchState();
        return 4 === t || 5 === t
    }
    QOp(t) {
        return ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(t)
            ?.ShortName ?? StringUtils_1.EMPTY_STRING
    }
    FQC() {
        var t = this.Uxc.GetLegMatchList();
        return t[t.length - 1]?.Id === this.FFe
    }
    GetLegMatchResultList() {
        var e = this.Uxc.GetPromoteDangoList(),
            i = [],
            s = ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(this.FFe),
            t = this.FQC(),
            a = this.Uxc,
            h = t ? a.ResultShowType : 0,
            r = a.AdvancedNextGroupMatchId,
            n = a.LoserNextGroupMatchId;
        for (let t = 0; t < this.aTc.length; t++) {
            var g = this.aTc[t],
                o = e.includes(g),
                g = {
                    DangoId: g,
                    Rank: t + 1,
                    HasAdvanced: o,
                    LegMatchType: this.Type,
                    IsChampion: s && 0 === t,
                    ResultShowType: h,
                    AdvancedNextMatchName: 0 < r ? this.QOp(r) : StringUtils_1.EMPTY_STRING,
                    LoserNextMatchName: 0 < n ? this.QOp(n) : StringUtils_1.EMPTY_STRING
                };
            i.push(g)
        }
        return i
    }
    GetChampionDangoId() {
        return this.aTc.length <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "半场赛没有排名数据", [
            "LegMatchId", this.Id
        ]), 0) : this.aTc[0]
    }
    GetDangoActorData(t) {
        for (const e of this.Bxc)
            if (e.DangoId === t) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 58, "RacingBetsLegMatchData Invalid DangoId", [
            "MatchId", this.Id
        ], ["DangoId", t])
    }
    GetAllDangoActorDataList() {
        return this.KOp
    }
    GetOddsRewardCount() {
        return Math.ceil(this.BetGearCash * this.Odds / 100)
    }
    GetRacingBetsMainViewActorShowType(t) {
        return ModelManager_1.ModelManager.RacingBetsModel.IsFinalLegMatch(this.FFe) && (4 === t || 5 === t) ||
            4 === t ? 0 : 1
    }
    GetMainViewCameraHandleName(t) {
        return 0 === t ? RacingBetsDefine_1.CAMERA_DANGO_PREVIEW_ONE_PLAYER : RacingBetsDefine_1
            .CAMERA_DANGO_PREVIEW_SIX_PLAYER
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
        t = 0 < this.aTc.length ? this.aTc[0] : (s = Math.floor(Math.random() * this.Bxc.length), this.Bxc[s]
            .DangoId);
        let e = StringUtils_1.EMPTY_STRING;
        var i = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsDangoBroadcast(t);
        if (i) {
            var s = this.Uxc.MatchType,
                a = Math.floor(2 * Math.random());
            switch (s) {
                case 1:
                    e = this.IsLegMatchFinished() ? i.GroupStageChampText : 0 === a ? i.GroupStageCheerText1 : i
                        .GroupStageCheerText2;
                    break;
                case 2:
                    e = this.IsLegMatchFinished() ? i.AdvanceStageChampText : 0 === a ? i.AdvanceStageCheerText1 : i
                        .AdvanceStageCheerText2;
                    break;
                case 4:
                    e = this.IsLegMatchFinished() ? i.ShowMatchChampText : i.ShowMatchText;
                    break;
                case 3:
                    e = this.IsLegMatchFinished() ? i.FinalStageChampText : 0 === a ? i.FinalStageCheerText1 : i
                        .FinalStageCheerText2
            }
        }
        return {
            Text: e,
            DangoId: t
        }
    }
    GetRandomRuleText() {
        var t = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData();
        if (!t) return StringUtils_1.EMPTY_STRING;
        t = t.Id, t = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRandomRuleTextPool(t);
        if (!t) return StringUtils_1.EMPTY_STRING;
        var e = this.GetLegMatchState();
        const i = 0 === e || 1 === e || 2 === e || 3 === e ? 0 : 1;
        e = t.filter(t => t.LegMatchId === this.FFe && t.MatchState === i);
        return e.length <= 0 ? StringUtils_1.EMPTY_STRING : e[Math.floor(Math.random() * e.length)].RuleText
    }
}
exports.RacingBetsLegMatchData = RacingBetsLegMatchData;
//# sourceMappingURL=RacingBetsLegMatchData.js.map
