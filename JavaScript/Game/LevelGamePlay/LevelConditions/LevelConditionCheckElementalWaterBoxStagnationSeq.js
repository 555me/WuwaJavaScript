"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckElementalWaterBoxStagnationSeq = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckElementalWaterBoxStagnationSeq extends LevelGeneralBase_1.LevelConditionBase
{
    CheckNew(e, a)
    {
        var n;
        return !!(e && (n = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(e.EntityId)?.Entity)?.Valid && n.GetComponent(229)?.HasTag(-181361844) && (n = n.GetComponent(182))) && n.IsSequencePlayBetweenMarks(e.StartMark, e.EndMark)
    }
}
exports.LevelConditionCheckElementalWaterBoxStagnationSeq = LevelConditionCheckElementalWaterBoxStagnationSeq;
//# sourceMappingURL=LevelConditionCheckElementalWaterBoxStagnationSeq.js.map
