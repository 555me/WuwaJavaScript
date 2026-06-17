"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ViewHotKeyHandleBackpackView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    HonamiStoryUtil_1 = require("../../../Module/HonamiStory/HonamiStoryUtil"),
    ViewHotKeyHandle_1 = require("../ViewHotKeyHandle");
class ViewHotKeyHandleBackpackView extends ViewHotKeyHandle_1.ViewHotKeyHandle {
    get ViewName() {
        return HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? "HonamiStoryBackpackView" : this
            .DefaultViewName
    }
    OnOpenViewImplement() {
        HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? ModelManager_1.ModelManager.FunctionModel
            .IsOpen(10102) && ControllerHolder_1.ControllerHolder.FunctionController.OpenFunctionRelateView(10102) :
            super.OnOpenViewImplement()
    }
}
exports.ViewHotKeyHandleBackpackView = ViewHotKeyHandleBackpackView;
//# sourceMappingURL=ViewHotKeyHandleBackpackView.js.map
