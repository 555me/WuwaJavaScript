"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkipToFloroRanchWeekly = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
SkipTask_1 = require("./SkipTask");
class SkipToFloroRanchWeekly extends SkipTask_1.SkipTask
{

    OnRun()
    {

        UiManager_1.UiManager.OpenView("FloroRanchWeeklyMainView");
        this.Finish()
    }
}
exports.SkipToFloroRanchWeekly = SkipToFloroRanchWeekly;
//# sourceMappingURL=SkipToFloroRanchWeekly.js.map
