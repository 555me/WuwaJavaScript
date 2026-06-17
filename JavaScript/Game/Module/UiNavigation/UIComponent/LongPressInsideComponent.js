"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LongPressInsideComponent = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    UiNavigationNewController_1 = require("../New/UiNavigationNewController"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class LongPressInsideComponent extends HotKeyComponent_1.HotKeyComponent {
    constructor() {
        super(...arguments), this.PressListener = void 0
    }
    OnRelease(e) {
        UiNavigationNewController_1.UiNavigationNewController.SimulationPointUpInside(e.BindButtonTag, e.Id,
            this.PressListener)
    }
    OnPress(e) {
        this.PressListener = UiNavigationNewController_1.UiNavigationNewController.SimulationPointDownInside(e
            .BindButtonTag, e.Id)
    }
    OnRefreshSelfHotKeyState(e) {
        var t = this.GetBindButtonTag();
        StringUtils_1.StringUtils.IsEmpty(t) || ((e = e.GetFocusListener()) && this.IsLinkListener(e
        .GetOwner()) ? (e = e.GetChildListenerByTag(t), this.SetVisibleMode(2, e?.IsListenerActive() ?? !
            1)) : this.SetVisibleMode(2, !1))
    }
}
exports.LongPressInsideComponent = LongPressInsideComponent;
//# sourceMappingURL=LongPressInsideComponent.js.map
