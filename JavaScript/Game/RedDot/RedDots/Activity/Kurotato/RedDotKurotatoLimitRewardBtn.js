"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotKurotatoLimitRewardBtn = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotKurotatoLimitRewardBtn extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnRefreshKurotatoLimitRewardData]
    }
    OnCheck(e = 0) {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
    .GetActivityData();
        return !!t && (t.IsLimitTimeRewardViewHasRedDot() || t.IsScoreRewardHasRedDot())
    }
}
exports.RedDotKurotatoLimitRewardBtn = RedDotKurotatoLimitRewardBtn;
//# sourceMappingURL=RedDotKurotatoLimitRewardBtn.js.map
