"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipTaskWeeklyRogue = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    SkipTask_1 = require("./SkipTask");
class SkipTaskWeeklyRogue extends SkipTask_1.SkipTask {
    OnRun() {
        var e;
        UiManager_1.UiManager.IsViewShow("WeeklyRogueActivityView") ? ControllerHolder_1.ControllerHolder
            .GenericPromptController.ShowPromptByCode("IsInView") : (e = ModelManager_1.ModelManager
                .WeeklyRogueModel?.ActivityDataNew) && e.IsUnLock() && (0 < (e = e
            .GetUnFinishPreGuideQuestId()) ? UiManager_1.UiManager.OpenView("QuestView", e) : UiManager_1
                .UiManager.OpenView("WeeklyRogueActivityView", 0)), this.Finish()
    }
}
exports.SkipTaskWeeklyRogue = SkipTaskWeeklyRogue;
//# sourceMappingURL=SkipTaskWeeklyRogue.js.map
