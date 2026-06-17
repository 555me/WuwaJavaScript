"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerPlayerPlayCardTask = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerController_1 = require("../../GuessJokerController"),
    GuessJokerCallbackAction_1 = require("../Action/GuessJokerCallbackAction"),
    GuessJokerCallbackWithCompleteAction_1 = require("../Action/GuessJokerCallbackWithCompleteAction"),
    GuessJokerCollectCardsAction_1 = require("../Action/GuessJokerCollectCardsAction"),
    GuessJokerGroupAction_1 = require("../Action/GuessJokerGroupAction"),
    GuessJokerMoveCardsAction_1 = require("../Action/GuessJokerMoveCardsAction"),
    GuessJokerRemoveMiddleCardsAction_1 = require("../Action/GuessJokerRemoveMiddleCardsAction"),
    GuessJokerRoundStartTipAction_1 = require("../Action/GuessJokerRoundStartTipAction"),
    GuessJokerShuffleCardsAction_1 = require("../Action/GuessJokerShuffleCardsAction"),
    GuessJokerUpCardsAction_1 = require("../Action/GuessJokerUpCardsAction"),
    GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerPlayerPlayCardTask extends GuessJokerTaskBase_1.GuessJokerTaskBase {
    constructor() {
        super(), this.TaskType = 1
    }
    OnExecute() {
        const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        if (s) {
            ModelManager_1.ModelManager.GuessJokerGamePlayModel.SetNpcEnterInteractiveStage(!0), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "【task】玩家出牌");
            var o = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetPlayerPlayCardIdList();
            const r = [];
            let e = 0;
            for (const a of o) r.push(...a.CardIdList), e++;
            if (0 === e) {
                const n = ModelManager_1.ModelManager.GuessJokerGamePlayModel.RoundNumber;
                0 === n && !ModelManager_1.ModelManager.GuessJokerGamePlayModel.ShowInitialNoPairTip ||
                    GuessJokerController_1.GuessJokerController.OpenGuessJokerFloatTipsView(
                        "GuessJoker_Player_NoPlayCard"), void ModelManager_1.ModelManager
                    .GuessJokerGamePlayModel.PushActions([new GuessJokerCollectCardsAction_1
                        .GuessJokerCollectCardsAction(0, 3), new GuessJokerCallbackAction_1
                        .GuessJokerCallbackAction(() => {
                            this.SetRequestFinished(!0), ControllerHolder_1.ControllerHolder
                                .GuessJokerController.RequestJokerGuessPlayCard([], () => {
                                    this.aGg()
                                })
                        })
                    ])
            } else {
                s.SetPlayerPlayCardInteractiveCallback(r => {
                    this.CanSendRequest() ? (this.SetRequestFinished(!0), ControllerHolder_1
                        .ControllerHolder.GuessJokerController.RequestJokerGuessPlayCard(r, () => {
                            0 === r.length && ControllerHolder_1.ControllerHolder
                                .GuessJokerController.OpenGuessJokerFloatTipsView(
                                    "GuessJoker_Player_GiveUpPlayCard"), ModelManager_1
                                .ModelManager.GuessJokerGamePlayModel
                                .UpdateCardBelongPlayerType(r);
                            var e = 0 === ModelManager_1.ModelManager.GuessJokerGamePlayModel
                                .GetHandCardsByPlayer(0)
                                .length,
                                o = [];
                            o.push(new GuessJokerGroupAction_1.GuessJokerGroupAction([
                                    new GuessJokerMoveCardsAction_1
                                    .GuessJokerMoveCardsAction(r, 7),
                                    new GuessJokerCollectCardsAction_1
                                    .GuessJokerCollectCardsAction(0, 3)
                                ])), e ? o.push(new GuessJokerCallbackWithCompleteAction_1
                                    .GuessJokerCallbackWithCompleteAction(e => {
                                        s.ShowWinLoseReasonTip(0,
                                            "GuessJoker_PlayAllCardsTipText", !0,
                                        () => {
                                                e(), this.FinishTask()
                                            })
                                    })) : (o.push(new GuessJokerRemoveMiddleCardsAction_1
                                    .GuessJokerRemoveMiddleCardsAction), o.push(
                                    new GuessJokerCallbackAction_1.GuessJokerCallbackAction(
                                        () => {
                                            s.SetPositionPanelCardsDark(3, !1),
                                                ModelManager_1.ModelManager
                                                .GuessJokerGamePlayModel
                                                .UpdateNpcIdleState(), s
                                                .SetPlayerCardClickCallback(void 0), this
                                                .aGg()
                                        }))), ModelManager_1.ModelManager
                                .GuessJokerGamePlayModel.PushActions(o)
                        })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78,
                        "出牌请求进行中，忽略重复点击")
                });
                const n = ModelManager_1.ModelManager.GuessJokerGamePlayModel.RoundNumber;
                o = [];
                0 === n && (s.UpdateCurrentPlayer(0), o.push(new GuessJokerRoundStartTipAction_1
                    .GuessJokerRoundStartTipAction(0))), o.push(new GuessJokerCollectCardsAction_1
                    .GuessJokerCollectCardsAction(0, 4), new GuessJokerCallbackAction_1
                    .GuessJokerCallbackAction(() => {
                        s.SetPositionPanelCardsDark(4, !0, r)
                    }), new GuessJokerUpCardsAction_1.GuessJokerUpCardsAction(r, !0),
                    new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                        s.ShowPlayerButtons(e)
                    })), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushActions(o)
            }
        } else this.FinishTask()
    }
    aGg() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel.HasPlayerNewCardInHand() ? ModelManager_1
            .ModelManager.GuessJokerGamePlayModel.PushActions([new GuessJokerShuffleCardsAction_1
                .GuessJokerShuffleCardsAction(3), new GuessJokerCallbackAction_1.GuessJokerCallbackAction(
                () => {
                        ModelManager_1.ModelManager.GuessJokerGamePlayModel.ClearPlayerDrawnCard(), this
                            .FinishTask()
                    })
            ]) : (ModelManager_1.ModelManager.GuessJokerGamePlayModel.ClearPlayerDrawnCard(), this.FinishTask())
    }
    OnComplete() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel.SetNpcEnterInteractiveStage(!1)
    }
}
exports.GuessJokerPlayerPlayCardTask = GuessJokerPlayerPlayCardTask;
//# sourceMappingURL=GuessJokerPlayerPlayCardTask.js.map
