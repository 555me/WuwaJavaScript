"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ViewHotKeyHandleMapView = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager"),
    HonamiStoryUtil_1 = require("../../../Module/HonamiStory/HonamiStoryUtil"),
    ViewHotKeyHandle_1 = require("../ViewHotKeyHandle");
class ViewHotKeyHandleMapView extends ViewHotKeyHandle_1.ViewHotKeyHandle {
    SpecialConditionCheck() {
        return !ModelManager_1.ModelManager.BabelTowerModel.CheckInBattleBabelTower() && !ModelManager_1
            .ModelManager.DangoAbyssModel.CheckInAbyss() && !HonamiStoryUtil_1.HonamiStoryUtil
            .CheckInHonamiStoryMainDungeon()
    }
}
exports.ViewHotKeyHandleMapView = ViewHotKeyHandleMapView;
//# sourceMappingURL=ViewHotKeyHandleMapView.js.map
