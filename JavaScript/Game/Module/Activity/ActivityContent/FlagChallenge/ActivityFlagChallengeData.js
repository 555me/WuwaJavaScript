"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFlagChallengeData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData");
class ActivityFlagChallengeData extends ActivityData_1.ActivityBaseData {
    PhraseEx(e) {
        var t, a = e.x2g;
        a && (t = e.s5n, ModelManager_1.ModelManager.FlagChallengeModel.ParseActivityData(t, a), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t), Log_1.Log
            .CheckInfo()) && Log_1.Log.Info("FlagChallenge", 97, "Activity Data PhraseEx", ["id", e.s5n], [
            "data", a
        ])
    }
    GetExDataRedPointShowState() {
        return ModelManager_1.ModelManager.FlagChallengeModel.CheckActivityTabRedoDotState(this.Id)
    }
    GetExDataFinishShowState() {
        var e;
        return !!this.IsUnLock() && (e = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(
                this.Id))
            .IsAllTaskReceived() && e.IsAllLevelPass()
    }
}
exports.ActivityFlagChallengeData = ActivityFlagChallengeData;
//# sourceMappingURL=ActivityFlagChallengeData.js.map
