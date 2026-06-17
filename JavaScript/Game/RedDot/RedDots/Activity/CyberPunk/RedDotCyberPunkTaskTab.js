"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotCyberPunkTaskTab = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotCyberPunkTaskTab extends RedDotBase_1.RedDotBase {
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
    OnCheck(e) {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
        ?.GetCurrentActivityData();
        return !!t && t.HasCyberPunkTaskRedDot(e)
    }
}
exports.RedDotCyberPunkTaskTab = RedDotCyberPunkTaskTab;
//# sourceMappingURL=RedDotCyberPunkTaskTab.js.map
