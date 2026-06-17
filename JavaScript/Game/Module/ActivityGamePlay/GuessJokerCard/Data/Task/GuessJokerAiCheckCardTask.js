"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerAiCheckCardTask = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerDefine_1 = require("../../GuessJokerDefine"),
    GuessJokerCallbackAction_1 = require("../Action/GuessJokerCallbackAction"),
    GuessJokerCheckCardAction_1 = require("../Action/GuessJokerCheckCardAction"),
    GuessJokerCollectCardsAction_1 = require("../Action/GuessJokerCollectCardsAction"),
    GuessJokerNpcPerformAction_1 = require("../Action/GuessJokerNpcPerformAction"),
    GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerAiCheckCardTask extends GuessJokerTaskBase_1.GuessJokerTaskBase {
    constructor(e) {
        super(), this.nY1 = 0, this.nY1 = e.J7n
    }
    OnExecute() {
        var e, r, s;
        ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView() ? (e = this.Dag(), r = this.nY1, (
                s = [])
            .push(new GuessJokerCollectCardsAction_1.GuessJokerCollectCardsAction(0, 6)), s.push(
                new GuessJokerNpcPerformAction_1.GuessJokerNpcPerformAction(3, r)), s.push(
                new GuessJokerCheckCardAction_1.GuessJokerCheckCardAction(e)), s.push(
                new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                    this.FinishTask()
                })), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushActions(s)) : this.FinishTask()
    }
    Dag() {
        var r = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetHandCardsByPlayer(0);
        const s = this.nY1;
        var o = r.findIndex(e => e.Id === s);
        if (-1 === o) return Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, `检查卡牌：${s}不存在`),
    [];
        var e = r.length,
            t = Math.min(GuessJokerDefine_1.GUESS_JOKER_AI_CHECK_CARD_MAX_LENGTH, e),
            t = Math.floor(Math.random() * t) + GuessJokerDefine_1.GUESS_JOKER_AI_CHECK_CARD_MIN_LENGTH,
            a = o - (t - 1),
            t = o + (t - 1),
            i = 0 <= a,
            e = t < e;
        let n = 0,
            u = !1;
        if (i && e) u = Math.random() < .5, n = u ? a : t;
        else if (i) u = !0, n = a;
        else {
            if (!e) return [s];
            u = !1, n = t
        }
        var c = [];
        if (u)
            for (let e = n; e <= o; e++) c.push(r[e].Id);
        else
            for (let e = n; e >= o; e--) c.push(r[e].Id);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "Ai检查卡牌：" + c.join(",")), c
    }
}
exports.GuessJokerAiCheckCardTask = GuessJokerAiCheckCardTask;
//# sourceMappingURL=GuessJokerAiCheckCardTask.js.map
