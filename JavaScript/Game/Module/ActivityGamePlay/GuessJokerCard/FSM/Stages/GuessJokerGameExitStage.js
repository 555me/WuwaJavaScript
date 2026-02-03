"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerGameExitStage = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerStageBase_1 = require("../GuessJokerStageBase");
class GuessJokerGameExitStage extends GuessJokerStageBase_1.GuessJokerStageBase {
    OnEnter() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel.CloseGamePlayViewAsync().then(() => {}).catch(e => {
            Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJoker关闭游戏界面失败", ["error", e])
        });
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId(),
            r = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetRoleId(),
            r = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByRoleId(r)?.NpcId,
            a = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetGuessJokerGameData(e).FirstPass;
        !ModelManager_1.ModelManager.GuessJokerGamePlayModel.IsFinish && a && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpringManorGameplayFinish, 1, e), r && ModelManager_1.ModelManager.GuessJokerGamePlayModel.ShowOnlyGuessJokerNpc(r)
    }
}
exports.GuessJokerGameExitStage = GuessJokerGameExitStage;
//# sourceMappingURL=GuessJokerGameExitStage.js.map