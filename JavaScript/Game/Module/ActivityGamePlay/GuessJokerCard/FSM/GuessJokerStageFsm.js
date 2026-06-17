"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerStageFsm = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    GuessJokerDefine_1 = require("../GuessJokerDefine"),
    GuessJokerFsmBase_1 = require("./GuessJokerFsmBase"),
    GuessJokerDealCardStage_1 = require("./Stages/GuessJokerDealCardStage"),
    GuessJokerFlipCoinStage_1 = require("./Stages/GuessJokerFlipCoinStage"),
    GuessJokerGameExitStage_1 = require("./Stages/GuessJokerGameExitStage"),
    GuessJokerGameStartStage_1 = require("./Stages/GuessJokerGameStartStage"),
    GuessJokerRoundPlayStage_1 = require("./Stages/GuessJokerRoundPlayStage"),
    GuessJokerSettleStage_1 = require("./Stages/GuessJokerSettleStage");
class GuessJokerStageFsm extends GuessJokerFsmBase_1.GuessJokerFsmBase {
    InitStateInstance() {
        this.CurrentStateType = 0, this.RegisterState(1, new GuessJokerGameStartStage_1
            .GuessJokerGameStartStage(this)), this.RegisterState(2, new GuessJokerDealCardStage_1
            .GuessJokerDealCardStage(this)), this.RegisterState(3, new GuessJokerFlipCoinStage_1
            .GuessJokerFlipCoinStage(this)), this.RegisterState(4, new GuessJokerRoundPlayStage_1
            .GuessJokerRoundPlayStage(this)), this.RegisterState(5, new GuessJokerSettleStage_1
            .GuessJokerSettleStage(this)), this.RegisterState(6, new GuessJokerGameExitStage_1
            .GuessJokerGameExitStage(this))
    }
    CheckCanChangeState(e, s) {
        var t = GuessJokerDefine_1.guessJokerCardStageTransitionMap[e];
        return !(!t || !t.includes(s)) || (Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78,
            "GuessJokerStageFsm 检查状态转换失败", ["curStateType", e], ["nextStateType", s]), !1)
    }
}
exports.GuessJokerStageFsm = GuessJokerStageFsm;
//# sourceMappingURL=GuessJokerStageFsm.js.map
