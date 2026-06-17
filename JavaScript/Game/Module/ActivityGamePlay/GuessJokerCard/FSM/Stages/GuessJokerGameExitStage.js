"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerGameExitStage = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerStageBase_1 = require("../GuessJokerStageBase");
class GuessJokerGameExitStage extends GuessJokerStageBase_1.GuessJokerStageBase {
    OnEnter() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel.CloseGamePlayViewAsync()
            .then(() => {})
            .catch(e => {
                Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker关闭游戏界面失败", [
                    "error", e
                ])
            });
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetRoleId(),
            e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByRoleId(e)
            ?.NpcId;
        e && ModelManager_1.ModelManager.GuessJokerGamePlayModel.ShowOnlyGuessJokerNpc(e)
    }
}
exports.GuessJokerGameExitStage = GuessJokerGameExitStage;
//# sourceMappingURL=GuessJokerGameExitStage.js.map
