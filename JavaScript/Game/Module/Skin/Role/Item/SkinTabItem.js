"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkinTabItem = void 0;
const RedDotController_1 = require("../../../../RedDot/RedDotController"),
    CommonTabItem_1 = require("../../../Common/TabComponent/TabItem/CommonTabItem"),
    UiTabCamera_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabCamera"),
    UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence");
class SkinTabItem extends CommonTabItem_1.CommonTabItem {
    RegisterViewModule(e) {
        e.AddUiTabViewBehavior(UiTabCamera_1.UiTabCamera)
            .SetTabData(e.GetViewName()), e.AddUiTabViewBehavior(UiTabSequence_1.UiTabSequence)
            .SetRootItem(e)
    }
    BindRedDot(e, o = 0) {
        0 !== o && RedDotController_1.RedDotController.UnBindRedDotAndClearData(e), super.BindRedDot(e, o)
    }
}
exports.SkinTabItem = SkinTabItem;
//# sourceMappingURL=SkinTabItem.js.map
