"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoPopupView = void 0;
const UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class WuWaGoPopupView extends UiViewBase_1.UiViewBase
{
    OnAfterPlayStartSequence()
    {
        this.LastHide = !0;
        this.CloseMe()
    }
}
exports.WuWaGoPopupView = WuWaGoPopupView;
//# sourceMappingURL=WuWaGoPopupView.js.map
