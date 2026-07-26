"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckPhantomTeam = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckPhantomTeam extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, a)
    {
        return ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam
    }
}
exports.LevelConditionCheckPhantomTeam = LevelConditionCheckPhantomTeam;
//# sourceMappingURL=LevelConditionCheckPhantomTeam.js.map
