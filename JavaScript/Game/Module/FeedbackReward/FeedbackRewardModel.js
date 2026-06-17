"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FeedbackRewardModel = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../Manager/ConfigManager");
class FeedbackRewardModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.C0g = new Map;
        this.p0g = new Map;
        this.MaxShowScore = 0;
        this.CurrentPointCount = 0;
        this.CurrentLoginDayCount = 0
    }
    OnInit()
    {

        for (const e of ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardAll() ?? []) this.C0g.set(e.Id, 0);
        for (const r of ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackTaskAll() ?? []) this.p0g.set(r.TaskId, 0);
        return this.MaxShowScore = CommonParamById_1.configCommonParamById.GetIntConfig("FeedbackRewardMaxScore") ?? 0, !0
    }
    GetAllRewardList()
    {

        return Array.from(this.C0g.keys())
    }
    GetFeedbackRewardState(e)
    {

        return this.C0g.get(e) ?? 0
    }
    GetFeedbackTaskCurrentPoint(e)
    {

        return this.p0g.get(e) ?? 0
    }
    GetFeedbackTaskList()
    {

        return Array.from(this.p0g.keys())
    }
    GetFeedbackRewardCanClaim()
    {

        var e, r;
        a = [];
        for ([e, r] of this.C0g) 1 === r && a.push(e);
        return a
    }
    RefreshFeedBackRewardMapState(e)
    {

        for (var [r] of this.C0g) e.includes(r) ? this.C0g.set(r, 2) : ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardById(r).Target <= this.CurrentPointCount && this.C0g.set(r, 1)
    }
    RefreshFeedBackTask(e)
    {

        for (const r of e) this.p0g.set(r.s5n, r.SMs)
    }
    GetCanFinishRewardId()
    {

        var e, r;
        a = [];
        for ([e, r] of this.C0g) 1 === r && a.push(e);
        return a
    }
    CheckRedDot()
    {

        for (var [, e] of this.C0g)
            if (1 === e) return !0;
        return !1
    }
    GetMaxFinishRewardId()
    {

        let e = 0;
        for (var [r, a] of this.C0g) 1 === a && e < r && (e = r);
        return e
    }
    GetCanClaimRewardIds()
    {

        var e, r;
        a = [];
        for ([e, r] of this.C0g) 1 === r && a.push(e);
        return a
    }
}
exports.FeedbackRewardModel = FeedbackRewardModel;
//# sourceMappingURL=FeedbackRewardModel.js.map
