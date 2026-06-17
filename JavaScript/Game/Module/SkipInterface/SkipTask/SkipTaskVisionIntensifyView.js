"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkipTaskVisionIntensifyView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
VisionIntensifyView_1 = require("../../Phantom/Vision/View/VisionIntensifyView");
SkipTask_1 = require("./SkipTask");
class SkipTaskVisionIntensifyView extends SkipTask_1.SkipTask
{

    OnRun(i)
    {

        var e = new VisionIntensifyView_1.VisionIntensifyViewPassData;
        e.UniqueId = i, UiManager_1.UiManager.OpenView("VisionIntensifyView", e);
        this.Finish()
    }
}
exports.SkipTaskVisionIntensifyView = SkipTaskVisionIntensifyView;
//# sourceMappingURL=SkipTaskVisionIntensifyView.js.map
