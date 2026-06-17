"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionCheckIsHasRecommendRecActivity = void 0;
const LevelGeneralBase_1 = require("../LevelGeneralBase");
ModelManager_1 = require("../../Manager/ModelManager");
class LevelConditionCheckIsHasRecommendRecActivity extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, a)
    {

        return ModelManager_1.ModelManager.ActivityModel.IsHasShowingRecommendRecActivity()
    }
}
exports.LevelConditionCheckIsHasRecommendRecActivity = LevelConditionCheckIsHasRecommendRecActivity;
//# sourceMappingURL=LevelConditionCheckIsHasRecommendActivity.js.map
