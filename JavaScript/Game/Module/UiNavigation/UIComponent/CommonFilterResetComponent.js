"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonFilterResetComponent = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    FindNavigationByListener_1 = require("../New/FindAction/FindNavigationByListener"),
    LongTimeToTriggerComponent_1 = require("./LongTimeToTriggerComponent"),
    listenerGroupNameArray = ["Group1", "Group2"];
class CommonFilterResetComponent extends LongTimeToTriggerComponent_1.LongTimeToTriggerComponent {
    ClickButton(e) {
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.ClickButton(e), this.ResetToFindListener()
    }
    ResetToFindListener() {
        var e, o = ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .GetCurrentNavigationFocusListener();
        o && o.IsScrollOrLayoutActor() && listenerGroupNameArray.includes(o.GroupName) && o.PanelConfig && ((e =
                new FindNavigationByListener_1.FindNavigationByListener)
            .PanelConfig = o.PanelConfig, e.AddParam([o]), o.PanelConfig.SetFindNavigationAction(e),
            ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .MarkViewHandleRefreshNavigationDirty())
    }
}
exports.CommonFilterResetComponent = CommonFilterResetComponent;
//# sourceMappingURL=CommonFilterResetComponent.js.map
