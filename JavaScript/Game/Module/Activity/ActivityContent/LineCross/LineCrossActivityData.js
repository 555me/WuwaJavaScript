"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LineCrossActivityData = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    LineCrossDataDefine_1 = require("./LineCrossDataDefine");
class LineCrossActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.LPu = new Map
    }
    PhraseEx(e) {
        e.Med?.mps.forEach(e => {
            var t = this.GetChallengeData(e.e8n);
            t ? t.Phrase(e) : ((t = new LineCrossDataDefine_1.LineCrossChallengeData)
                .Phrase(e), this.LPu.set(t.GetId(), t))
        })
    }
    GetChallengeData(e) {
        return this.LPu.get(e)
    }
    OnChallengeDataUpdate(e) {
        var t = this.GetChallengeData(e.e8n);
        t ? t.Phrase(e) : ((t = new LineCrossDataDefine_1.LineCrossChallengeData)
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
        for (const r of ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossGroupByGroupId(e)
                .ChallengeList) this.GetChallengeData(r) && t++;
        return t
    }
    GetGroupRewardProgress(e) {
        let t = 0;
        for (const i of ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossGroupByGroupId(e)
                .ChallengeList) {
            var r = this.GetChallengeData(i);
            r && r.GetHasGetReward() && t++
        }
        return t
    }
    GetGroupUnlockTime(e) {
        let t = 0;
        for (const i of ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossGroupByGroupId(e)
                .ChallengeList) {
            var r = this.GetChallengeData(i);
            r && r.GetOpenTime() > t && (t = r.GetOpenTime())
        }
        return t
    }
    GetGroupHasGetReward(e) {
        for (const r of ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossGroupByGroupId(e)
                .ChallengeList) {
            var t = this.GetChallengeData(r);
            if (t && !t.GetHasGetReward()) return !1
        }
        return !0
    }
    GetIfHiddenGroup(e) {
        return 0 < ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossGroupByGroupId(e)
            .NeedFinishGroup.length
    }
    GetChallengeRequireFinishState(e) {
        e = this.GetChallengeData(e);
        return !!e && e.GetPreChallengeState()
    }
    IfGroupShow(e) {
        if (this.GetIfHiddenGroup(e))
            for (const t of ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossGroupByGroupId(e)
                    .NeedFinishGroup)
                if (!this.GetGroupHasGetReward(t)) return !1;
        return !0
    }
    GetGroupState(e) {
        let t = !0;
        for (const i of ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossGroupByGroupId(e)
                .ChallengeList) {
            var r = this.GetChallengeData(i);
            if (!r || !r.GetHasGetReward()) {
                t = !1;
                break
            }
        }
        return t ? 1 : this.GetGroupIfOverUnlockTime(e) ? 0 : 2
    }
    GetShowGroupList() {
        var e = [];
        for (const t of ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossEntranceById(this.Id)
                .GroupList) this.IfGroupShow(t) && e.push(t);
        return e
    }
    GetGroupIfOverUnlockTime(e) {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return this.GetGroupUnlockTime(e) <= t
    }
    GetChallengeIfGetReward(e) {
        e = this.GetChallengeData(e);
        return !!e && e.GetHasGetReward()
    }
    Sid() {
        for (const e of this.LPu.values())
            if (!e.GetHasGetReward()) return !1;
        return !0
    }
    GetExDataFinishShowState() {
        return this.Sid()
    }
    GetExDataRedPointShowState() {
        if (this.GetPreGuideQuestFinishState())
            for (const e of this.LPu.values())
                if (ModelManager_1.ModelManager.LineCrossModel.GetChallengeRedDotState(e.GetId())) return !0;
        return !1
    }
    CheckIfHaveChallenge(e) {
        return this.LPu.has(e)
    }
}
exports.LineCrossActivityData = LineCrossActivityData;
//# sourceMappingURL=LineCrossActivityData.js.map
