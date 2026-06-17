"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityEncircleData = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    ActivityEncircleController_1 = require("./ActivityEncircleController"),
    EncircleDefine_1 = require("./EncircleDefine");
class ActivityEncircleData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.qTg = new Map, this.CPg = new Map
    }
    PhraseEx(e) {
        e = e.eyg?.mps;
        if (e)
            for (const t of e) this.qTg.set(t.e8n, t)
    }
    CheckChallengeNewUnlock(e) {
        return !0 === this.CPg.get(e)
    }
    MarkChallengeNewUnlock(e, t = !1) {
        this.CPg.set(e, t)
    }
    CheckChallengeComplete(e) {
        e = this.qTg.get(e);
        return !!e && e.eE_
    }
    CheckPreChallengeComplete(e) {
        e = ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleChallengeConfig(e);
        return 0 === e.PreId || this.CheckChallengeComplete(e.PreId)
    }
    GetCompleteChallengeCount() {
        var e = ActivityEncircleController_1.ActivityEncircleController.ActivityId,
            e = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetEncircleGroups(e);
        if (!e) return 0;
        let t = 0;
        for (const r of e) this.CheckChallengeComplete(r.Challenges[0]) && t++, this.CheckChallengeComplete(r
            .Challenges[1]) && t++;
        return t
    }
    GetCurrentChallengeCount() {
        var e = ActivityEncircleController_1.ActivityEncircleController.ActivityId,
            e = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetEncircleGroups(e);
        if (!e) return 0;
        let t = 0;
        for (const r of e) t += r.Challenges.length;
        return t
    }
    GetCurrentChallenge() {
        var e = ActivityEncircleController_1.ActivityEncircleController.ActivityId,
            e = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetEncircleGroups(e);
        if (e)
            for (const t of e)
                for (const r of t.Challenges)
                    if (!this.CheckChallengeComplete(r)) return r;
        return 0
    }
    GetCurrentGroup() {
        var e = ActivityEncircleController_1.ActivityEncircleController.ActivityId,
            e = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetEncircleGroups(e);
        if (!e) return 0;
        for (const t of e)
            if (!this.CheckChallengeComplete(t.Challenges[0])) return t.Id;
        return e.length
    }
    GetChallengeRecord(e) {
        return this.qTg.get(e) ? this.qTg.get(e)
            .tyg : 0
    }
    UpdateChallengeInfo(e) {
        this.CPg.get(e.e8n) || this.CheckChallengeComplete(e.e8n) || 0 !== ConfigManager_1.ConfigManager
            .ActivityEncircleConfig.GetEncircleChallengeConfig(e.e8n)
            .Difficulty || this.CPg.set(e.e8n, !0), this.qTg.set(e.e8n, e), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.EncircleDataUpdate, e)
    }
    CheckChallengeIsOpen(e) {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return !!this.qTg.get(e) && Number(MathUtils_1.MathUtils.LongToBigInt(this.qTg.get(e)
            .pDs)) <= t
    }
    GetUnlockDesc(e) {
        var e = Number(MathUtils_1.MathUtils.LongToBigInt(this.qTg.get(e)
                .pDs)),
            t = TimeUtil_1.TimeUtil.GetServerTime();
        return !(e <= t) && TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(e - t)
            .CountDownText || ""
    }
    CheckGroupRedPointShow(e) {
        e = ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleGroup(e);
        let t = !1;
        return this.CheckChallengeRedPointShow(e.Challenges[0]) && (t = !0), t = this
            .CheckChallengeRedPointShow(e.Challenges[1]) ? !0 : t
    }
    CheckChallengeRedPointShow(e) {
        var t = ActivityEncircleController_1.ActivityEncircleController.ActivityId,
            r = ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleChallengeConfig(e);
        return !this.CheckChallengeComplete(e) && !!this.CheckChallengeIsOpen(e) && !(0 !== r.PreId && !this
            .CheckChallengeComplete(r.PreId) || ModelManager_1.ModelManager.ActivityModel
            .GetActivityCacheData(t, 0, EncircleDefine_1.ENCIRCLE_REDPOINT_KEY, e, 0))
    }
    GetExDataFinishShowState() {
        return this.GetCompleteChallengeCount() === this.GetCurrentChallengeCount()
    }
    GetExDataRedPointShowState() {
        return ActivityEncircleController_1.ActivityEncircleController.GetRedPointShow()
    }
}
exports.ActivityEncircleData = ActivityEncircleData;
//# sourceMappingURL=ActivityEncircleData.js.map
