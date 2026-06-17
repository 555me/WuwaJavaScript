"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BabelTowerData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityData_1 = require("../../ActivityData");
class BabelTowerData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.ue1 = [], this.YTf = void 0, this.Wsv = new Map, this.Ksv = 0, this
            .NormalLevelDataMap = new Map, this.HardLevelDataMap = new Map, this.NormalQuest = new Map, this
            .DailyQuest = new Map, this.BuffUnlock = new Map, this.DeTermUnlock = new Map, this.RoleLockData =
            new Map, this.CurrentItemCount = 0, this.bnv = [], this.Pnv = void 0
    }
    PhraseEx(t) {
        this.HardLevelDataMap.clear(), this.NormalLevelDataMap.clear(), this.RoleLockData.clear();
        for (const e of t.OX_.QX_)(ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e
                    .ELl)
                .IsDifficult ? this.HardLevelDataMap : this.NormalLevelDataMap)
            .set(e.ELl, e), this.RoleLockData.set(e.ELl, e.FX_);
        this.NormalQuest.clear();
        for (const r of t.OX_.E$s) this.NormalQuest.set(r.s5n, r);
        this.DailyQuest.clear();
        for (const i of t.OX_.YX_) this.DailyQuest.set(i.s5n, i);
        this.BuffUnlock.clear();
        for (const a of t.OX_.XX_) this.BuffUnlock.set(a.WX_, a.$X_);
        this.DeTermUnlock.clear();
        for (const o of t.OX_.KX_) this.DeTermUnlock.set(o.HX_, o.$X_);
        this.CurrentItemCount = t.OX_.lbc, UiManager_1.UiManager.IsViewOpen("BabelTowerQuestView") &&
            UiManager_1.UiManager.CloseView("BabelTowerQuestView")
    }
    GetNextLevelOpenTimeText() {
        var t, e, r = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        for ([, t] of this.NormalLevelDataMap) {
            var i = MathUtils_1.MathUtils.LongToNumber(t.yzs);
            if (r < i) return TimeUtil_1.TimeUtil.GetRemainTimeDataFormat((i - r) * TimeUtil_1.TimeUtil
                    .Millisecond)
                .CountDownText
        }
        for ([, e] of this.HardLevelDataMap) {
            var a = MathUtils_1.MathUtils.LongToNumber(e.yzs);
            if (r < a) return TimeUtil_1.TimeUtil.GetRemainTimeDataFormat((a - r) * TimeUtil_1.TimeUtil
                    .Millisecond)
                .CountDownText
        }
    }
    GetNormalLevelPassText() {
        var t, e = this.NormalLevelDataMap.size;
        let r = 0;
        for ([, t] of this.NormalLevelDataMap) t.dMs && r++;
        return r + "/" + e
    }
    GetHardLevelStarText() {
        let t = 0;
        for (var [, e] of this.HardLevelDataMap) t += e.jX_;
        return t + ""
    }
    GetBuffIsLock(t) {
        return !this.BuffUnlock.get(t)
    }
    GetBuffIsUse(t) {
        for (var [e, r] of this.HardLevelDataMap)
            if (r.Dt1.includes(t)) return e;
        return -1
    }
    GetBuffUseLevel(t) {
        for (var [e, r] of this.HardLevelDataMap)
            if (r.Dt1.includes(t)) return e;
        return -1
    }
    GetDeTermIsLock(t) {
        return !this.DeTermUnlock.get(t)
    }
    GetDeTermIsUse(t, e) {
        t = this.NormalLevelDataMap.get(t) ?? this.HardLevelDataMap.get(t);
        return !!t && t.GX_.includes(e)
    }
    GetQuestAnyRedDot() {
        for (var [, t] of this.DailyQuest)
            if (t.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0;
        for (var [, e] of this.NormalQuest)
            if (e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0;
        return !1
    }
    GetDifficultyNewLevelRedDot(t) {
        var e = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        if (0 === t)
            for (var [r, i] of this.NormalLevelDataMap) {
                i = MathUtils_1.MathUtils.LongToNumber(i.yzs);
                if (i <= e)
                    if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                                .BabelTowerNewLevelHasClick)
                            ?.get(r) ?? !1)) return !0
            } else
                for (var [a, o] of this.HardLevelDataMap) {
                    o = MathUtils_1.MathUtils.LongToNumber(o.yzs);
                    if (o <= e)
                        if (!(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                                    .BabelTowerNewLevelHasClick)
                                ?.get(a) ?? !1)) return !0
                }
        return !1
    }
    GetNewLevelRedDot(t) {
        var e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t)
            .IsDifficult;
        let r = !1;
        var i = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        return (r = e ? MathUtils_1.MathUtils.LongToNumber(this.HardLevelDataMap.get(t)
            .yzs) <= i : MathUtils_1.MathUtils.LongToNumber(this.NormalLevelDataMap.get(t)
            .yzs) <= i) && !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.BabelTowerNewLevelHasClick)
            ?.get(t) ?? !1)
    }
    GetNewLevel() {
        let t = 0;
        var e, r, i, a, o = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        let s = 0;
        for ([e, r] of this.NormalLevelDataMap) {
            var n = MathUtils_1.MathUtils.LongToNumber(r.yzs);
            n <= o && t < n && (s = e, t = n)
        }
        for ([i, a] of this.HardLevelDataMap) {
            var h = MathUtils_1.MathUtils.LongToNumber(a.yzs);
            h <= o && t < h && (s = i, t = h)
        }
        return s
    }
    GetHardNewLevel() {
        let t = 0;
        var e, r, i = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        let a = 0;
        for ([e, r] of this.HardLevelDataMap) {
            var o = MathUtils_1.MathUtils.LongToNumber(r.yzs);
            o <= i && t < o && (a = e, t = o)
        }
        return a
    }
    GetNormalNewLevel() {
        let t = 0;
        var e, r, i = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        let a = 0;
        for ([e, r] of this.NormalLevelDataMap) {
            var o = MathUtils_1.MathUtils.LongToNumber(r.yzs);
            o <= i && t < o && (a = e, t = o)
        }
        return a
    }
    GetQuestTabRedDot(t) {
        for (var [e, r] of this.NormalQuest) {
            e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerNormalQuest(e), e = ConfigManager_1
                .ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e.LevelId);
            if (e.IsDifficult && 1 === t) {
                if (r.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish) return !0
            } else if (!e.IsDifficult && 0 === t && r.H6n === Protocol_1.Aki.Protocol.I$s
                .Proto_ActivityTaskFinish) return !0
        }
        return !1
    }
    GetDailyDeTerm() {
        var t, e, r, i = [];
        for ([t, e] of this.DailyQuest) e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning && (r =
            ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDailyQuest(t), i.push(...r
                .ShowDeTerm));
        return i
    }
    GetDailyLevel() {
        var t, e, r, i = [];
        for ([t, e] of this.DailyQuest) e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning && (r =
            ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDailyQuest(t), i.push(r
                .JumpToLevelId));
        return i
    }
    GetExDataRedPointShowState() {
        return this.GetQuestAnyRedDot() || this.GetDifficultyNewLevelRedDot(0) || this
            .GetDifficultyNewLevelRedDot(1)
    }
    GetNormalQuestCount() {
        let t = 0;
        for (var [, e] of this.NormalQuest) e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken &&
        t++;
        return [t, this.NormalQuest.size]
    }
    GetFinishedTaskIds() {
        var t, e, r = [];
        for ([t, e] of this.NormalQuest) e.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish && r
            .push(t);
        return r
    }
    SetRawFriendData(t) {
        this.bnv = t
    }
    GetRawFriendData() {
        return this.bnv
    }
    SetRawSelfData(t) {
        this.Pnv = t
    }
    GetRawSelfData() {
        return this.Pnv
    }
    GetSelfShowName() {
        return this.Pnv?.lnc ?? !1
    }
    SetSelfShowName(t) {
        this.Pnv && (this.Pnv.lnc = t)
    }
    GetAllRankLevelIds() {
        var t = [-1];
        for (const e of ConfigManager_1.ConfigManager.BabelTowerConfig.GetAllBabelTowerDifficultLevel(this.Id))
            t.push(e.Id);
        return t.sort((t, e) => t - e), t
    }
    GetLevelPassTime(e) {
        var t = this.Pnv;
        return t?.mPc ? t.mPc.find(t => t.e8n === e)
            ?.Y2s ?? 0 : 0
    }
    SetRankDataList(t) {
        this.ue1 = t
    }
    SetMyRankData(t) {
        this.YTf = t
    }
    GetRankDataList() {
        return this.ue1
    }
    GetMyRankData() {
        return this.YTf
    }
    SaveOldRankData(t, e, r) {
        this.Wsv.set(t, e), this.Ksv = r
    }
    GetOldLevelRank(t) {
        return this.Wsv.get(t) ?? 0
    }
    GetOldTotalRank() {
        return this.Ksv
    }
}
exports.BabelTowerData = BabelTowerData;
//# sourceMappingURL=BabelTowerData.js.map
