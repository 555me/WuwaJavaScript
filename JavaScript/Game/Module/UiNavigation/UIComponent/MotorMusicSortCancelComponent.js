"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorMusicSortDragCancelComponent = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class MotorMusicSortDragCancelComponent extends HotKeyComponent_1.HotKeyComponent {
    OnPress(e) {
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.IsNavigationMousePositionDragging() && (
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorMusicSortDragCancel),
            ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .NotifyNavigationMousePositionDragState(!1), ControllerHolder_1.ControllerHolder
            .UiNavigationNewController.SimulationPointerTrigger(!1))
    }
    OnRefreshSelfHotKeyState(e) {
        e.HasGamepadControlMouse() && e.IsNavigationMousePositionDragging() ? this.SetVisibleMode(2, !0) : this
            .SetVisibleMode(2, !1)
    }
}
exports.MotorMusicSortDragCancelComponent = MotorMusicSortDragCancelComponent;
//# sourceMappingURL=MotorMusicSortCancelComponent.js.map
