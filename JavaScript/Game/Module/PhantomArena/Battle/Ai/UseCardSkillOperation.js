"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UseCardSkillOperation = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    NpcAiOperation_1 = require("./NpcAiOperation");
class UseCardSkillOperation extends NpcAiOperation_1.NpcAiOperation {
    constructor(e) {
        super(), this.Info = e
    }
    async ExecuteAiOperation(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "上阵变化卡牌", ["CardId", this.Info.uC1]);
        var a = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData,
            r = a.HandCardNum - 1,
            i = (a.RefreshHandCardNum(r, !1), a.CreatePhantomCardData(this.Info.uC1, this.Info.Wg1)),
            i = (3 === ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(this.Info
                    .Wg1)
                .Type && a.FieldData.SetCardData(i), await Promise.all([e.OpponentArea.FunctionalArea
                    .TryUseCardSkill(i), e.OpponentArea.HandArea.RefreshHandCardNum(r)
                ]), a.RefreshCardLibraryNum(this.Info.aE1), a.HandCardNum !== this.Info.Hg1 && (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "使用服务器数量", ["最终手牌数量", this.Info.Hg1], [
                        "当前手牌数量", r
                    ]), a.RefreshHandCardNum(this.Info.Hg1, !1), await e.OpponentArea.HandArea
                    .RefreshHandCardNum(this.Info.Hg1)), a.FightId);
        ModelManager_1.ModelManager.PhantomArenaBattleModel.BuffEffectData.PushBuffEffectDataByNpc(i, this.Info,
            29772, !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行上阵变化卡牌附带效果", [
            "CardId", this.Info.uC1
        ]), await e.BuffEffectManager.ShowSkillEffect()
    }
}
exports.UseCardSkillOperation = UseCardSkillOperation;
//# sourceMappingURL=UseCardSkillOperation.js.map
