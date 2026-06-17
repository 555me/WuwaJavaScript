"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotAdventureDailyActivityTabWeekly = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotAdventureDailyActivityTabWeekly extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "AdventureDailyActivityTab"
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.WeeklyChallengeRefresh, EventDefine_1.EEventName
            .WeeklyChallengeRewardStateChanged, EventDefine_1.EEventName.WeeklyChallengeScoreChanged,
            EventDefine_1.EEventName.DailyActivityMainTabOpened, EventDefine_1.EEventName
            .OnServerStorageInfoInited
        ]
    }
    IsAllEventParamAsUId() {
        return !1
    }
    OnCheck(e) {
        var n;
        return !(!ModelManager_1.ModelManager.FunctionModel.IsOpen(10023) || !ModelManager_1.ModelManager
                .FunctionModel.IsOpen(10155) || 0 === ModelManager_1.ModelManager.WeeklyChallengeModel
                .WeeklyConfigId || (n = ModelManager_1.ModelManager.WeeklyChallengeModel.WeeklyEndTime) <= 0) &&
            ((ModelManager_1.ModelManager.DailyActivityModel.GetFirstOpenTabTime(2) ?? 0) !== n ||
                ModelManager_1.ModelManager.WeeklyChallengeModel.CheckIsRewardWaitTake())
    }
}
exports.RedDotAdventureDailyActivityTabWeekly = RedDotAdventureDailyActivityTabWeekly;
//# sourceMappingURL=RedDotAdventureDailyActivityTabWeekly.js.map
