"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityRecommendController = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
class ActivityRecommendController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return Net_1.Net.Register(24619, ActivityRecommendController.d50), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(24619), !0
    }
    static OpenView()
    {
        UiManager_1.UiManager.OpenView("ActivityRecommendView")
    }
}(exports.ActivityRecommendController = ActivityRecommendController).d50 = e =>
{
    var t = e.YO0 ?? [];
    t = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[活动推荐] 收到推荐开放时间兜底数据", ["count", t.length]), ModelManager_1.ModelManager.ActivityRecommendModel?.SetRecommendFallback(t), e.YeS);
    ModelManager_1.ModelManager.ActivityRecommendModel?.SetRedDotStartTimeLatest(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityRecommendRedDot)
};
//# sourceMappingURL=ActivityRecommendController.js.map
