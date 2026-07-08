"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityMotorGiftData = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
MOTOR_GIFT_MOTOR_PREVIEW_ID = 1007;
class ActivityMotorGiftData extends ActivityData_1.ActivityBaseData
{
    PhraseEx(e)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    GetMotorPreviewId()
    {
        return MOTOR_GIFT_MOTOR_PREVIEW_ID
    }
    GetMotorPreviewConfig()
    {
        return ConfigManager_1.ConfigManager.MotorDiyConfig?.GetMotorGeneralPreviewConfig(MOTOR_GIFT_MOTOR_PREVIEW_ID)
    }
    OpenMotorPreviewView()
    {
        this.GetMotorPreviewConfig() && ControllerHolder_1.ControllerHolder.MotorcycleDiyController.OpenMotorGeneralPreviewView(MOTOR_GIFT_MOTOR_PREVIEW_ID)
    }
    IsRewardObtained()
    {
        var e = this.GetMotorPreviewConfig();
        return !(!e || e.Frame <= 0) && ModelManager_1.ModelManager.MotorcycleDiyModel.HasFrame(e.Frame)
    }
    GetExDataFinishShowState()
    {
        return this.IsRewardObtained()
    }
    GetExDataRedPointShowState()
    {
        return !1
    }
}
exports.ActivityMotorGiftData = ActivityMotorGiftData;
//# sourceMappingURL=ActivityMotorGiftData.js.map
