"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SettingCardOperation = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    NpcAiOperation_1 = require("./NpcAiOperation");
class SettingCardOperation extends NpcAiOperation_1.NpcAiOperation {
    constructor(e) {
        super(), this.Info = e
    }
    async ExecuteAiOperation(e) {
        var r = this.Info.cC1.Gg1,
            t = (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行设置卡牌操作", ["放置索引", r.Qg1], [
                "CardId", r.$g1
            ]), ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData);
        t.RefreshHandCardNum(this.Info.ZM1, !1), t.SetBattleCardData(this.Info.cC1), await Promise.all([e
            .OpponentArea.FunctionalArea.TrySettingCard(r.$g1, r.Qg1), e.OpponentArea.HandArea
            .RefreshHandCardNum(this.Info.ZM1)
        ])
    }
}
exports.SettingCardOperation = SettingCardOperation;
//# sourceMappingURL=SettingCardOperation.js.map
