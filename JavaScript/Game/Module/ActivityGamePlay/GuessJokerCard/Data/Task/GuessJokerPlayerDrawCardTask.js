"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerPlayerDrawCardTask = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerUtils_1 = require("../../GuessJokerUtils"),
    GuessJokerCallbackAction_1 = require("../Action/GuessJokerCallbackAction"),
    GuessJokerCallbackWithCompleteAction_1 = require("../Action/GuessJokerCallbackWithCompleteAction"),
    GuessJokerCollectCardsAction_1 = require("../Action/GuessJokerCollectCardsAction"),
    GuessJokerGroupAction_1 = require("../Action/GuessJokerGroupAction"),
    GuessJokerMoveCardsAction_1 = require("../Action/GuessJokerMoveCardsAction"),
    GuessJokerNpcPerformAction_1 = require("../Action/GuessJokerNpcPerformAction"),
    GuessJokerPlotAction_1 = require("../Action/GuessJokerPlotAction"),
    GuessJokerRoundStartTipAction_1 = require("../Action/GuessJokerRoundStartTipAction"),
    GuessJokerShowCardsAction_1 = require("../Action/GuessJokerShowCardsAction"),
    GuessJokerUpCardsAction_1 = require("../Action/GuessJokerUpCardsAction"),
    GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerPlayerDrawCardTask extends GuessJokerTaskBase_1.GuessJokerTaskBase {
    constructor() {
        super(), this.Y7g = !1, this.TaskType = 1
    }
    OnExecute() {
        const o = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        var e;
        o ? (ModelManager_1.ModelManager.GuessJokerGamePlayModel.SetNpcEnterInteractiveStage(!0), o
            .UpdateCurrentPlayer(0), o.SetPlayerCardClickCallback((e, o, s) => {
                this.IsFinished() ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78,
                    "任务已完成，忽略点击") : s ? this.J7g(e) : this.z7g(e, o)
            }), (e = [])
            .push(new GuessJokerCollectCardsAction_1.GuessJokerCollectCardsAction(1, 5)), 1 <=
            ModelManager_1.ModelManager.GuessJokerGamePlayModel.RoundNumber && e.push(
                new GuessJokerRoundStartTipAction_1.GuessJokerRoundStartTipAction(0)), e.push(
                new GuessJokerCallbackWithCompleteAction_1.GuessJokerCallbackWithCompleteAction(e => {
                    o.ShowPlayerDrawCardTip(!0, e)
                }), new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                    var e = o.GetPositionPanel(5);
                    e && e.SetCardsClickableExcept(!0)
                })), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushActions(e), 1 < ModelManager_1
            .ModelManager.GuessJokerGamePlayModel.GetHandCardsByPlayer(1)
            .length && ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushPlotActions([
                new GuessJokerPlotAction_1.GuessJokerPlotAction(1, 3)
            ])) : this.FinishTask()
    }
    z7g(e, o) {
        if (this.Y7g) Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78, "已经抽过牌，忽略选牌操作");
        else {
            var s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
            if (s) {
                const r = s.GetPositionPanel(5);
                r && (s.SetCardChoose(e, !0), (s = [])
                    .push(new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                        r.SetCardsClickableExcept(!1)
                    }), new GuessJokerGroupAction_1.GuessJokerGroupAction([
                        new GuessJokerNpcPerformAction_1.GuessJokerNpcPerformAction(1, e,
                            GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig(
                                "GuessJokerUpCardTime")), new GuessJokerUpCardsAction_1
                        .GuessJokerUpCardsAction([e], !0), new GuessJokerUpCardsAction_1
                        .GuessJokerUpCardsAction([o], !1)
                    ]), new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                        r.SetCardsClickableExcept(!0)
                    })), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushActions(s), 1 <
                    ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetHandCardsByPlayer(1)
                    .length) && ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushPlotActions([
                    new GuessJokerPlotAction_1.GuessJokerPlotAction(1, 4)
                ])
            }
        }
    }
    J7g(n) {
        if (this.Y7g) Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78, "已经抽过牌，忽略重复点击");
        else if (this.CanSendRequest()) {
            const a = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
            if (a) {
                const i = a.GetPositionPanel(5);
                i && (this.SetRequestFinished(!0), this.Y7g = !0, a.GetCardItemById(n)
                    ?.SetToggleState(!0), ControllerHolder_1.ControllerHolder.GuessJokerController
                    .RequestJokerGuessDrawCard(n, e => {
                        let o = n;
                        e !== n && (i.SwapCardPositionsSilently(n, e), o = e);
                        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetCardDataById(o),
                            s = e?.IsJoker() ?? !1,
                            e = e?.IsBlank() ?? !1;
                        ModelManager_1.ModelManager.GuessJokerGamePlayModel?.UpdateCardBelongPlayerType(
                            [o], 0);
                        const r = GuessJokerUtils_1.GuessJokerUtils.GetPlayerGetCardState(o);
                        ModelManager_1.ModelManager.GuessJokerGamePlayModel?.SetPlayerDrawnCard(o), i
                            .SetCardsClickableExcept(!1, o), a.ClearChooseCard(), a.GetCardItemById(o)
                            ?.SetClickEnable(!1);
                        var t = [];
                        t.push(new GuessJokerCallbackWithCompleteAction_1
                            .GuessJokerCallbackWithCompleteAction(e => {
                                a.SetCardsSelect(o, () => {
                                    e()
                                })
                            }), new GuessJokerCallbackWithCompleteAction_1
                            .GuessJokerCallbackWithCompleteAction(e => {
                                a.ShowPlayerDrawCardTip(!1, e)
                            })), t.push(new GuessJokerGroupAction_1.GuessJokerGroupAction([
                            new GuessJokerShowCardsAction_1.GuessJokerShowCardsAction([o], !
                                0), new GuessJokerNpcPerformAction_1
                            .GuessJokerNpcPerformAction(2, o, GuessJokerUtils_1
                                .GuessJokerUtils.GetJokerParamConfig(
                                    "GuessJokerNpcDrawCardTime")),
                            new GuessJokerMoveCardsAction_1.GuessJokerMoveCardsAction([o],
                                7), new GuessJokerCallbackAction_1.GuessJokerCallbackAction(
                                () => {
                                    ModelManager_1.ModelManager.GuessJokerGamePlayModel
                                        ?.PushPlotActions([new GuessJokerPlotAction_1
                                            .GuessJokerPlotAction(0, r)
                                        ])
                                }), new GuessJokerCollectCardsAction_1
                            .GuessJokerCollectCardsAction(1, 2)
                        ])), s ? t.push(new GuessJokerCallbackWithCompleteAction_1
                            .GuessJokerCallbackWithCompleteAction(e => {
                                a.ShowDrawSpecialTip(!0, !1, 0, e)
                            }), new GuessJokerCallbackWithCompleteAction_1
                            .GuessJokerCallbackWithCompleteAction(e => {
                                a.ShowDrawSpecialTip(!1, !1, 0, e)
                            }), new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                    .OnGuideTriggerEvent, "GuessJokerDrawJoker")
                            })) : e && t.push(new GuessJokerCallbackWithCompleteAction_1
                            .GuessJokerCallbackWithCompleteAction(e => {
                                a.ShowDrawSpecialTip(!0, !0, 0, e)
                            }), new GuessJokerCallbackWithCompleteAction_1
                            .GuessJokerCallbackWithCompleteAction(e => {
                                a.ShowDrawSpecialTip(!1, !0, 0, e)
                            }), new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                    .OnGuideTriggerEvent, "GuessJokerDrawChange")
                            })), t.push(new GuessJokerCallbackAction_1.GuessJokerCallbackAction(
                        () => {
                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                    .OnGuideTriggerEvent, "GuessJokerAfterDraw")
                            }), new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                            a.HidePlayerButtons(), ModelManager_1.ModelManager
                                .GuessJokerGamePlayModel.UpdateNpcIdleState(), this
                                .FinishTask()
                        })), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushActions(t)
                    }))
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78, "抽卡请求进行中，忽略重复点击")
    }
    OnComplete() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel.SetNpcEnterInteractiveStage(!1)
    }
}
exports.GuessJokerPlayerDrawCardTask = GuessJokerPlayerDrawCardTask;
//# sourceMappingURL=GuessJokerPlayerDrawCardTask.js.map
