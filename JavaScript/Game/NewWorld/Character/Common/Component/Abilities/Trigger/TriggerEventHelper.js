"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TriggerEventHelper = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
class TriggerEventHelper {
    static AddWithTarget(e, n, s) {
        EventSystem_1.EventSystem.AddWithTarget(e, n, s);
        var t = (e, ...t) => {
                e === n && s(...t)
            },
            i = (this.uoC.has(e) || this.uoC.set(e, new Map), this.uoC.get(e));
        i.has(n) || i.set(n, new Map), i.get(n)
            .set(s, t), EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName
                .FollowShooterForwardEvent, t)
    }
    static RemoveWithTarget(e, t, n) {
        EventSystem_1.EventSystem.RemoveWithTarget(e, t, n);
        var s = this.uoC.get(e),
            i = s?.get(t)
            ?.get(n);
        i && (EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.FollowShooterForwardEvent, i),
            s.get(t)
            .delete(n), 0 === s.get(t)
            .size && s.delete(t), 0 === s.size) && this.uoC.delete(e)
    }
    static HasWithTarget(e, t, n) {
        return EventSystem_1.EventSystem.HasWithTarget(e, t, n)
    }
}(exports.TriggerEventHelper = TriggerEventHelper)
.uoC = new WeakMap;
//# sourceMappingURL=TriggerEventHelper.js.map
