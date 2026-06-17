"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryQuickEquipOnComponent = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryQuickEquipOnComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase {
    OnPress(o) {
        this.Logic && (ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .IsNavigationMousePositionDragging() && (ControllerHolder_1.ControllerHolder
                .UiNavigationNewController.NotifyNavigationMousePositionDragState(!1), ControllerHolder_1
                .ControllerHolder.UiNavigationNewController.SimulationPointerTrigger(!1)), this.Logic
            .QuickEquipOn())
    }
    OnRefreshSelfHotKeyState(o) {
        this.Logic && o.HasGamepadControlMouse() && !o.IsNavigationMousePositionDragging() && (o = this.Logic
                .GetCurItem()) && 2 !== o.GetData()
            ?.GetItemType() && (1 === (o = o.GetBackpackType()) || 0 === o) ? this.SetVisibleMode(2, !0) : this
            .SetVisibleMode(2, !1)
    }
}
exports.HonamiStoryQuickEquipOnComponent = HonamiStoryQuickEquipOnComponent;
//# sourceMappingURL=HonamiStoryQuickEquipOnComponent.js.map
