"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VerticalScrollBarComponent = exports.HorizontalScrollBarComponent = exports.ScrollBarComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    HotKeyComponent_1 = require("./HotKeyComponent"),
    THRESHOLD = .1,
    SCROLL_COEFFICIENT = 4.5;
class ScrollBarComponentBase extends HotKeyComponent_1.HotKeyComponent {
    constructor() {
        super(...arguments), this.BBo = 0
    }
    OnInputAxis(o, e) {
        Math.abs(e) <= THRESHOLD ? 0 !== this.BBo && (this.BBo = 0, this.HandleScrollBarChange(0)) : (this.BBo =
            e, this.HandleScrollBarChange(e))
    }
    OnRefreshSelfHotKeyState(o) {
        var e = this.GetBindButtonTag();
        StringUtils_1.StringUtils.IsEmpty(e) ? Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigationHotKey",
            10, "ScrollBar需要配置tag") : (o = o.GetScrollbarData()
            .GetCurrentListener()) && o.IsListenerActive() && o.TagArray?.Contains(e) ? this.SetVisibleMode(
            2, !0) : this.SetVisibleMode(2, !1)
    }
}
class ScrollBarComponent extends ScrollBarComponentBase {
    HandleScrollBarChange(o) {
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.ScrollBarChangeSchedule(o)
    }
}
exports.ScrollBarComponent = ScrollBarComponent;
class HorizontalScrollBarComponent extends ScrollBarComponentBase {
    HandleScrollBarChange(o) {
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.HorizontalScrollBarChangeSchedule(-o *
            SCROLL_COEFFICIENT)
    }
}
exports.HorizontalScrollBarComponent = HorizontalScrollBarComponent;
class VerticalScrollBarComponent extends ScrollBarComponentBase {
    HandleScrollBarChange(o) {
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.VerticalScrollBarChangeSchedule(o *
            SCROLL_COEFFICIENT)
    }
}
exports.VerticalScrollBarComponent = VerticalScrollBarComponent;
//# sourceMappingURL=ScrollBarComponent.js.map
