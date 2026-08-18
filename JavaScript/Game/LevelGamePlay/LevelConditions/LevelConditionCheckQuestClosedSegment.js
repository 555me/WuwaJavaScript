"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckQuestClosedSegment = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckQuestClosedSegment extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, o)
    {
        var r = ModelManager_1.ModelManager.GeneralLogicTreeModel.IsInClosedSegmentOccupation();
        return r && Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckQuestClosedSegment]条件满足: 处于封闭任务流程", ["条件Id", e.Id]), r
    }
}
exports.LevelConditionCheckQuestClosedSegment = LevelConditionCheckQuestClosedSegment;
//# sourceMappingURL=LevelConditionCheckQuestClosedSegment.js.map
