"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LineCrossModel = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class LineCrossModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.CurrentChallengeFinishState = !1
    }
    GetProgressByActivityId(e, r) {
        var t, e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return e ? (t = e.GetFinishChallengeNumber(), e = e.GetChallengeNumber(), StringUtils_1.StringUtils
            .Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r) ?? "", t.toString(), e
            .toString())) : ""
    }
    GetGroupUnlockState(e, r) {
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && 2 !== e.GetGroupState(r)
    }
    GetGroupRewardProgress(e, r) {
        var t, e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return e ? (t = e.GetGroupRewardProgress(r), e = e.GetGroupChallengeNumber(r), StringUtils_1.StringUtils
            .Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("LineCrossProgress") ?? "", t
                .toString(), e.toString())) : ""
    }
    GetLockDescription(e, r) {
        e = this.GetGroupUnlockTime(e, r), r = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat(e - TimeUtil_1
            .TimeUtil.GetServerTime());
        return StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
            "LineCrossLock") ?? "", r.CountDownText)
    }
    GetGroupUnlockTime(e, r) {
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return e ? e.GetGroupUnlockTime(r) : 0
    }
    GetShowGroupList(e) {
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return e ? e.GetShowGroupList() : []
    }
    GetGroupRewardState(e, r) {
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && e.GetGroupHasGetReward(r)
    }
    GetIfHiddenGroup(e, r) {
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && e.GetIfHiddenGroup(r)
    }
    GetGroupIfShow(e, r) {
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && e.IfGroupShow(r)
    }
    GetChallengeRequireFinishState(e, r) {
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && e.GetChallengeRequireFinishState(r)
    }
    GetGroupState(e, r) {
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return e ? e.GetGroupState(r) : 0
    }
    GetGroupRedDotState(e) {
        e = ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossGroupByGroupId(e);
        if (e)
            for (const r of e.ChallengeList)
                if (this.GetChallengeRedDotState(r)) return !0;
        return !1
    }
    GetChallengeFinishState(e, r) {
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && e.GetChallengeIfGetReward(r)
    }
    SaveChallengeRedDotState(e, r) {
        let t = void 0;
        for (const a of ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities())
            if (a.Type === Protocol_1.Aki.Protocol.uks.Proto_LineCross) {
                var o = a;
                if (o.CheckIfHaveChallenge(r)) {
                    t = o;
                    break
                }
            } t && ModelManager_1.ModelManager.ActivityModel.SaveActivityData(e, r, 0, 0, 1)
    }
    GetChallengeRedDotState(e) {
        var r, t, o, a = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki
            .Protocol.uks.Proto_LineCross);
        let n = void 0;
        return !!(n = 0 < a.length ? a[0] : n) && (a = ModelManager_1.ModelManager.ActivityModel
            .GetActivityCacheData(n.Id, 0, e, 0, 0), r = ConfigManager_1.ConfigManager.LineCrossConfig
            .GetLineCrossChallengeById(e)
            .GroupId, e = this.GetChallengeRequireFinishState(n.Id, e), t = this.GetIfHiddenGroup(n.Id, r),
            o = this.GetGroupIfShow(n.Id, r), !(t && !o)) && 0 === a && n.GetGroupIfOverUnlockTime(r) && e
    }
}
exports.LineCrossModel = LineCrossModel;
//# sourceMappingURL=LineCrossModel.js.map
