"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotKurotatoLimitRewardTabItem = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotKurotatoLimitRewardTabItem extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnRefreshKurotatoLimitRewardData]
    }
    IsMultiple() {
        return !0
    }
    OnCheck(e) {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
    .GetActivityData();
        return !!t && t.IsLimitedTimeTaskTabHasAnyClaimable(e)
    }
}
exports.RedDotKurotatoLimitRewardTabItem = RedDotKurotatoLimitRewardTabItem;
//# sourceMappingURL=RedDotKurotatoLimitRewardTabItem.js.map
