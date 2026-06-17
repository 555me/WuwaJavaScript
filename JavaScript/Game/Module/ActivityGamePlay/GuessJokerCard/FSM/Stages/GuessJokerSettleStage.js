"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerSettleStage = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GuessJokerPlotAction_1 = require("../../Data/Action/GuessJokerPlotAction"),
    GuessJokerStageBase_1 = require("../GuessJokerStageBase");
class GuessJokerSettleStage extends GuessJokerStageBase_1.GuessJokerStageBase {
    OnEnter() {
        var e = 1 === ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetWinner();
        const s = e ? 13 : 14;
        e = e ? "GuessJokerSettleFailView" : "GuessJokerSettleWinView";
        UiManager_1.UiManager.OpenView(e, void 0, () => {
            ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushPlotActions([
                new GuessJokerPlotAction_1.GuessJokerPlotAction(1, s)
            ])
        }), ModelManager_1.ModelManager.GuessJokerGamePlayModel.SettleGameClear()
    }
}
exports.GuessJokerSettleStage = GuessJokerSettleStage;
//# sourceMappingURL=GuessJokerSettleStage.js.map
