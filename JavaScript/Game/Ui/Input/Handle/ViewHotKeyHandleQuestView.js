"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ViewHotKeyHandleQuestView = void 0;
const HonamiStoryUtil_1 = require("../../../Module/HonamiStory/HonamiStoryUtil"),
    UiManager_1 = require("../../UiManager"),
    ViewHotKeyHandle_1 = require("../ViewHotKeyHandle");
class ViewHotKeyHandleQuestView extends ViewHotKeyHandle_1.ViewHotKeyHandle {
    get ViewName() {
        return HonamiStoryUtil_1.HonamiStoryUtil.CheckHonamiQuestOpen() ? "HonamiStoryQuestView" : this
            .DefaultViewName
    }
    OnOpenViewImplement() {
        HonamiStoryUtil_1.HonamiStoryUtil.CheckHonamiQuestOpen() ? UiManager_1.UiManager.OpenView(
            "HonamiStoryQuestView") : super.OnOpenViewImplement()
    }
}
exports.ViewHotKeyHandleQuestView = ViewHotKeyHandleQuestView;
//# sourceMappingURL=ViewHotKeyHandleQuestView.js.map
