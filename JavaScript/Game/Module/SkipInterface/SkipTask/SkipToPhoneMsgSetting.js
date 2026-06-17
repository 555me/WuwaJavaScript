"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipToPhoneMsgSetting = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    SkipTask_1 = require("./SkipTask");
class SkipToPhoneMsgSetting extends SkipTask_1.SkipTask {
    OnRun(e) {
        this.Finish(), ModelManager_1.ModelManager.FunctionModel.IsOpen(10130) ? UiManager_1.UiManager.OpenView(
                "PhoneMsgSettingView", e) : ControllerHolder_1.ControllerHolder.ScrollingTipsController
            .ShowTipsByTextId("MessageSystemUnlockTip")
    }
}
exports.SkipToPhoneMsgSetting = SkipToPhoneMsgSetting;
//# sourceMappingURL=SkipToPhoneMsgSetting.js.map
