"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotKurotatoWeapon = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotKurotatoWeapon extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnRefreshKurotatoWeaponAndPropRedDot]
    }
    GetParentName() {
        return "RedDotKurotatoWeaponAndProp"
    }
    OnCheck(e = 0) {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
    .GetActivityData();
        return !!t && t.IsKurotatoWeaponHasRedDot()
    }
}
exports.RedDotKurotatoWeapon = RedDotKurotatoWeapon;
//# sourceMappingURL=RedDotKurotatoWeapon.js.map
