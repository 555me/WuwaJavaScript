"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialItemLogicEntityQuestMultiLine = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SpecialItemLogicBase_1 = require("./SpecialItemLogicBase");
class SpecialItemLogicEntityQuestMultiLine extends SpecialItemLogicBase_1.SpecialItemLogicBase {
    CheckUseCondition() {
        return !0
    }
    OnUse() {
        UiManager_1.UiManager.IsViewOpen("QuestMultiLineView") || ControllerHolder_1.ControllerHolder
            .QuestMultiLineController.OpenQuestMultiLineView()
    }
}
exports.SpecialItemLogicEntityQuestMultiLine = SpecialItemLogicEntityQuestMultiLine;
//# sourceMappingURL=SpecialItemLogicEntityQuestMultiLine.js.map
