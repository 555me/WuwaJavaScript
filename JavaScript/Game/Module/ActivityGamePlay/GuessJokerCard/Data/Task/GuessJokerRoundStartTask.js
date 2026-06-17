"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerRoundStartTask = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerCallbackAction_1 = require("../Action/GuessJokerCallbackAction"),
    GuessJokerCallbackWithCompleteAction_1 = require("../Action/GuessJokerCallbackWithCompleteAction"),
    GuessJokerPlotAction_1 = require("../Action/GuessJokerPlotAction"),
    GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerRoundStartTask extends GuessJokerTaskBase_1.GuessJokerTaskBase {
    constructor(e) {
        super(), this.hLf = 0, this.lLf = 0, this.hLf = e.Zg1, this.lLf = e.LXm
    }
    OnExecute() {
        const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel?.GetGamePlayView();
        if (s) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, `回合开始：${this.hLf} 白板变化：` + this.lLf);
            const o = void 0 !== ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetBlankCardData();
            ModelManager_1.ModelManager.GuessJokerGamePlayModel.NextRound(), 0 < this.lLf && o && (e =
                    ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetBlankCardData()) && e
                .ChangeBlankValue(this.lLf);
            var e = [];
            1 === ModelManager_1.ModelManager.GuessJokerGamePlayModel.RoundNumber && (e.push(
                new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(e => {
                    s.ShowInitialRoundTip(!1, e)
                })), e.push(new GuessJokerCallbackWithCompleteAction_1
                .GuessJokerCallbackWithCompleteAction(o => {
                    s.ShowOfficialRoundStartTip(() => {
                        o();
                        var e = [];
                        1 === ModelManager_1.ModelManager.GuessJokerGamePlayModel
                            .FirstPlayerTurn ? e.push(new GuessJokerPlotAction_1
                                .GuessJokerPlotAction(1, 1), new GuessJokerPlotAction_1
                                .GuessJokerPlotAction(0, 2)) : e.push(
                                new GuessJokerPlotAction_1.GuessJokerPlotAction(1, 2),
                                new GuessJokerPlotAction_1.GuessJokerPlotAction(0, 1)),
                            ModelManager_1.ModelManager.GuessJokerGamePlayModel
                            .PushPlotActions(e)
                    })
                }))), e.push(new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                s.ClearAllCardsChecking(), ModelManager_1.ModelManager.GuessJokerGamePlayModel
                    .UpdateNpcIdleState(), o ? (s.BlankCardAnimPlay(), s.PlayGamePlayViewSequence(
                        "LevelChange", () => {
                            this.FinishTask()
                        })) : (s.UpdateRoundNumber(), this.FinishTask())
            })), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushActions(e)
        } else this.FinishTask()
    }
}
exports.GuessJokerRoundStartTask = GuessJokerRoundStartTask;
//# sourceMappingURL=GuessJokerRoundStartTask.js.map
