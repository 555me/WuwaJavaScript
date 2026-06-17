"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotAdventureDailyActivityTabDaily = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotAdventureDailyActivityTabDaily extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "AdventureDailyActivityTab"
    }
    OnGetEvents() {
        return [EventDefine_1.EEventName.DailyActivityRefresh, EventDefine_1.EEventName
            .DailyActivityStateNotify, EventDefine_1.EEventName.DailyActivityMainTabOpened, EventDefine_1
            .EEventName.OnServerStorageInfoInited
        ]
    }
    IsAllEventParamAsUId() {
        return !1
    }
    OnCheck(e) {
        var t;
        return !(!ModelManager_1.ModelManager.FunctionModel.IsOpen(10023) || !ModelManager_1.ModelManager
            .FunctionModel.IsOpen(10023005) || (t = ModelManager_1.ModelManager.DailyActivityModel
                .DayEndTime) <= 0) && ((ModelManager_1.ModelManager.DailyActivityModel.GetFirstOpenTabTime(
            1) ?? 0) !== t || ModelManager_1.ModelManager.DailyActivityModel.CheckIsRewardWaitTake())
    }
}
exports.RedDotAdventureDailyActivityTabDaily = RedDotAdventureDailyActivityTabDaily;
//# sourceMappingURL=RedDotAdventureDailyActivityTabDaily.js.map
