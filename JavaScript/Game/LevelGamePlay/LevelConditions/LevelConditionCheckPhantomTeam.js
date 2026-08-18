"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckPhantomTeam = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckPhantomTeam extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, o)
    {
        var a = ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam;
        return a && Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckPhantomTeam]条件满足: 处于声骸编队", ["条件Id", e.Id]), a
    }
}
exports.LevelConditionCheckPhantomTeam = LevelConditionCheckPhantomTeam;
//# sourceMappingURL=LevelConditionCheckPhantomTeam.js.map
