"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotCyberPunkTask = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotCyberPunkTask extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnCyberPunkTaskRefresh, EventDefine_1.EEventName
            .RefreshCommonActivityRedDot
        ]
    }
    OnGetParentName() {
        return "CommonActivityPage"
    }
    IsMultiple() {
        return !0
    }
    OnCheck(e = 0) {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
        ?.GetCurrentActivityData();
        return !!t && (0 < e ? t.GetTaskDataById(e)
            ?.IsFinished() ?? !1 : 0 < t.GetClaimableTaskIds()
            .length)
    }
}
exports.RedDotCyberPunkTask = RedDotCyberPunkTask;
//# sourceMappingURL=RedDotCyberPunkTask.js.map
