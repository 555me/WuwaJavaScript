"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckGiantCanChangeMood = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckGiantCanChangeMood extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, a)
    {
        return ModelManager_1.ModelManager.GiantModel.CanChangeMood()
    }
}
exports.LevelConditionCheckGiantCanChangeMood = LevelConditionCheckGiantCanChangeMood;
//# sourceMappingURL=LevelConditionCheckGiantCanChangeMood.js.map
