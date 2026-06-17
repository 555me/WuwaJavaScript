"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.GamepadClickComponent = exports.GamepadWheelComponent = exports.GamepadCheckDragComponent = exports
    .GamepadCheckComponent = exports.GamepadMoveRightComponent = exports.GamepadMoveForwardComponent = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    LguiEventSystemManager_1 = require("../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiNavigationViewManager_1 = require("../New/UiNavigationViewManager"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class GamepadInteractComponentBase extends HotKeyComponent_1.HotKeyComponent {
    OnRefreshSelfHotKeyState(e) {
        e.HasGamepadControlMouse() ? (e = e.MainPanel?.GamepadMouseItem?.IsUIActiveInHierarchy() ?? !1, this
            .SetVisibleMode(2, e)) : this.SetVisibleMode(2, !1)
    }
}
class GamepadMoveForwardComponent extends GamepadInteractComponentBase {
    OnInputAxis(e, t) {
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.GamepadControlMouseMoveForward(t)
    }
}
exports.GamepadMoveForwardComponent = GamepadMoveForwardComponent;
class GamepadMoveRightComponent extends GamepadInteractComponentBase {
    OnInputAxis(e, t) {
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.GamepadControlMouseMoveRight(t)
    }
}
exports.GamepadMoveRightComponent = GamepadMoveRightComponent;
class GamepadCheckComponent extends GamepadInteractComponentBase {
    constructor() {
        super(...arguments), this.Spf = !1
    }
    OnPress(e) {
        !ControllerHolder_1.ControllerHolder.UiNavigationNewController.IsNavigationMousePositionDragging() && this
            .Spf && (this.Spf = !1), this.Spf ? this.Spf = !1 : (this.Spf = ControllerHolder_1.ControllerHolder
                .UiNavigationNewController.IsGamepadHitListenerUseDrag(), this.Spf && ControllerHolder_1
                .ControllerHolder.UiNavigationNewController.NotifyNavigationMousePositionDragState(!0),
                ControllerHolder_1.ControllerHolder.UiNavigationNewController.SimulationPointerTrigger(!0))
    }
    OnRelease(e) {
        this.Spf || (ControllerHolder_1.ControllerHolder.UiNavigationNewController.SimulationPointerTrigger(!1),
            ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .NotifyNavigationMousePositionDragState(!1))
    }
    OnRefreshByControllerChange() {
        this.Spf && (this.Spf = !1, ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .SimulationPointerTrigger(!1), ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .NotifyNavigationMousePositionDragState(!1))
    }
}
exports.GamepadCheckComponent = GamepadCheckComponent;
class GamepadCheckDragComponent extends GamepadInteractComponentBase {
    constructor() {
        super(...arguments), this.Spf = !1
    }
    OnPress(e) {
        if (this.Spf) this.Spf = !1;
        else {
            this.Spf = ControllerHolder_1.ControllerHolder.UiNavigationNewController.IsGamepadHitListenerUseDrag();
            var t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
            let e = t.GetGuideUiListener();
            e = e || t.GetHitComponentListener(), ControllerHolder_1.ControllerHolder.UiNavigationNewController
                .GamepadInteractSimulationPointer(e?.GetSelectableComponent(), !0), !ControllerHolder_1
                .ControllerHolder.UiNavigationNewController.IsNavigationMousePositionDragging() && this.Spf && (this
                    .Spf = !1)
        }
    }
    OnRelease(e) {
        var t;
        this.Spf || ((t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle())
            .GetGuideUiListener() || t.GetHitComponentListener(), ControllerHolder_1.ControllerHolder
            .UiNavigationNewController.SimulationPointerTrigger(!1))
    }
    OnRefreshByControllerChange() {
        this.Spf && (this.Spf = !1, ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .SimulationPointerTrigger(!1), ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .NotifyNavigationMousePositionDragState(!1))
    }
}
exports.GamepadCheckDragComponent = GamepadCheckDragComponent;
const WHEEL_SPEED_SCALE = .4;
class GamepadWheelComponent extends GamepadInteractComponentBase {
    constructor() {
        super(...arguments), this.BQ_ = 0
    }
    OnInputAxis(e, t) {
        t = -t * WHEEL_SPEED_SCALE;
        this.BQ_ === t && 0 == t || (this.BQ_ = t, LguiEventSystemManager_1.LguiEventSystemManager
            .InputWheelAxisByGamepad(t))
    }
}
exports.GamepadWheelComponent = GamepadWheelComponent;
class GamepadClickComponent extends GamepadInteractComponentBase {
    OnPress(e) {
        var t = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        let o = t.GetGuideUiListener();
        (o = o || t.GetHitComponentListener()) && o.TagArray?.Contains(e.BindButtonTag) && ControllerHolder_1
            .ControllerHolder.UiNavigationNewController.InteractClickByListener(o)
    }
    OnRefreshSelfHotKeyState(t) {
        var o = this.GetBindButtonTag();
        if (!StringUtils_1.StringUtils.IsEmpty(o))
            if (t.HasGamepadControlMouse())
                if (t.IsNavigationMousePositionDragging()) this.SetVisibleMode(2, !1);
                else {
                    let e = t.GetGuideUiListener();
                    (e = e || t.GetHitComponentListener()) ? (t = e.TagArray?.Contains(o) ?? !1, this
                        .SetVisibleMode(2, t)) : this.SetVisibleMode(2, !1)
                }
        else this.SetVisibleMode(2, !1)
    }
}
exports.GamepadClickComponent = GamepadClickComponent;
//# sourceMappingURL=GamepadInteractComponent.js.map
