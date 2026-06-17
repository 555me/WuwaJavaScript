"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryCancelComponent = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryCancelComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase {
    OnPress(o) {
        this.Logic && ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .IsNavigationMousePositionDragging() && (this.Logic.CancelOperationByGamepad(), ControllerHolder_1
                .ControllerHolder.UiNavigationNewController.NotifyNavigationMousePositionDragState(!1),
                ControllerHolder_1.ControllerHolder.UiNavigationNewController.SimulationPointerTrigger(!1))
    }
    OnRefreshSelfHotKeyState(o) {
        o.HasGamepadControlMouse() && o.IsNavigationMousePositionDragging() ? this.SetVisibleMode(2, !0) : this
            .SetVisibleMode(2, !1)
    }
}
exports.HonamiStoryCancelComponent = HonamiStoryCancelComponent;
//# sourceMappingURL=HonamiStoryCancelComponent.js.map
