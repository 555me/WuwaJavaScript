"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerAiSkillTriggerTask = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerDefine_1 = require("../../GuessJokerDefine"),
    GuessJokerUtils_1 = require("../../GuessJokerUtils"),
    GuessJokerCallbackAction_1 = require("../Action/GuessJokerCallbackAction"),
    GuessJokerPlotAction_1 = require("../Action/GuessJokerPlotAction"),
    GuessJokerRoundStartTipAction_1 = require("../Action/GuessJokerRoundStartTipAction"),
    GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerAiSkillTriggerTask extends GuessJokerTaskBase_1.GuessJokerTaskBase {
    constructor(e) {
        super(), this.wmo = 0, this.aLf = 0, this.X7g = !1, this.W$f = 0, this.wmo = e.wXm, this.aLf = e.AXm
    }
    OnExecute() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, `Ai技能触发：${this.wmo} 剩余次数：` + this.aLf);
        var e = [];
        const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel?.GetGamePlayView();
        s && (s.UpdateCurrentPlayer(1), this.wmo !== GuessJokerDefine_1.GUESS_JOKER_JIABEI_SKILL_ID && this
            .wmo !== GuessJokerDefine_1.GUESS_JOKER_LUHESI_SKILL_ID || e.push(
                new GuessJokerRoundStartTipAction_1.GuessJokerRoundStartTipAction(1)), ModelManager_1
            .ModelManager.GuessJokerGamePlayModel.ShouldPlaySkillEffect(this.wmo) && (e.push(
                new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
                    this.X7g = !0, this.FinishTime = GuessJokerUtils_1.GuessJokerUtils
                        .GetJokerParamConfig("GuessJokerAiSkillConsiderTime"), s.SetSkillProgress(1,
                            0), s.ShowAiSkillProgress(!0), s.SetPositionPanelCardsDark(3, !0)
                })), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushPlotActions([
                new GuessJokerPlotAction_1.GuessJokerPlotAction(1, 8)
            ])), 0 < e.length) ? (ModelManager_1.ModelManager.GuessJokerGamePlayModel.ShouldPlaySkillEffect(
            this.wmo) || e.push(new GuessJokerCallbackAction_1.GuessJokerCallbackAction(() => {
            this.FinishTask()
        })), ModelManager_1.ModelManager.GuessJokerGamePlayModel.PushActions(e)) : this.FinishTask()
    }
    OnTick(e) {
        var s = ModelManager_1.ModelManager.GuessJokerGamePlayModel?.GetGamePlayView();
        !s || this.FinishTime <= 0 || !this.X7g || (this.W$f += e, e = this.W$f / this.FinishTime, s
            .SetSkillProgress(1, e))
    }
    OnComplete() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel?.GetGamePlayView();
        e && (e.ShowAiSkillProgress(!1), e.SetPositionPanelCardsDark(3, !1))
    }
}
exports.GuessJokerAiSkillTriggerTask = GuessJokerAiSkillTriggerTask;
//# sourceMappingURL=GuessJokerAiSkillTriggerTask.js.map
