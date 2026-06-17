"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryQuickEquipOffComponent = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryQuickEquipOffComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase {
    OnPress(o) {
        this.Logic && (ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .IsNavigationMousePositionDragging() && (ControllerHolder_1.ControllerHolder
                .UiNavigationNewController.NotifyNavigationMousePositionDragState(!1), ControllerHolder_1
                .ControllerHolder.UiNavigationNewController.SimulationPointerTrigger(!1)), this.Logic
            .QuickEquipOff())
    }
    OnRefreshSelfHotKeyState(o) {
        !this.Logic || !o.HasGamepadControlMouse() || o.IsNavigationMousePositionDragging() || !(o = this.Logic
            .GetCurItem()) || 3 !== o.GetBackpackType() ? this.SetVisibleMode(2, !1) : this.SetVisibleMode(
            2, !0)
    }
}
exports.HonamiStoryQuickEquipOffComponent = HonamiStoryQuickEquipOffComponent;
//# sourceMappingURL=HonamiStoryQuickEquipOffComponent.js.map
