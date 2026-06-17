"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotActivityRegressDisposableReward = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../../Manager/ModelManager");
RedDotBase_1 = require("../../../RedDotBase");
class RedDotActivityRegressDisposableReward extends RedDotBase_1.RedDotBase
{

    OnGetEvents()
    {

        return [EventDefine_1.EEventName.RecallActivityInfoUpdate]
    }
    OnCheck(e)
    {

        return ModelManager_1.ModelManager.ActivityRegressModel.ActivityData?.CheckDisposableRewardRedDot()
    }
}
exports.RedDotActivityRegressDisposableReward = RedDotActivityRegressDisposableReward;
//# sourceMappingURL=RedDotActivityRegressDisposableReward.js.map
