"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryLockComponent = void 0;
const HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryLockComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase {
    OnPress(o) {
        this.Logic && this.Logic.SetLockStatus()
    }
    OnRefreshSelfHotKeyState(o) {
        !o.HasGamepadControlMouse() || o.IsNavigationMousePositionDragging() || !this.Logic || !(o = this.Logic
            .GetCurItem()) || 2 === o.GetBackpackType() ? this.SetVisibleMode(2, !1) : this.SetVisibleMode(
            2, !0)
    }
}
exports.HonamiStoryLockComponent = HonamiStoryLockComponent;
//# sourceMappingURL=HonamiStoryLockComponent.js.map
