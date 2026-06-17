"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotActivityRegressBpReward = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotActivityRegressBpReward extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "ActivityRegressBp"
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.RecallActivityInfoUpdate]
    }
    OnCheck(e) {
        return ModelManager_1.ModelManager.ActivityRegressModel.ActivityData
        ?.CheckRegressScoreRewardReached() ?? !1
    }
}
exports.RedDotActivityRegressBpReward = RedDotActivityRegressBpReward;
//# sourceMappingURL=RedDotActivityRegressBpReward.js.map
