"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerShuffleCardsAction = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerShuffleCardsAction extends GuessJokerActionBase_1.GuessJokerActionBase {
    constructor(e) {
        super(), this.l$t = 7, this.l$t = e
    }
    OnStart() {
        const e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        var s;
        !e || !(s = e.GetPositionPanel(this.l$t)) || s.CardItemList.length <= 1 ? this.Done = !0 : (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "【action】开始洗牌动画：" + this.l$t), e
            .ClearAllCardsChecking(), s.ShuffleCardsWithAnimation(() => {
                e.UpdateCardItemsHierarchyIndex(), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "GuessJokerCard", 78, "【action】洗牌动画完成"), this.Done = !0
            }))
    }
}
exports.GuessJokerShuffleCardsAction = GuessJokerShuffleCardsAction;
//# sourceMappingURL=GuessJokerShuffleCardsAction.js.map
