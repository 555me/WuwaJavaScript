"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerSkillExecuteTask = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerController_1 = require("../../GuessJokerController"),
    GuessJokerDefine_1 = require("../../GuessJokerDefine"),
    GuessJokerUtils_1 = require("../../GuessJokerUtils"),
    GuessJokerPlotAction_1 = require("../Action/GuessJokerPlotAction"),
    GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerSkillExecuteTask extends GuessJokerTaskBase_1.GuessJokerTaskBase {
    constructor(e) {
        super(), this.Pe = void 0, this.SkillId = 0, this.PlayerType = 1, this.IsUseSkill = !1, this.Pe = e,
            this.SkillId = e.wXm, this.PlayerType = GuessJokerUtils_1.GuessJokerUtils.ServerPlayerTransToClient(
                e.PXm), this.IsUseSkill = GuessJokerUtils_1.GuessJokerUtils.ServerUseSkillTransToClient(e.j7n),
            this.FinishTime = GuessJokerDefine_1.GUESS_JOKER_CARD_SKILL_EXECUTE_TIME
    }
    OnExecute() {
        if (this.Pe) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78,
                `技能执行：玩家类型${this.PlayerType} 技能ID${this.SkillId} 是否使用` + this.IsUseSkill);
            let e = !1;
            if (this.Pe.BXm && this.Pe.BXm.Yru) {
                ModelManager_1.ModelManager.GuessJokerGamePlayModel?.UpdateCardBelongPlayerType(this.Pe.BXm.Yru,
                    0);
                for (const s of this.Pe.BXm.Yru)
                    if (1 === (ModelManager_1.ModelManager.GuessJokerGamePlayModel?.GetCardDataById(s))
                        ?.Type) {
                        e = !0;
                        break
                    }
            }
            this.Pe.xXm && this.Pe.xXm.Yru && ModelManager_1.ModelManager.GuessJokerGamePlayModel
                ?.UpdateCardBelongPlayerType(this.Pe.xXm.Yru, 1), this.IsUseSkill ? this.e9g(e) : this.t9g()
        }
    }
    e9g(e) {
        var s, t = ModelManager_1.ModelManager.GuessJokerGamePlayModel?.GetGamePlayView();
        t && (t.UpdateSkill(this.PlayerType), ModelManager_1.ModelManager.GuessJokerGamePlayModel
            .ShouldPlaySkillEffect(this.SkillId) ? ((s = [])
                .push(new GuessJokerPlotAction_1.GuessJokerPlotAction(this.PlayerType, 9, this.SkillId)), s
                .push(new GuessJokerPlotAction_1.GuessJokerPlotAction(GuessJokerUtils_1.GuessJokerUtils
                    .GetOtherPlayerType(this.PlayerType), 9, this.SkillId)), ModelManager_1.ModelManager
                .GuessJokerGamePlayModel.PushPlotActions(s), t.PlaySkillEffect(this.SkillId, () => {
                    e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent,
                        "GuessJokerJokerReturn"), this.FinishTask()
                })) : (e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent,
                "GuessJokerJokerReturn"), this.FinishTask()))
    }
    t9g() {
        var e;
        ModelManager_1.ModelManager.GuessJokerGamePlayModel.ShowPlayGiveUpSkillTip(this.SkillId) && (e =
            ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerSkill(this.SkillId)
            ?.SkillName) && (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? e,
            GuessJokerController_1.GuessJokerController.OpenGuessJokerFloatTipsView(
                "GuessJoker_NotUseSkill", [e])), this.FinishTask()
    }
}
exports.GuessJokerSkillExecuteTask = GuessJokerSkillExecuteTask;
//# sourceMappingURL=GuessJokerSkillExecuteTask.js.map
