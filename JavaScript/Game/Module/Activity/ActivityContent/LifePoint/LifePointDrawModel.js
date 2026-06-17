"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LifePointDrawModel = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
class LifePointDrawModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.CurrentChallengeFinishState = !1
    }
    GetProgressByActivityId(e, r)
    {

        var t;
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return e ? (t = e.GetFinishChallengeNumber(); e = e.GetChallengeNumber(), StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r) ?? "", t.toString(), e.toString())) : ""
    }
    GetGroupUnlockState(e, r)
    {

        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && e.GetGroupIfOverUnlockTime(r)
    }
    GetGroupUnlockTime(e, r)
    {

        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return e ? e.GetGroupUnlockTime(r) : 0
    }
    GetGroupRewardState(e, r)
    {

        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && e.GetGroupHasGetReward(r)
    }
    GetGroupRewardProgress(e, r)
    {

        var t;
        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return e ? (t = e.GetGroupRewardProgress(r); e = e.GetGroupChallengeNumber(r), StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Colorful_Challenge_Progress") ?? "", t.toString(), e.toString())) : ""
    }
    GetGroupRedDotState(e)
    {

        e = ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointGroupByGroupId(e);
        if (e)
            for (const r of e.ChallengeList)
                if (this.GetChallengeRedDotState(r)) return !0;
        return !1
    }
    GetChallengeFinishState(e, r)
    {

        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && e.GetChallengeIfGetReward(r)
    }
    GetChallengeRequireFinishState(e, r)
    {

        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        return !!e && e.GetChallengeRequireFinishState(r)
    }
    GetChallengeRedDotState(e)
    {

        var r, t, o;
        let a = void 0;
        for (const i of ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities())
            if (i.Type === Protocol_1.Aki.Protocol.uks.iAu)
            {

                var n = i;
                if (n.CheckIfHaveChallenge(e))
                {

                    a = n;
                    break
                }
            } return !!a && (r = ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(a.Id, 0, e, 0, 0); t = ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointChallengeById(e).GroupId; o = this.GetChallengeRequireFinishState(a.Id, e); 0 === r) && a.GetGroupIfOverUnlockTime(t) && o
    }
    SaveChallengeRedDotState(e, r)
    {

        let t = void 0;
        for (const a of ModelManager_1.ModelManager.ActivityModel.GetCurrentShowingActivities())
            if (a.Type === Protocol_1.Aki.Protocol.uks.iAu)
            {

                var o = a;
                if (o.CheckIfHaveChallenge(r))
                {

                    t = o;
                    break
                }
            } t && ModelManager_1.ModelManager.ActivityModel.SaveActivityData(e, r, 0, 0, 1)
    }
}
exports.LifePointDrawModel = LifePointDrawModel;
//# sourceMappingURL=LifePointDrawModel.js.map
