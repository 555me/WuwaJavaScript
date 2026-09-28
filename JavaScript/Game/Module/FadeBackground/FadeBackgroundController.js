"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FadeBackgroundController = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
UiManager_1 = require("../../Ui/UiManager");
class FadeBackgroundController extends ControllerBase_1.ControllerBase
{
    static OpenFadeBackground(e)
    {
        e.Type !== IAction_1.EFadeBackgroundType.UiPrefab ? Log_1.Log.CheckError() && Log_1.Log.Error("BlackScreen", 46, "[黑幕]不支持的FadeBackground类型", ["type", e.Type]) : e.PrefabType.Type !== IAction_1.EFadeBackgroundUiPrefabType.BlackScreenWhiteText ? Log_1.Log.CheckError() && Log_1.Log.Error("BlackScreen", 46, "[黑幕]不支持的FadeBackground预制体类型", ["type", e.PrefabType.Type]) : (UiManager_1.UiManager.IsViewOpen("BlackScreenTextView") && UiManager_1.UiManager.CloseView("BlackScreenTextView"), UiManager_1.UiManager.OpenView("BlackScreenTextView", e.PrefabType))
    }
    static CloseFadeBackground()
    {
        UiManager_1.UiManager.CloseView("BlackScreenTextView")
    }
    static OnClear()
    {
        return this.CloseFadeBackground(), !0
    }
}
exports.FadeBackgroundController = FadeBackgroundController;
//# sourceMappingURL=FadeBackgroundController.js.map
