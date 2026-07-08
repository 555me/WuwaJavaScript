"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckIsInDragActorPlay = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
LevelGeneralBase_1 = require("../../LevelGeneralBase");
class LevelConditionCheckIsInDragActorPlay extends LevelGeneralBase_1.LevelConditionBase
{
    CheckNew(e, r, a)
    {
        return e.IsIn === ModelManager_1.ModelManager.SplineConstrainedDragModel.GetDragActorPlayActive()
    }
}
exports.LevelConditionCheckIsInDragActorPlay = LevelConditionCheckIsInDragActorPlay;
//# sourceMappingURL=LevelConditionCheckIsInDragActorPlay.js.map
