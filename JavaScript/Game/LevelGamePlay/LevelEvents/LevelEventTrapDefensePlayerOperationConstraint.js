"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventTrapDefensePlayerOperationConstraint = void 0;
const TrapDefenseBattleGuideManager_1 = require(
        "../../Module/GameMainView/TrapDefense/Guide/TrapDefenseBattleGuideManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventTrapDefensePlayerOperationConstraint extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, a) {
        e && (TrapDefenseBattleGuideManager_1.TrapDefenseBattleGuideManager.RegisterBehaviorTreeGuideData(e),
            this.FinishExecute(!0))
    }
}
exports.LevelEventTrapDefensePlayerOperationConstraint = LevelEventTrapDefensePlayerOperationConstraint;
//# sourceMappingURL=LevelEventTrapDefensePlayerOperationConstraint.js.map
