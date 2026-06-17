"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerDealCardStage = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GuessJokerStageBase_1 = require("../GuessJokerStageBase");
class GuessJokerDealCardStage extends GuessJokerStageBase_1.GuessJokerStageBase {
    OnEnter() {
        var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        e && e.DealCards(() => {
            ModelManager_1.ModelManager.GuessJokerGamePlayModel?.IsExit || ModelManager_1.ModelManager
                .GuessJokerGamePlayModel.ChangeState(3)
        })
    }
}
exports.GuessJokerDealCardStage = GuessJokerDealCardStage;
//# sourceMappingURL=GuessJokerDealCardStage.js.map
