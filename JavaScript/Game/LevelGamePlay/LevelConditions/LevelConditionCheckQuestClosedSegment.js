"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckQuestClosedSegment = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckQuestClosedSegment extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        return ModelManager_1.ModelManager.GeneralLogicTreeModel.IsInClosedSegmentOccupation()
    }
}
exports.LevelConditionCheckQuestClosedSegment = LevelConditionCheckQuestClosedSegment;
//# sourceMappingURL=LevelConditionCheckQuestClosedSegment.js.map
