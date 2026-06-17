"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerAiPlayCardTask = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerController_1 = require("../../GuessJokerController"),
    GuessJokerCallbackAction_1 = require("../Action/GuessJokerCallbackAction"),
    GuessJokerCallbackWithCompleteAction_1 = require("../Action/GuessJokerCallbackWithCompleteAction"),
    GuessJokerCollectCardsAction_1 = require("../Action/GuessJokerCollectCardsAction"),
    GuessJokerGroupAction_1 = require("../Action/GuessJokerGroupAction"),
    GuessJokerMoveCardsAction_1 = require("../Action/GuessJokerMoveCardsAction"),
    GuessJokerRemoveMiddleCardsAction_1 = require("../Action/GuessJokerRemoveMiddleCardsAction"),
    GuessJokerRoundStartTipAction_1 = require("../Action/GuessJokerRoundStartTipAction"),
    GuessJokerShowCardsAction_1 = require("../Action/GuessJokerShowCardsAction"),
    GuessJokerShuffleCardsAction_1 = require("../Action/GuessJokerShuffleCardsAction"),
    GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerAiPlayCardTask extends GuessJokerTaskBase_1.GuessJokerTaskBase {
    constructor(e) {
        super(), this.CardIdList = [], this.CardIdList = e.OXm.Yru
    }
    OnExecute() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.RoundNumber;
        if (0 === this.CardIdList.length) 0 === e && !ModelManager_1.ModelManager.GuessJokerGamePlayModel
            .ShowInitialNoPairTip || GuessJokerController_1.GuessJokerController.OpenGuessJokerFloatTipsView(
                "GuessJoker_Ai_NoPlayCard"), this.aGg();
        else {
            const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "Ai出牌：" + this.CardIdList.toString());
            var o = [],
                e = (0 === e && (s.UpdateCurrentPlayer(1), o.push(new GuessJokerRoundStartTipAction_1
                        .GuessJokerRoundStartTipAction(1))), ModelManager_1.ModelManager.GuessJokerGamePlayModel
                    ?.UpdateCardBelongPlayerType(this.CardIdList), ModelManager_1.ModelManager
                    .GuessJokerGamePlayModel.GetHandCardsByPlayer(1)
                    .length),
                e = 0 === e;
            o.push(new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                    s.SetPositionPanelCardsDark(3, !0)
                }), new GuessJokerShowCardsAction_1.GuessJokerShowCardsAction(this.CardIdList, !0),
                new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {}),
                new GuessJokerGroupAction_1.GuessJokerGroupAction([new GuessJokerMoveCardsAction_1
                    .GuessJokerMoveCardsAction(this.CardIdList, 7), new GuessJokerCollectCardsAction_1
                    .GuessJokerCollectCardsAction(1, 2)
                ])), e ? o.push(new GuessJokerCallbackWithCompleteAction_1
                .GuessJokerCallbackWithCompleteAction(e => {
                    s.ShowWinLoseReasonTip(1, "GuessJoker_PlayAllCardsTipText", !0, () => {
                        e(), this.FinishTask()
                    })
                })) : (o.push(new GuessJokerRemoveMiddleCardsAction_1.GuessJokerRemoveMiddleCardsAction), o
                .push(new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                    s.SetPositionPanelCardsDark(3, !1)
                })), o.push(new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                    ModelManager_1.ModelManager.GuessJokerGamePlayModel.UpdateNpcIdleState(), this
                        .aGg()
                }))), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushActions(o)
        }
    }
    aGg() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel.HasAiNewCardInHand() ? ModelManager_1.ModelManager
            .GuessJokerGamePlayModel.PushActions([new GuessJokerCollectCardsAction_1
                .GuessJokerCollectCardsAction(1, 2), new GuessJokerShuffleCardsAction_1
                .GuessJokerShuffleCardsAction(2), new GuessJokerCallbackAction_1.GuessJokerCallbackAction(
                () => {
                        ModelManager_1.ModelManager.GuessJokerGamePlayModel.ClearAiDrawnCard(), this
                            .FinishTask()
                    })
            ]) : (ModelManager_1.ModelManager.GuessJokerGamePlayModel.ClearAiDrawnCard(), this.FinishTask())
    }
}
exports.GuessJokerAiPlayCardTask = GuessJokerAiPlayCardTask;
//# sourceMappingURL=GuessJokerAiPlayCardTask.js.map
