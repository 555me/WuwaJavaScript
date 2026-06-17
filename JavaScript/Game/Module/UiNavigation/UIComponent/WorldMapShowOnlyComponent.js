"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapShowOnlyComponent = void 0;
const ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class WorldMapShowOnlyComponent extends HotKeyComponent_1.HotKeyComponent {
    OnRefreshSelfHotKeyState(e) {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityMowingRiskController
            .CheckInInstanceDungeon() || InstanceDungeonEntranceController_1.InstanceDungeonEntranceController
            .CheckInstanceShieldView("WorldMapView") ? this.SetVisibleMode(2, !1) : this.SetVisibleMode(2, !0)
    }
    OnIsOccupancyFightInput() {
        return !1
    }
}
exports.WorldMapShowOnlyComponent = WorldMapShowOnlyComponent;
//# sourceMappingURL=WorldMapShowOnlyComponent.js.map
