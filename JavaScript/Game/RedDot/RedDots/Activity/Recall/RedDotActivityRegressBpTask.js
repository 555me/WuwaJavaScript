"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotActivityRegressBpTask = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../../Manager/ModelManager");
RedDotBase_1 = require("../../../RedDotBase");
class RedDotActivityRegressBpTask extends RedDotBase_1.RedDotBase
{

    OnGetParentName()
    {

        return "ActivityRegressBp"
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.RecallActivityInfoUpdate]
    }
    OnCheck(e)
    {

        return ModelManager_1.ModelManager.ActivityRegressModel.ActivityData?.HasReachableConstantTask() ?? !1
    }
}
exports.RedDotActivityRegressBpTask = RedDotActivityRegressBpTask;
//# sourceMappingURL=RedDotActivityRegressBpTask.js.map
