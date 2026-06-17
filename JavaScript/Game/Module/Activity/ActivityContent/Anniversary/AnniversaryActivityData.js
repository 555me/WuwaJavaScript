"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryActivityData = exports.PERSONAL_ITEM_CONFIG_ID = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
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
        super(...arguments), this.p8C = new Map, this.v8C = [], this.y8C = [], this.Do0 = new Set
    }
    PhraseEx(e) {
        e && e.eqC && (this.v8C = e.eqC?.iqC ?? [], this.y8C = e.eqC?.rqC ?? []), this.S8C(), this.$Lp(e.eqC
            ?.ZIp ?? []), TimerSystem_1.GameplayTimerSystem.Delay(() => {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this
                .Id)
        }, TimerSystem_1.MIN_TIME)
    }
    $Lp(e) {
        if (e && 0 !== e.length)
            for (const i of e) {
                var r, t = i.s5n,
                    t = this.GetTargetSubActivityData(t);
                t && (r = MathUtils_1.MathUtils.LongToNumber(i.cps), t.SetUnlockTime(r))
            }
    }
    S8C() {
        this.p8C?.clear();
        var e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceAll();
        if (e) {
            for (const t of e) {
                var r = t.Id;
                let e = void 0;
                switch (r) {
                    case 2:
                        e = new AnniversarySubActivityPinball_1.AnniversarySubActivityPinball(r);
                        break;
                    case 4:
                        e = new AnniversarySubActivityDangoRun_1.AnniversarySubActivityDangoRun(r);
                        break;
                    case 1:
                        e = new AnniversarySubActivityAnniversaryGift_1.AnniversarySubActivityAnniversaryGift(
                        r);
                        break;
                    case 3:
                        e = new AnniversarySubActivityWuWuPack_1.AnniversarySubActivityWuWuPack(r)
                }
                e && this.p8C.set(r, e)
            }
            this.xo0()
        }
    }
    GetTargetSubActivityData(e) {
        if (this.p8C?.has(e)) return this.p8C.get(e)
    }
    xo0() {
        if (this.Do0.clear(), this.p8C)
            for (const t of this.p8C.values()) {
                var e = t.GetActivityId();
                0 < e && this.Do0.add(e)
            }
        var r = CommonParamById_1.configCommonParamById.GetIntArrayConfig(
            "AnniversaryRedDotRelativeActivityList");
        if (r)
            for (const i of r) 0 < i && this.Do0.add(i);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[周年红点] 收集关联活动Id", ["ids", Array.from(this
            .Do0)])
    }
    IsRelativeActivityId(e) {
        return this.Do0.has(e)
    }
    UpdatePersonalRewardIds(e) {
        for (const r of e) this.v8C.includes(r) || this.v8C.push(r)
    }
    UpdateWorldRewardIds(e) {
        for (const r of e) this.y8C.includes(r) || this.y8C.push(r)
    }
    GetWorldRewardIds() {
        return this.y8C
    }
    GetPersonalRewardIds() {
        return this.v8C
    }
    GetPersonalCurProgress() {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(exports
            .PERSONAL_ITEM_CONFIG_ID)
    }
    NeedPlayWorldProgressNumberTweenToday() {
        var e = TimeUtil_1.TimeUtil.GetCurrentCrossDayStamp() / TimeUtil_1.TimeUtil.InverseMillisecond,
            r = ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, AnniversaryDefine_1
                .ANNIVERSARY_ACTIVITY_CACHE_KEY1_WORLD_PROGRESS_TWEEN_DAY, 0, 0),
            t = r !== e;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95,
            "[周年庆] NeedPlayWorldProgressNumberTweenToday", ["activityId", this.Id], ["crossDayStamp", e], [
                "savedStamp", r
            ], ["needPlay", t]), t
    }
    MarkWorldProgressNumberTweenPlayedToday() {
        var e = TimeUtil_1.TimeUtil.GetCurrentCrossDayStamp() / TimeUtil_1.TimeUtil.InverseMillisecond;
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, AnniversaryDefine_1
                .ANNIVERSARY_ACTIVITY_CACHE_KEY1_WORLD_PROGRESS_TWEEN_DAY, 0, 0, e), Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Activity", 95, "[周年庆] MarkWorldProgressNumberTweenPlayedToday", ["activityId", this
                .Id
            ], ["crossDayStamp", e])
    }
    GetWorldCurProgressIdForActivityDay(r) {
        var t = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveAll();
        if (!t || 0 === t.length) return 0;
        var i = this.GetPersonalCurProgress();
        let a = 0;
        for (let e = t.length - 1; 0 <= e; e--) {
            var n = t[e];
            if (n.OpenDay <= r && i >= n.PersonalScore) {
                a = n.Id;
                break
            }
        }
        return a
    }
    GetWorldCurProgressId() {
        var e, r = this.BeginOpenTime;
        return r <= 0 || (e = TimeUtil_1.TimeUtil.GetServerTime()) <= r ? 0 : (e = Math.floor((e - r) /
            TimeUtil_1.TimeUtil.OneDaySeconds), this.GetWorldCurProgressIdForActivityDay(e))
    }
    IsPreviousProgressFull() {
        var e = this.BeginOpenTime;
        if (e <= 0) return !1;
        var r = TimeUtil_1.TimeUtil.GetServerTime();
        if (r <= e) return !1;
        var t = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveAll();
        if (!t || 0 === t.length) return !1;
        let i = 0;
        for (const a of t) a.Percent > i && (i = a.Percent);
        t = Math.floor((r - e) / TimeUtil_1.TimeUtil.OneDaySeconds) - 1;
        return !(t < 0) && (r = this.GetWorldCurProgressIdForActivityDay(t), (ConfigManager_1.ConfigManager
            .AnniversaryActivityConfig.GetWorldProgressCurveById(r)
            ?.Percent ?? 0) >= i)
    }
    IsCurrentProgressFull() {
        var e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveAll();
        if (!e || 0 === e.length) return !1;
        let r = 0;
        for (const t of e) t.Percent > r && (r = t.Percent);
        e = this.GetWorldCurProgressId();
        return (ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveById(e)
            ?.Percent ?? 0) >= r
    }
    GetWorldCanReceiveRewardIds() {
        var e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward(),
            r = [],
            t = this.GetWorldCurProgressId();
        for (const i of e) t >= i.Id && !this.y8C.includes(i.Id) && r.push(i.Id);
        return r
    }
    GetPersonalCanReceiveRewardIds() {
        var e = [];
        for (const r of ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveAll())
            this.TargetPersonalCanReceive(r.Id) && e.push(r.Id);
        return e
    }
    TargetPersonalCanReceive(e) {
        var r, e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveById(e);
        return !!e && (r = this.GetPersonalCurProgress(), 0 < e.DropId) && r >= e.Progress && !this.v8C
            .includes(e.Id)
    }
    GetExDataRedPointShowState() {
        var e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward(),
            r = this.GetWorldCurProgressId();
        for (const t of e)
            if (r >= t.Id && !this.y8C.includes(t.Id)) return !0;
        for (const i of ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveAll())
            if (this.TargetPersonalCanReceive(i.Id)) return !0;
        for (const a of this.Do0)
            if (ModelManager_1.ModelManager.ActivityModel.GetActivityById(a)
                ?.RedPointShowState) return !0;
        return !1
    }
    GetExDataFinishShowState() {
        if (!this.p8C || 0 === this.p8C.size) return !1;
        if (this.p8C)
            for (const r of this.p8C.values()) {
                var e = r.GetActivityData();
                return e && !e.FinishSinkState ? !1 : !0
            }
        return !0
    }
}
exports.AnniversaryActivityData = AnniversaryActivityData;
//# sourceMappingURL=AnniversaryActivityData.js.map
