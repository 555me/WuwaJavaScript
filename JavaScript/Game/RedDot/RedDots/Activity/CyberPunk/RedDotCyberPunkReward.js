"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotCyberPunkReward = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotCyberPunkReward extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnCyberPunkTaskRefresh, EventDefine_1.EEventName
            .RefreshCommonActivityRedDot
        ]
    }
    OnCheck() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController
        ?.GetCurrentActivityData();
        return !!e && e.GetCyberPunkTaskSliderData()
            .Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish
    }
}
exports.RedDotCyberPunkReward = RedDotCyberPunkReward;
//# sourceMappingURL=RedDotCyberPunkReward.js.map
