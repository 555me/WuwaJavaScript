"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkipToPhoneMsgSetting = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
SkipTask_1 = require("./SkipTask");
class SkipToPhoneMsgSetting extends SkipTask_1.SkipTask
{
    OnRun(e)
    {
        this.Finish(), ModelManager_1.ModelManager.FunctionModel.IsOpen(10130) ? this.fMv(e) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MessageSystemUnlockTip")
    }
    async fMv(e)
    {
        if (UiManager_1.UiManager.IsViewShow("ItemTipsView") && await UiManager_1.UiManager.CloseViewAsync("ItemTipsView"), !UiManager_1.UiManager.IsViewShow("PhoneMsgSettingView")) return UiManager_1.UiManager.IsViewShow("PayShopRootView") ? UiManager_1.UiManager.IsViewHide("PhoneMsgSettingView") ? void await UiManager_1.UiManager.CloseViewAsync("PayShopRootView") : void UiManager_1.UiManager.CloseAndOpenView("PayShopRootView", "PhoneMsgSettingView", e) : void UiManager_1.UiManager.OpenView("PhoneMsgSettingView", e)
    }
}
exports.SkipToPhoneMsgSetting = SkipToPhoneMsgSetting;
//# sourceMappingURL=SkipToPhoneMsgSetting.js.map
