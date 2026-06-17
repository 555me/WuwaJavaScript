"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerGameStartStage = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerStageBase_1 = require("../GuessJokerStageBase");
class GuessJokerGameStartStage extends GuessJokerStageBase_1.GuessJokerStageBase {
    OnEnter() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId(),
            e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(e);
        e && (e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByRoleId(e.AiRole)) &&
            ModelManager_1.ModelManager.GuessJokerGamePlayModel.ShowOnlyGuessJokerNpc(e.NpcId), ModelManager_1
            .ModelManager.GuessJokerGamePlayModel.OpenGamePlayView(() => {
                ModelManager_1.ModelManager.GuessJokerGamePlayModel.ChangeState(2)
            })
    }
}
exports.GuessJokerGameStartStage = GuessJokerGameStartStage;
//# sourceMappingURL=GuessJokerGameStartStage.js.map
