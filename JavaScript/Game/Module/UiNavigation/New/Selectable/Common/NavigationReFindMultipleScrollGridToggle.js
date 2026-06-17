"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NavigationReFindMultipleScrollGridToggle = void 0;
const ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    FindMultiTemplateNavigationListener_1 = require("../../FindAction/FindMultiTemplateNavigationListener"),
    NavigationToggle_1 = require("../NavigationToggle");
class NavigationReFindMultipleScrollGridToggle extends NavigationToggle_1.NavigationToggle {
    OnCanFocusInScrollOrLayout() {
        return !1
    }
    OnToggleClick() {
        var i, e;
        this.Listener && this.Listener.HasMultiTemplateScrollView() && this.Listener.PanelConfig && (i = this
            .Listener.ScrollProxy.ScrollView.GetGridIndexByChildComponent(this.Listener
                .GetSelectableComponent()), (e = new FindMultiTemplateNavigationListener_1
                .FindMultiTemplateNavigationListener)
            .PanelConfig = this.Listener.PanelConfig, e.AddParam([this.Listener, i]), e.AddParam([this
                .Listener
            ]), this.Listener.PanelConfig.SetFindNavigationAction(e), ControllerHolder_1.ControllerHolder
            .UiNavigationNewController.MarkViewHandleRefreshNavigationDirty())
    }
}
exports.NavigationReFindMultipleScrollGridToggle = NavigationReFindMultipleScrollGridToggle;
//# sourceMappingURL=NavigationReFindMultipleScrollGridToggle.js.map
