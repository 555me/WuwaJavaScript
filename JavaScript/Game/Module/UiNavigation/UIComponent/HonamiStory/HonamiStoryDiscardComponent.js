"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryDiscardComponent = void 0;
const HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryDiscardComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase {
    OnPress(t) {
        this.Logic && this.Logic.Discard()
    }
    OnRefreshSelfHotKeyState(t) {
        !this.Logic || !this.Logic.IsInGame() || !t.HasGamepadControlMouse() || t
            .IsNavigationMousePositionDragging() || !(t = this.Logic.GetCurItem()) || 2 === t
        .GetBackpackType() ? this.SetVisibleMode(2, !1) : this.SetVisibleMode(2, !0)
    }
}
exports.HonamiStoryDiscardComponent = HonamiStoryDiscardComponent;
//# sourceMappingURL=HonamiStoryDiscardComponent.js.map
