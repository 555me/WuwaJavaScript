"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerAiDrawCardTask = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerDefine_1 = require("../../GuessJokerDefine"),
    GuessJokerUtils_1 = require("../../GuessJokerUtils"),
    GuessJokerCallbackAction_1 = require("../Action/GuessJokerCallbackAction"),
    GuessJokerCallbackWithCompleteAction_1 = require("../Action/GuessJokerCallbackWithCompleteAction"),
    GuessJokerCollectCardsAction_1 = require("../Action/GuessJokerCollectCardsAction"),
    GuessJokerGroupAction_1 = require("../Action/GuessJokerGroupAction"),
    GuessJokerMoveCardsAction_1 = require("../Action/GuessJokerMoveCardsAction"),
    GuessJokerNpcPerformAction_1 = require("../Action/GuessJokerNpcPerformAction"),
    GuessJokerPlotAction_1 = require("../Action/GuessJokerPlotAction"),
    GuessJokerRoundStartTipAction_1 = require("../Action/GuessJokerRoundStartTipAction"),
    GuessJokerShuffleCardsAction_1 = require("../Action/GuessJokerShuffleCardsAction"),
    GuessJokerUpCardsAction_1 = require("../Action/GuessJokerUpCardsAction"),
    GuessJokerWaitAction_1 = require("../Action/GuessJokerWaitAction"),
    GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerAiDrawCardTask extends GuessJokerTaskBase_1.GuessJokerTaskBase {
    constructor(e) {
        super(), this.nY1 = 0, this.wmo = 0, this.nY1 = e.Cvf, this.wmo = e.xHf
    }
    OnExecute() {
        var e, s = ModelManager_1.ModelManager.GuessJokerGamePlayModel?.GetGamePlayView();
        s ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, `【task】Ai抽牌：${this.nY1}，技能ID：` + this
                    .wmo), 0 === this.wmo && s.UpdateCurrentPlayer(1), s = [], e = this.V$f(), s.push(...e), e =
                this.Uag(), s.push(...e), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushActions(s)) :
            this.FinishTask()
    }
    V$f() {
        return this.wmo === GuessJokerDefine_1.GUESS_JOKER_LUHESI_SKILL_ID ? this.$$f() : this.wmo ===
            GuessJokerDefine_1.GUESS_JOKER_PLAYER_SKILL_ID || this.wmo === GuessJokerDefine_1
            .GUESS_JOKER_JINXI_SKILL_ID ? this.yHg() : this.H$f()
    }
    H$f() {
        const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        var e = [],
            o = (e.push(new GuessJokerCollectCardsAction_1.GuessJokerCollectCardsAction(0, 6)), ModelManager_1
                .ModelManager.GuessJokerGamePlayModel.RoundNumber);
        return 1 <= o && 0 === this.wmo && e.push(new GuessJokerRoundStartTipAction_1
            .GuessJokerRoundStartTipAction(1)), e.push(new GuessJokerNpcPerformAction_1
            .GuessJokerNpcPerformAction(3, this.nY1), new GuessJokerCallbackWithCompleteAction_1
            .GuessJokerCallbackWithCompleteAction(e => {
                s.ShowAiSelectCardTip(!0, () => {
                    e()
                })
            }), new GuessJokerUpCardsAction_1.GuessJokerUpCardsAction([this.nY1], !0),
            new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(e => {
                s.SetCardsSelect(this.nY1, () => {
                    e()
                })
            })), e
    }
    yHg() {
        const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        var e = [],
            o = (e.push(new GuessJokerCollectCardsAction_1.GuessJokerCollectCardsAction(0, 6)), e.push(
                    new GuessJokerShuffleCardsAction_1.GuessJokerShuffleCardsAction(6)), ModelManager_1
                .ModelManager.GuessJokerGamePlayModel.RoundNumber);
        return 1 <= o && 0 === this.wmo && e.push(new GuessJokerRoundStartTipAction_1
            .GuessJokerRoundStartTipAction(1)), e.push(new GuessJokerNpcPerformAction_1
            .GuessJokerNpcPerformAction(3, this.nY1), new GuessJokerCallbackWithCompleteAction_1
            .GuessJokerCallbackWithCompleteAction(e => {
                s.ShowAiSelectCardTip(!0, () => {
                    e()
                })
            }), new GuessJokerUpCardsAction_1.GuessJokerUpCardsAction([this.nY1], !0),
            new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(e => {
                s.SetCardsSelect(this.nY1, () => {
                    e()
                })
            })), e
    }
    $$f() {
        const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetJokerCardId();
        if (1 === ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetCardDataById(s)
            ?.GetBelongPlayerType()) return this.H$f();
        const o = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        return [new GuessJokerCollectCardsAction_1.GuessJokerCollectCardsAction(0, 6),
            new GuessJokerNpcPerformAction_1.GuessJokerNpcPerformAction(3, this.nY1),
            new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(e => {
                o.ShowAiSelectCardTip(!0, () => {
                    e()
                })
            }), new GuessJokerGroupAction_1.GuessJokerGroupAction([
                new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(e => {
                    o.SetCardsSelect(s, () => {
                        e()
                    })
                }), new GuessJokerUpCardsAction_1.GuessJokerUpCardsAction([s], !0)
            ]), new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushPlotActions([
                    new GuessJokerPlotAction_1.GuessJokerPlotAction(1, 9, this.wmo)
                ])
            }), new GuessJokerWaitAction_1.GuessJokerWaitAction(500), new GuessJokerGroupAction_1
            .GuessJokerGroupAction([new GuessJokerCallbackWithCompleteAction_1
                .GuessJokerCallbackWithCompleteAction(e => {
                    o.SetCardsSelect(this.nY1, () => {
                        e()
                    })
                }), new GuessJokerUpCardsAction_1.GuessJokerUpCardsAction([s], !1),
                new GuessJokerUpCardsAction_1.GuessJokerUpCardsAction([this.nY1], !0)
            ])
        ]
    }
    Uag() {
        var e = [];
        const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        var o = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetCardDataById(this.nY1),
            r = o?.IsJoker() ?? !1,
            o = o?.IsBlank() ?? !1;
        return e.push(new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                ModelManager_1.ModelManager.GuessJokerGamePlayModel?.UpdateCardBelongPlayerType([this
                    .nY1
                ], 1), ModelManager_1.ModelManager.GuessJokerGamePlayModel?.SetAiDrawnCard(this.nY1)
            }), new GuessJokerGroupAction_1.GuessJokerGroupAction([new GuessJokerMoveCardsAction_1
                .GuessJokerMoveCardsAction([this.nY1], 7), new GuessJokerCollectCardsAction_1
                .GuessJokerCollectCardsAction(0, 3), new GuessJokerCallbackWithCompleteAction_1
                .GuessJokerCallbackWithCompleteAction(e => {
                    s.ShowAiSelectCardTip(!1, () => {
                        e()
                    })
                })
            ])), r ? e.push(new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(
            e => {
                s.ShowDrawSpecialTip(!0, !1, 1, e)
            })) : o && e.push(new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(
                e => {
                    s.ShowDrawSpecialTip(!0, !0, 1, e)
                })), e.push(new GuessJokerNpcPerformAction_1.GuessJokerNpcPerformAction(4, this.nY1,
                GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerNpcDrawCardTime"))), r ? e
            .push(new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(e => {
                s.ShowDrawSpecialTip(!1, !1, 1, e)
            })) : o && e.push(new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(
                e => {
                    s.ShowDrawSpecialTip(!1, !0, 1, e)
                })), e.push(new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                ModelManager_1.ModelManager.GuessJokerGamePlayModel.UpdateNpcIdleState(), this
                    .FinishTask()
            })), e
    }
}
exports.GuessJokerAiDrawCardTask = GuessJokerAiDrawCardTask;
//# sourceMappingURL=GuessJokerAiDrawCardTask.js.map
