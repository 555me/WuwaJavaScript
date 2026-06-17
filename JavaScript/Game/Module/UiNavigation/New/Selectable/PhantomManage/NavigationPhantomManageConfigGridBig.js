"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NavigationPhantomManageConfigGridBig = void 0;
const NavigationButton_1 = require("../NavigationButton");
class NavigationPhantomManageConfigGridBig extends NavigationButton_1.NavigationButton {
    OnStart() {
        var t, i, a;
        "PhantomManageConfig" === this.PanelHandle?.GetType() && (t = this.PanelHandle, i = this.Listener
                ?.LayoutActor, a = this.Selectable.RootUIComp, t) && this.Listener && i && t
            .AddNavigationListener(i, this.Listener, a)
    }
    OnButtonClick() {
        var t = this.PanelHandle,
            i = this.Listener?.LayoutActor;
        t && this.Listener && i && t.FindNextFocusListener(this.Listener.LayoutActor, this.Listener)
    }
}
exports.NavigationPhantomManageConfigGridBig = NavigationPhantomManageConfigGridBig;
//# sourceMappingURL=NavigationPhantomManageConfigGridBig.js.map
