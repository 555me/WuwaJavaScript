"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LifePointDrawActivityData = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    LifePointDrawDataDefine_1 = require("./LifePointDrawDataDefine");
class LifePointDrawActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.LPu = new Map
    }
    PhraseEx(e) {
        e.iAu?.mps.forEach(e => {
                var t = this.GetChallengeData(e.e8n);
                t ? t.Phrase(e) : ((t = new LifePointDrawDataDefine_1.LifePointChallengeData)
                    .Phrase(e), this.LPu.set(t.GetId(), t))
            }), ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointEntranceById(this.Id)
            .GroupList.forEach(e => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshLifePointDrawGroupRedDot, e)
            })
    }
    GetChallengeData(e) {
        return this.LPu.get(e)
    }
    OnLifePointChallengeDataUpdate(e) {
        var t = this.GetChallengeData(e.e8n);
        t ? t.Phrase(e) : ((t = new LifePointDrawDataDefine_1.LifePointChallengeData)
            .Phrase(e), this.LPu.set(t.GetId(), t))
    }
    GetChallengeNumber() {
        return this.LPu.size
    }
    GetFinishChallengeNumber() {
        let t = 0;
        return this.LPu.forEach(e => {
            e.GetHasGetReward() && t++
        }), t
    }
    GetGroupChallengeNumber(e) {
        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointGroupByGroupId(e)
                .ChallengeList) this.GetChallengeData(r) && t++;
        return t
    }
    GetGroupUnlockTime(e) {
        let t = 0;
        for (const i of ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointGroupByGroupId(e)
                .ChallengeList) {
            var r = this.GetChallengeData(i);
            r && r.GetOpenTime() > t && (t = r.GetOpenTime())
        }
        return t
    }
    GetGroupIfOverUnlockTime(e) {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return this.GetGroupUnlockTime(e) <= t
    }
    GetGroupHasGetReward(e) {
        for (const r of ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointGroupByGroupId(e)
                .ChallengeList) {
            var t = this.GetChallengeData(r);
            if (t && !t.GetHasGetReward()) return !1
        }
        return !0
    }
    GetGroupRewardProgress(e) {
        let t = 0;
        for (const i of ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointGroupByGroupId(e)
                .ChallengeList) {
            var r = this.GetChallengeData(i);
            r && r.GetHasGetReward() && t++
        }
        return t
    }
    GetChallengeIfGetReward(e) {
        e = this.GetChallengeData(e);
        return !!e && e.GetHasGetReward()
    }
    GetChallengeRequireFinishState(e) {
        e = this.GetChallengeData(e);
        return !!e && e.GetPreChallengeState()
    }
    CheckIfHaveChallenge(e) {
        return this.LPu.has(e)
    }
    GetExDataRedPointShowState() {
        if (this.GetPreGuideQuestFinishState())
            for (const e of this.LPu.values())
                if (ModelManager_1.ModelManager.LifePointDrawModel.GetChallengeRedDotState(e.GetId())) return !
                0;
        return !1
    }
}
exports.LifePointDrawActivityData = LifePointDrawActivityData;
//# sourceMappingURL=LifePointDrawActivityData.js.map
