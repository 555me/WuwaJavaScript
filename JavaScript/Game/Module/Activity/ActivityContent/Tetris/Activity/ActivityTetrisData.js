"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityTetrisData = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../../ActivityData"),
    TerisDefine_1 = require("../TerisDefine"),
    TetrisUtils_1 = require("../TetrisUtils"),
    ActivityTetrisController_1 = require("./ActivityTetrisController");
class ActivityTetrisData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.qTg = new Map
    }
    PhraseEx(e) {
        e = e.klC?.qlC;
        if (e)
            for (const t of e) this.qTg.set(t.s5n, t)
    }
    CheckChallengeComplete(e) {
        e = this.qTg.get(e);
        return !!e && e.Y4n === Protocol_1.Aki.Protocol.HlC.Proto_TetrisFinished
    }
    CheckPreChallengeComplete(e) {
        e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(e);
        return 0 === e.UnlockId || this.CheckChallengeComplete(e.UnlockId)
    }
    CheckChallengeIsOpen(e) {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return !!this.qTg.get(e) && Number(MathUtils_1.MathUtils.LongToBigInt(this.qTg.get(e)
            .yzs)) <= t
    }
    UpdateChallengeState(e, t) {
        var r = this.qTg.get(e);
        r && (r.Y4n = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnTetrisChallengeStateUpdate,
            e))
    }
    CheckGroupRedPointShow(e) {
        for (const t of e)
            if (this.CheckChallengeRedPointShow(t)) return !0;
        return !1
    }
    CheckChallengeRedPointShow(e) {
        var t = ActivityTetrisController_1.ActivityTetrisController.ActivityId,
            r = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(e);
        return !this.CheckChallengeComplete(e) && !!this.CheckChallengeIsOpen(e) && !(0 !== r.UnlockId && !this
            .CheckChallengeComplete(r.UnlockId) || ModelManager_1.ModelManager.ActivityModel
            .GetActivityCacheData(t, 0, TerisDefine_1.TETRIS_REDPOINT_KEY, e, 0))
    }
    GetUnlockDesc(e) {
        var e = Number(MathUtils_1.MathUtils.LongToBigInt(this.qTg.get(e)
                .yzs)),
            t = TimeUtil_1.TimeUtil.GetServerTime();
        return !(e <= t) && TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(e - t)
            .CountDownText || ""
    }
    GetCompleteChallengeCount() {
        let e = 0;
        for (const t of this.qTg.values()) t.Y4n === Protocol_1.Aki.Protocol.HlC.Proto_TetrisFinished && e++;
        return e
    }
    GetCurrentChallengeCount() {
        return this.qTg.size
    }
    GetDisplayChallengeCount() {
        let e = 0;
        for (const r of this.qTg.keys()) {
            var t = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(r);
            t ? TetrisUtils_1.TetrisUtils.IsEggLevel(t) && !this.CheckPreChallengeComplete(r) || e++ : e++
        }
        return e
    }
    GetExDataFinishShowState() {
        return this.GetCompleteChallengeCount() === this.GetCurrentChallengeCount()
    }
    GetExDataRedPointShowState() {
        return this.GetPreGuideQuestFinishState() && ActivityTetrisController_1.ActivityTetrisController
            .GetRedPointShow()
    }
}
exports.ActivityTetrisData = ActivityTetrisData;
//# sourceMappingURL=ActivityTetrisData.js.map
