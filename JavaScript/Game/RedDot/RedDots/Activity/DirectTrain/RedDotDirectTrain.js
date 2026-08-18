"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotDirectTrainProEntry = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityDirectTrainHelper_1 = require("../../../../Module/Activity/ActivityContent/DirectTrain/ActivityDirectTrainHelper");
RedDotBase_1 = require("../../../RedDotBase");
class RedDotDirectTrainProEntry extends RedDotBase_1.RedDotBase
{
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate]
    }
    IsAllEventParamAsUId()
    {
        return !1
    }
    OnCheck(e)
    {
        return !!ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsProOpen && (ModelManager_1.ModelManager.DirectTrainModel?.HasUnReadSubActivity() ?? !1)
    }
}
exports.RedDotDirectTrainProEntry = RedDotDirectTrainProEntry;
//# sourceMappingURL=RedDotDirectTrain.js.map
