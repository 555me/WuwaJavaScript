"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivitySoarController = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivitySoarData_1 = require("./ActivitySoarData"),
    ActivitySoarSubView_1 = require("./View/ActivitySoarSubView");
class ActivitySoarController extends ActivityControllerBase_1.ActivityControllerBase {
    OnOpenView(e) {}
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnGetActivityResource(e) {
        return "UiItem_ActivitySoar"
    }
    OnCreateSubPageComponent(e) {
        return new ActivitySoarSubView_1.ActivitySoarSubView
    }
    OnCreateActivityData(e) {
        return new ActivitySoarData_1.ActivitySoarData
    }
    OnActivityFirstUnlock(e) {
        e = e.GetQuestId();
        ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e) || ModelManager_1.ModelManager
            .QuestNewModel.IsTrackingQuest(e) || ControllerHolder_1.ControllerHolder.QuestNewController
            .RequestTrackQuest(e, !0, 2)
    }
}
exports.ActivitySoarController = ActivitySoarController;
//# sourceMappingURL=ActivitySoarController.js.map
