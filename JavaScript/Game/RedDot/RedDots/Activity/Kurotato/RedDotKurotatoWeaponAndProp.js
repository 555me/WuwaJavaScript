"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotKurotatoWeaponAndProp = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    ActivityControllerHolder_1 = require("../../../../Module/Activity/ActivityControllerHolder"),
    RedDotBase_1 = require("../../../RedDotBase");
class RedDotKurotatoWeaponAndProp extends RedDotBase_1.RedDotBase {
    OnGetEvents() {
        return [EventDefine_1.EEventName.OnRefreshKurotatoWeaponAndPropRedDot]
    }
    OnCheck(e = 0) {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
    .GetActivityData();
        return !!t && (t.IsKurotatoItemHasRedDot() || t.IsKurotatoWeaponHasRedDot())
    }
}
exports.RedDotKurotatoWeaponAndProp = RedDotKurotatoWeaponAndProp;
//# sourceMappingURL=RedDotKurotatoWeaponAndProp.js.map
