"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CloseBtnComponent = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    HotKeyViewDefine_1 = require("../HotKeyViewDefine"),
    UiNavigationViewManager_1 = require("../New/UiNavigationViewManager"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class CloseBtnComponent extends HotKeyComponent_1.HotKeyComponent {
    constructor() {
        super(...arguments), this.Vrm = !1
    }
    OnPress(e) {
        this.Vrm = this.Tjd(), this.Vrm || ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .HotKeyCloseView()
    }
    OnRelease(e) {
        this.Vrm && ControllerHolder_1.ControllerHolder.UiNavigationNewController.HotKeyCloseView()
    }
    OnRefreshSelfHotKeyState(e) {
        var t = this.GetBindButtonTag();
        StringUtils_1.StringUtils.IsEmpty(t) || (e = e.GetActiveListenerByTag(t), this.SetVisibleMode(2, e
            ?.IsListenerActive() ?? !1))
    }
    Tjd() {
        return UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle()
            .GetActiveListenerByTag(HotKeyViewDefine_1.HOME_TAG)
            ?.IsListenerActive() ?? !1
    }
}
exports.CloseBtnComponent = CloseBtnComponent;
//# sourceMappingURL=CloseBtnComponent.js.map
