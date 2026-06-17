"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemDropCatchInMainStory = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemDropCatchInMainStory extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, r) {
        var e = e.BoardId,
            a = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(e);
        return !!a && !!a.IsSpecial && (a.IsNeedSettle ? (await ControllerHolder_1.ControllerHolder
                .DropCatchGameplayController.RequestHistoryScore(), a = {
                    GameplayId: e,
                    HistoryScore: ModelManager_1.ModelManager.DropCatchModel?.GetGameplayScoreRecord(e) ?? 0
                }, await UiManager_1.UiManager.OpenViewAsync("DropCatchStartGameView", a)) :
            ControllerHolder_1.ControllerHolder.DropCatchGameplayController.StartGameplay(e), !0)
    }
    GetViewName(e, r) {}
}
exports.OpenSystemDropCatchInMainStory = OpenSystemDropCatchInMainStory;
//# sourceMappingURL=OpenSystemDropCatchInMainStory.js.map
