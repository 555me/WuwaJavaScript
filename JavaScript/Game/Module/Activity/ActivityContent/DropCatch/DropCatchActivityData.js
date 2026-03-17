"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchActivityData = exports.DropCatchLevelData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ActivityData_1 = require("../../ActivityData");
class DropCatchLevelData {
    constructor() {
        this.ConfigId = 0, this.UnlockTime = 0, this.HighestScore = 0, this.RewardStates = []
    }
    get IsUnlock() {
        return this.UnlockTime <= TimeUtil_1.TimeUtil.GetServerTime()
    }
    GetTargetStarState(t) {
        return this.RewardStates && 0 !== this.RewardStates.length ? this.RewardStates[t] : 0
    }
    get IsAllRewarded() {
        if (!this.RewardStates || 0 === this.RewardStates.length) return !1;
        for (const t of this.RewardStates)
            if (2 !== t) return !1;
        return !0
    }
    get IsAllStar() {
        if (!this.RewardStates || 0 === this.RewardStates.length) return !1;
        for (const t of this.RewardStates)
            if (0 === t) return !1;
        return !0
    }
    get HasAnyStar() {
        if (this.RewardStates && 0 !== this.RewardStates.length)
            for (const t of this.RewardStates)
                if (1 === t || 2 === t) return !0;
        return !1
    }
    get CanReceiveReward() {
        if (this.RewardStates && 0 !== this.RewardStates.length)
            for (const t of this.RewardStates)
                if (1 === t) return !0;
        return !1
    }
}
exports.DropCatchLevelData = DropCatchLevelData;
class DropCatchActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.dTf = new Map, this.rIC = 0
    }
    PhraseEx(t) {
        t && (t = t.Fzg) && this.OnLevelRewardUpdateNotify(t.Nzg)
    }
    GetLevelData(t) {
        return this.dTf.get(t)
    }
    GetLastLevelData(e) {
        var t = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayByActivityId(this.Id);
        return (t = t && t.find(t => t.NextGameplayId === e)) ? this.GetLevelData(t.Id) : void 0
    }
    GetLevelStarStatus(t, e) {
        const r = this.GetLevelData(t);
        if (r) {
            const r = this.dTf.get(t);
            t = r?.RewardStates;
            if (t && t.length > e) return t[e]
        }
        return 0
    }
    GetDefaultOpenCfgId() {
        var e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayByActivityId(this.Id);
        if (!e || 0 === e.length) return 0;
        if (0 !== this.rIC) return t = this.rIC, this.rIC = 0, t;
        var r = e.length,
            t = e[r - 1].Id;
        let i = 0,
            s = 0,
            a = 0,
            n = !0,
            o = !0;
        for (let t = 0; t < r; t++) {
            var h = e[t].Id,
                f = this.GetLevelData(h);
            f && f.IsUnlock ? (a = h, f.CanReceiveReward && 0 === i && (i = h), f.IsAllStar || (o = !1, 0 === s && (s = h))) : n = !1
        }
        return 0 !== i ? i : n ? o || 0 === s ? t : s : 0 !== a ? a : e[0].Id
    }
    SetPreferredOpenLevel(t) {
        this.rIC = t
    }
    GetCanReceive() {
        for (const t of this.dTf.values())
            if (t.RewardStates)
                for (const e of t.RewardStates)
                    if (1 === e) return !0;
        return !1
    }
    GetFinishLevelCount() {
        let t = 0;
        for (const e of this.dTf.values()) e.IsAllRewarded && t++;
        return t
    }
    OnLevelRewardUpdateNotify(t) {
        if (t && 0 !== t.length)
            for (const e of t) this.UpdateTargetLevelData(e)
    }
    UpdateTargetLevelData(t) {
        var e, r;
        t && (e = t.Vzg, r = this.dTf.get(e) ?? new DropCatchLevelData) && (r.ConfigId = e, r.RewardStates = t.WIf, r.UnlockTime = MathUtils_1.MathUtils.LongToNumber(t.yzs), r.HighestScore = t.SMs, this.dTf.set(e, r))
    }
    GetExDataRedPointShowState() {
        return this.GetCanReceive()
    }
    GetExDataFinishShowState() {
        if (!this.dTf || 0 === this.dTf.size) return !1;
        for (const t of this.dTf)
            if (!t[1].IsAllRewarded) return !1;
        return !0
    }
    CheckLevelCompleted(t) {
        var e = this.GetLevelData(t);
        return e ? 0 !== e.GetTargetStarState(0) : (Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "找不到对应关卡信息", ["levelId", t]), !1)
    }
    GetLevelUnlockHintText(t) {
        var e = this?.GetLevelData(t);
        if (e) {
            var r = TimeUtil_1.TimeUtil.GetServerTime(),
                e = e.UnlockTime;
            if (r < e) {
                e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(e - r);
                if (e.CountDownText) {
                    r = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("CoinCatch_LevelUnlockTimer_1");
                    if (r) return StringUtils_1.StringUtils.Format(r, e.CountDownText)
                }
            } else {
                r = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(t);
                if (r) {
                    e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("CoinCatch_UnlockLevelCondition_1");
                    if (e) return StringUtils_1.StringUtils.Format(e, r.OpenDay.toString())
                }
            }
        }
    }
}
exports.DropCatchActivityData = DropCatchActivityData;
//# sourceMappingURL=DropCatchActivityData.js.map