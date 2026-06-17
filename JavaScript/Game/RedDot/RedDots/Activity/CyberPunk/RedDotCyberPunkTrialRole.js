"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotCyberPunkTrialRole = void 0;
const EdgeRunnerTrialByCyberPunkActivityId_1 = require(
        "../../../../../Core/Define/ConfigQuery/EdgeRunnerTrialByCyberPunkActivityId"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotCyberPunkTrialRole extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnTrialRoleDataChanged, EventDefine_1.EEventName
            .RefreshCommonActivityRedDot
        ]
    }
    OnGetParentName() {
        return "CommonActivityPage"
    }
    IsMultiple() {
        return !0
    }
    IsAllEventParamAsUId() {
        return !1
    }
    OnCheck() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
        ?.GetCurrentActivityData();
        if (e) {
            e = EdgeRunnerTrialByCyberPunkActivityId_1.configEdgeRunnerTrialByCyberPunkActivityId.GetConfigList(
                e.Id);
            if (e && 0 !== e.length)
                for (const t of e) {
                    var r = ModelManager_1.ModelManager.ActivityModel.GetActivityById(t.ActivityId);
                    if (r && 1 === r.GetRewardStateByRoleId(t.Id)) return !0
                }
        }
        return !1
    }
}
exports.RedDotCyberPunkTrialRole = RedDotCyberPunkTrialRole;
//# sourceMappingURL=RedDotCyberPunkTrialRole.js.map
