"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeController = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    AdvanceNoticeData_1 = require("./AdvanceNoticeData"),
    AdvanceNoticeSubView_1 = require("./AdvanceNoticeSubView"),
    AdvanceNoticeViewModel_1 = require("./AdvanceNoticeViewModel");
class AdvanceNoticeController extends ActivityControllerBase_1.ActivityControllerBase {
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_ActivityPreviewGuide"
    }
    OnCreateSubPageComponent(e) {
        return new AdvanceNoticeSubView_1.AdvanceNoticeSubView
    }
    OnCreateActivityData(e) {
        return new AdvanceNoticeData_1.AdvanceNoticeData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OpenAdvanceNoticeView(e, i) {
        var t = new AdvanceNoticeViewModel_1.AdvanceNoticeViewModel,
            i = (t.DefaultSelectedTabId = i, ConfigManager_1.ConfigManager.AdvanceNoticeConfig
                .GetAdvertisingPageInfoById(e));
        t.TabList = i.TabIdArray, t.ActivityId = i.ActivityId, UiManager_1.UiManager.OpenView(
            "AdvanceNoticeRootView", t)
    }
}
exports.AdvanceNoticeController = AdvanceNoticeController;
//# sourceMappingURL=AdvanceNoticeController.js.map
