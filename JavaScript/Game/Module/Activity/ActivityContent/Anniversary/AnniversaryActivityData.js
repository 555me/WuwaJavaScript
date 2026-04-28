"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryActivityData = exports.PERSONAL_ITEM_CONFIG_ID = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    AnniversaryDefine_1 = require("./AnniversaryDefine"),
    AnniversarySubActivityAnniversaryGift_1 = require("./AnniversarySubActivityAnniversaryGift"),
    AnniversarySubActivityDangoRun_1 = require("./AnniversarySubActivityDangoRun"),
    AnniversarySubActivityPinball_1 = require("./AnniversarySubActivityPinball"),
    AnniversarySubActivityWuWuPack_1 = require("./AnniversarySubActivityWuWuPack");
exports.PERSONAL_ITEM_CONFIG_ID = 74;
class AnniversaryActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.VFC = new Map, this.HFC = [], this.jFC = []
    }
    PhraseEx(r) {
        r && r.YUC && (this.HFC = r.YUC?.JUC ?? [], this.jFC = r.YUC?.ZUC ?? []), this.$FC(), this.yup(r.YUC?.p_p ?? [])
    }
    yup(r) {
        if (r && 0 !== r.length)
            for (const i of r) {
                var e, t = i.s5n,
                    t = this.GetTargetSubActivityData(t);
                t && (e = MathUtils_1.MathUtils.LongToNumber(i.cps), t.SetUnlockTime(e))
            }
    }
    $FC() {
        this.VFC?.clear();
        var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceAll();
        if (r)
            for (const t of r) {
                var e = t.Id;
                let r = void 0;
                switch (e) {
                    case 2:
                        r = new AnniversarySubActivityPinball_1.AnniversarySubActivityPinball(e);
                        break;
                    case 4:
                        r = new AnniversarySubActivityDangoRun_1.AnniversarySubActivityDangoRun(e);
                        break;
                    case 1:
                        r = new AnniversarySubActivityAnniversaryGift_1.AnniversarySubActivityAnniversaryGift(e);
                        break;
                    case 3:
                        r = new AnniversarySubActivityWuWuPack_1.AnniversarySubActivityWuWuPack(e)
                }
                r && this.VFC.set(e, r)
            }
    }
    GetTargetSubActivityData(r) {
        if (this.VFC?.has(r)) return this.VFC.get(r)
    }
    UpdatePersonalRewardIds(r) {
        for (const e of r) this.HFC.includes(e) || this.HFC.push(e)
    }
    UpdateWorldRewardIds(r) {
        for (const e of r) this.jFC.includes(e) || this.jFC.push(e)
    }
    GetWorldRewardIds() {
        return this.jFC
    }
    GetPersonalRewardIds() {
        return this.HFC
    }
    GetPersonalCurProgress() {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(exports.PERSONAL_ITEM_CONFIG_ID)
    }
    NeedPlayWorldProgressNumberTweenToday() {
        var r = TimeUtil_1.TimeUtil.GetCurrentCrossDayStamp() / TimeUtil_1.TimeUtil.InverseMillisecond,
            e = ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, AnniversaryDefine_1.ANNIVERSARY_ACTIVITY_CACHE_KEY1_WORLD_PROGRESS_TWEEN_DAY, 0, 0),
            t = e !== r;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[周年庆] NeedPlayWorldProgressNumberTweenToday", ["activityId", this.Id], ["crossDayStamp", r], ["savedStamp", e], ["needPlay", t]), t
    }
    MarkWorldProgressNumberTweenPlayedToday() {
        var r = TimeUtil_1.TimeUtil.GetCurrentCrossDayStamp() / TimeUtil_1.TimeUtil.InverseMillisecond;
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, AnniversaryDefine_1.ANNIVERSARY_ACTIVITY_CACHE_KEY1_WORLD_PROGRESS_TWEEN_DAY, 0, 0, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[周年庆] MarkWorldProgressNumberTweenPlayedToday", ["activityId", this.Id], ["crossDayStamp", r])
    }
    GetWorldCurProgressIdForActivityDay(e) {
        var t = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveAll();
        if (!t || 0 === t.length) return 0;
        var i = this.GetPersonalCurProgress();
        let a = 0;
        for (let r = t.length - 1; 0 <= r; r--) {
            var n = t[r];
            if (n.OpenDay <= e && i >= n.PersonalScore) {
                a = n.Id;
                break
            }
        }
        return a
    }
    GetWorldCurProgressId() {
        var r, e = this.BeginOpenTime;
        return e <= 0 || (r = TimeUtil_1.TimeUtil.GetServerTime()) <= e ? 0 : (r = Math.floor((r - e) / TimeUtil_1.TimeUtil.OneDaySeconds), this.GetWorldCurProgressIdForActivityDay(r))
    }
    IsPreviousProgressFull() {
        var r = this.BeginOpenTime;
        if (r <= 0) return !1;
        var e = TimeUtil_1.TimeUtil.GetServerTime();
        if (e <= r) return !1;
        var t = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveAll();
        if (!t || 0 === t.length) return !1;
        let i = 0;
        for (const a of t) a.Percent > i && (i = a.Percent);
        t = Math.floor((e - r) / TimeUtil_1.TimeUtil.OneDaySeconds) - 1;
        return !(t < 0) && (e = this.GetWorldCurProgressIdForActivityDay(t), (ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveById(e)?.Percent ?? 0) >= i)
    }
    IsCurrentProgressFull() {
        var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveAll();
        if (!r || 0 === r.length) return !1;
        let e = 0;
        for (const t of r) t.Percent > e && (e = t.Percent);
        r = this.GetWorldCurProgressId();
        return (ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveById(r)?.Percent ?? 0) >= e
    }
    GetWorldCanReceiveRewardIds() {
        var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward(),
            e = [],
            t = this.GetWorldCurProgressId();
        for (const i of r) t >= i.Id && !this.jFC.includes(i.Id) && e.push(i.Id);
        return e
    }
    GetPersonalCanReceiveRewardIds() {
        var r = [];
        for (const e of ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveAll()) this.TargetPersonalCanReceive(e.Id) && r.push(e.Id);
        return r
    }
    TargetPersonalCanReceive(r) {
        var e, r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveById(r);
        return !!r && (e = this.GetPersonalCurProgress(), 0 < r.DropId) && e >= r.Progress && !this.HFC.includes(r.Id)
    }
    GetExDataRedPointShowState() {
        var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward(),
            e = this.GetWorldCurProgressId();
        for (const i of r)
            if (e >= i.Id && !this.jFC.includes(i.Id)) return !0;
        for (const a of ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveAll())
            if (this.TargetPersonalCanReceive(a.Id)) return !0;
        if (this.VFC)
            for (const n of this.VFC.values()) {
                var t = n.GetActivityData();
                if (t && t.RedPointShowState) return !0
            }
        return !1
    }
    GetExDataFinishShowState() {
        if (!this.VFC || 0 === this.VFC.size) return !1;
        if (this.VFC)
            for (const e of this.VFC.values()) {
                var r = e.GetActivityData();
                return r && !r.FinishSinkState ? !1 : !0
            }
        return !0
    }
}
exports.AnniversaryActivityData = AnniversaryActivityData;
//# sourceMappingURL=AnniversaryActivityData.js.map