"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkipToQuestMultiLineView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiManager_1 = require("../../../Ui/UiManager");
SkipTask_1 = require("./SkipTask");
class SkipToQuestMultiLineView extends SkipTask_1.SkipTask
{
    OnRun()
    {
        this.Finish(), UiManager_1.UiManager.IsViewOpen("QuestMultiLineView") || ControllerHolder_1.ControllerHolder.QuestMultiLineController.OpenQuestMultiLineView()
    }
}
exports.SkipToQuestMultiLineView = SkipToQuestMultiLineView;
//# sourceMappingURL=SkipToQuestMultiLineView.js.map
