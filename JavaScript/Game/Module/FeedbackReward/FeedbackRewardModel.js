"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeedbackRewardModel = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    ConfigManager_1 = require("../../Manager/ConfigManager");
class FeedbackRewardModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.g0g = new Map, this.C0g = new Map, this.MaxShowScore = 0, this.CurrentPointCount = 0, this.CurrentLoginDayCount = 0
    }
    OnInit() {
        for (const e of ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardAll() ?? []) this.g0g.set(e.Id, 0);
        for (const r of ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackTaskAll() ?? []) this.C0g.set(r.TaskId, 0);
        return this.MaxShowScore = CommonParamById_1.configCommonParamById.GetIntConfig("FeedbackRewardMaxScore") ?? 0, !0
    }
    GetAllRewardList() {
        return Array.from(this.g0g.keys())
    }
    GetFeedbackRewardState(e) {
        return this.g0g.get(e) ?? 0
    }
    GetFeedbackTaskCurrentPoint(e) {
        return this.C0g.get(e) ?? 0
    }
    GetFeedbackTaskList() {
        return Array.from(this.C0g.keys())
    }
    GetFeedbackRewardCanClaim() {
        var e, r, a = [];
        for ([e, r] of this.g0g) 1 === r && a.push(e);
        return a
    }
    RefreshFeedBackRewardMapState(e) {
        for (var [r] of this.g0g) e.includes(r) ? this.g0g.set(r, 2) : ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardById(r).Target <= this.CurrentPointCount && this.g0g.set(r, 1)
    }
    RefreshFeedBackTask(e) {
        for (const r of e) this.C0g.set(r.s5n, r.SMs)
    }
    GetCanFinishRewardId() {
        var e, r, a = [];
        for ([e, r] of this.g0g) 1 === r && a.push(e);
        return a
    }
    CheckRedDot() {
        for (var [, e] of this.g0g)
            if (1 === e) return !0;
        return !1
    }
    GetMaxFinishRewardId() {
        let e = 0;
        for (var [r, a] of this.g0g) 1 === a && e < r && (e = r);
        return e
    }
    GetCanClaimRewardIds() {
        var e, r, a = [];
        for ([e, r] of this.g0g) 1 === r && a.push(e);
        return a
    }
}
exports.FeedbackRewardModel = FeedbackRewardModel;
//# sourceMappingURL=FeedbackRewardModel.js.map