"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRecommendController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager");
class ActivityRecommendController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return Net_1.Net.Register(28233, ActivityRecommendController.RV0), !0
        }
        static OnClear() {
            return Net_1.Net.UnRegister(28233), !0
        }
        static OpenView() {
            UiManager_1.UiManager.OpenView("ActivityRecommendView")
        }
    }(exports.ActivityRecommendController = ActivityRecommendController)
    .RV0 = e => {
        e = e.RG0 ?? [];
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[活动推荐] 收到推荐开放时间兜底数据", ["count", e.length]),
            ModelManager_1.ModelManager.ActivityRecommendModel?.SetRecommendFallback(e)
    };
//# sourceMappingURL=ActivityRecommendController.js.map
