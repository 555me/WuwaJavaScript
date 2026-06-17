"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonConsumeNavigationInsideNext = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class CommonConsumeNavigationInsideNext extends HotKeyComponent_1.HotKeyComponent {
    OnRelease(e) {
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.HandleCommonConsumeNavigationInside()
    }
    OnRefreshSelfHotKeyState(e) {
        e = e.GetFocusListener();
        e && this.IsLinkListener(e.GetOwner()) && ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .GetCanFocusInsideListener(e) ? this.SetVisibleMode(2, !0) : this.SetVisibleMode(2, !1)
    }
}
exports.CommonConsumeNavigationInsideNext = CommonConsumeNavigationInsideNext;
//# sourceMappingURL=CommonConsumeNavigationInsideNext.js.map
