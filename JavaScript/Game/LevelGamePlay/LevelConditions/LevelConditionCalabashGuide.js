"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionOnVisionIntensifyViewShow = exports.LevelConditionCheckCalabashChildFunctionOpen = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckCalabashChildFunctionOpen extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, n) {
        const a = e.LimitParams?.get("ChildViewName");
        return !!a && !!ModelManager_1.ModelManager.CalabashModel.GetViewTabList()
            .some(e => e.ChildViewName === a) && !!(e = UiManager_1.UiManager.GetViewByName(
                "VisionIntensifyView")) && (e = e.GetCurrentUniqueId(), ModelManager_1.ModelManager
                .PhantomBattleModel.GetPhantomBattleData(e)
                ?.GetVisionIfCanRefine(0) ?? !1)
    }
}
exports.LevelConditionCheckCalabashChildFunctionOpen = LevelConditionCheckCalabashChildFunctionOpen;
class LevelConditionOnVisionIntensifyViewShow extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, n, ...a) {
        var [a] = a;
        return a
    }
}
exports.LevelConditionOnVisionIntensifyViewShow = LevelConditionOnVisionIntensifyViewShow;
//# sourceMappingURL=LevelConditionCalabashGuide.js.map
