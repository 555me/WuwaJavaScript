"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlagChallengeExitHandler = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class FlagChallengeExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{

    Checker()
    {

        return ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon
    }
    HandleExit(e)
    {

        ControllerHolder_1.ControllerHolder.FlagChallengeBattleController.OpenPauseView()
    }
}
exports.FlagChallengeExitHandler = FlagChallengeExitHandler;
//# sourceMappingURL=FlagChallengeExitHandler.js.map
