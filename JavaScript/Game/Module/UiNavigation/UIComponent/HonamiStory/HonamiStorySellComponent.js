"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStorySellComponent = void 0;
const HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStorySellComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase {
    OnPress(e) {
        this.Logic && this.Logic.SellSingleOne()
    }
    OnRefreshSelfHotKeyState(e) {
        e.HasGamepadControlMouse() && !e.IsNavigationMousePositionDragging() && this.Logic ? this
            .SetVisibleMode(2, !this.Logic.IsInGame()) : this.SetVisibleMode(2, !1)
    }
}
exports.HonamiStorySellComponent = HonamiStorySellComponent;
//# sourceMappingURL=HonamiStorySellComponent.js.map
