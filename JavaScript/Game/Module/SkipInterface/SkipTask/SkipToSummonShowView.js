"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkipToSummonShowView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
SkipTask_1 = require("./SkipTask");
class SkipToSummonShowView extends SkipTask_1.SkipTask
{
    OnRun(e)
    {
        UiManager_1.UiManager.IsViewShow("ItemTipsView") && UiManager_1.UiManager.CloseView("ItemTipsView"), UiManager_1.UiManager.OpenView("SpecialItemSummonShowView", e);
        this.Finish()
    }
}
exports.SkipToSummonShowView = SkipToSummonShowView;
//# sourceMappingURL=SkipToSummonShowView.js.map
