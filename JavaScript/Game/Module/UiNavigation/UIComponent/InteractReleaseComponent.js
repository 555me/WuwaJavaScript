"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InteractReleaseWithoutInterruptComponent = exports.InteractReleaseComponent = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class InteractReleaseComponent extends HotKeyComponent_1.HotKeyComponent {
    constructor() {
        super(...arguments), this.GUp = void 0
    }
    OnPress(e) {
        this.GUp = ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .GetCurrentNavigationFocusListener(), ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .Interact(!0, e.Id)
    }
    OnRelease(e) {
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.InteractRelease(e.Id, this.GUp), this
            .GUp = void 0
    }
    OnRefreshSelfHotKeyState(e) {
        e = e.GetFocusListener();
        this.SetVisibleMode(2, void 0 !== e)
    }
    HandleLogicAfterRefresh(e) {
        e = e.GetFocusListener();
        this.GUp && this.GUp !== e && this.OnRelease(this.GetHotKeyConfig())
    }
    OnRefreshHotKeyText(e) {
        e = e.GetFocusListener()
            ?.GetTextChangeComponent();
        e ? this.SetHotKeyDescTextForce(e.Text.GetText()) : this.ResetHotKeyDescTextForce()
    }
    OnRefreshHotKeyTextId(e) {
        var e = e.GetFocusListener();
        e && (e = e.GetTipsTextIdByState(), this.SetHotKeyTextId(e), this.RefreshHotKeyNameText())
    }
}
class InteractReleaseWithoutInterruptComponent extends(exports.InteractReleaseComponent = InteractReleaseComponent) {
    HandleLogicAfterRefresh(e) {}
}
exports.InteractReleaseWithoutInterruptComponent = InteractReleaseWithoutInterruptComponent;
//# sourceMappingURL=InteractReleaseComponent.js.map
