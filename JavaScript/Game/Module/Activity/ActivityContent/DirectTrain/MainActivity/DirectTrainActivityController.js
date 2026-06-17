"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DirectTrainActivityController = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ActivityControllerBase_1 = require("../../../ActivityControllerBase"),
    DirectTrainActivityData_1 = require("./DirectTrainActivityData"),
    DirectTrainMainSubView_1 = require("./DirectTrainMainSubView");
class DirectTrainActivityController extends ActivityControllerBase_1.ActivityControllerBase {
    OnInit() {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
            "[DirectTrainMain] 初始化主活动控制器"), !0
    }
    OnClear() {
        return !0
    }
    OnOpenView(i) {}
    OnCreateActivityData(i) {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
                "[DirectTrainMain] 创建主活动数据->", ["id", i.s5n]), new DirectTrainActivityData_1
            .DirectTrainActivityData
    }
    OnCreateSubPageComponent(i) {
        return new DirectTrainMainSubView_1.DirectTrainMainSubView
    }
    OnGetActivityResource(i) {
        return "UiItem_PlotArriveGuide"
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
}
exports.DirectTrainActivityController = DirectTrainActivityController;
//# sourceMappingURL=DirectTrainActivityController.js.map
