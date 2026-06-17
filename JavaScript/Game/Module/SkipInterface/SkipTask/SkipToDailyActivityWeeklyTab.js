"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipToDailyActivityWeeklyTab = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SkipTask_1 = require("./SkipTask");
class SkipToDailyActivityWeeklyTab extends SkipTask_1.SkipTask {
    OnRun() {
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10155) && 0 !== ModelManager_1.ModelManager
            .WeeklyChallengeModel.WeeklyConfigId ? (this.Finish(), ControllerHolder_1.ControllerHolder
                .AdventureGuideController.OpenGuideView("DailyActivityTabView", 2)) : ControllerHolder_1
            .ControllerHolder.GenericPromptController.ShowPromptByCode("FunctionDisable")
    }
}
exports.SkipToDailyActivityWeeklyTab = SkipToDailyActivityWeeklyTab;
//# sourceMappingURL=SkipToDailyActivityWeeklyTab.js.map
