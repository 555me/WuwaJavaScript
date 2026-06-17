"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryCancelShowOnlyComponent = void 0;
const HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryCancelShowOnlyComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase {
    OnRefreshSelfHotKeyState(o) {
        o.HasGamepadControlMouse() && o.IsNavigationMousePositionDragging() ? this.SetVisibleMode(2, !0) : this
            .SetVisibleMode(2, !1)
    }
}
exports.HonamiStoryCancelShowOnlyComponent = HonamiStoryCancelShowOnlyComponent;
//# sourceMappingURL=HonamiStoryCancelShowOnlyComponent.js.map
