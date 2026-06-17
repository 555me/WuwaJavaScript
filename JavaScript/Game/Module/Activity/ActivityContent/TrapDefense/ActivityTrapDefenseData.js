"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityTrapDefenseData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData");
class ActivityTrapDefenseData extends ActivityData_1.ActivityBaseData {
    GetExDataRedPointShowState() {
        return !!ModelManager_1.ModelManager.RedDotModel.GetRedDot("TrapDefense")
            ?.IsRedDotActive() || ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData
            .IsShowRougeModeTipsToActivity()
    }
    PhraseEx(e) {
        var e = e._Hc;
        e && (ModelManager_1.ModelManager.TrapDefenseModel?.InitData(this.Id), ModelManager_1.ModelManager
            .TrapDefenseModel?.UpdateActivityData(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "TowerDefenseEvent", 69, "Data PhraseEx", ["", e], ["Id", this.Id], ["Type", this.Type]),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateTrapDefenseRougeModeOpen),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RedDotUpdateTrapDefenseLevelModeLevelReachOpenTime), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.RedDotUpdateTrapDefenseRougeModeLevelReachOpenTime), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateTrapDefenseBdBuffNewUnlock),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateTrapDefenseTalentTree),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateTrapDefenseLimitReward),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateTrapDefenseFixedReward),
            ControllerHolder_1.ControllerHolder.TrapDefenseController.IsActivityInited = !0, e =
            ControllerHolder_1.ControllerHolder.TrapDefenseController.ResultNotifyCache) && (
            ControllerHolder_1.ControllerHolder.TrapDefenseController.OpenDefenseChallengeResultView(e, !0),
            ControllerHolder_1.ControllerHolder.TrapDefenseController.ResultNotifyCache = void 0)
    }
    GetExDataFinishShowState() {
        return ModelManager_1.ModelManager.TrapDefenseModel.RewardData.IsFixedRewardAllClaimed()
    }
}
exports.ActivityTrapDefenseData = ActivityTrapDefenseData;
//# sourceMappingURL=ActivityTrapDefenseData.js.map
