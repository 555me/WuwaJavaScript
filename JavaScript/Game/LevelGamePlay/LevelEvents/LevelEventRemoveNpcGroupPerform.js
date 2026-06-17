"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventRemoveNpcGroupPerform = void 0;
const HoldingHandsController_1 = require("../../Module/HoldHands/HoldingHandsController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventRemoveNpcGroupPerform extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, o) {
        HoldingHandsController_1.HoldingHandsController.RequestReleaseHands(e.Key, "关卡行为"), this.FinishExecute(!
            0)
    }
}
exports.LevelEventRemoveNpcGroupPerform = LevelEventRemoveNpcGroupPerform;
//# sourceMappingURL=LevelEventRemoveNpcGroupPerform.js.map
