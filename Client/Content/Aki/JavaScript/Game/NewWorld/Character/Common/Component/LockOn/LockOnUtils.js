"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LockOnUtils = void 0;
const ActorUtils_1 = require("../../../../../Utils/ActorUtils"),
    SCENE_ITEM_ACTOR_KEY = "Center";
class LockOnUtils {
    static CheckFriendCamp(r) {
        return 0 === r || 2 === r || 4 === r
    }
    static IsValidLockOnTarget(r, e = void 0, t = void 0) {
        if (!r?.Valid || !r?.IsInit) return !1;
        if (!r?.Entity?.Active) return !1;
        var i = r.Entity.GetComponent(0);
        if (i?.GetRemoveState()) return !1;
        if (!i?.GetVisible()) return !1;
        var o = r.Entity.GetComponent(215);
        if (o) {
            var s = t ? t.GameplayTags.Num() : 0;
            if (0 < s)
                for (let r = 0; r < s; ++r) {
                    var a = t.GameplayTags.Get(r);
                    if (o.HasTag(a.TagId)) return !1
                } else if (o.HasAnyTag([1008164187, -1243968098])) return !1;
            var n = e ? e.GameplayTags.Num() : 0;
            if (0 < n) {
                let t = !1;
                for (let r = 0; r < n; ++r) {
                    var c = e.GameplayTags.Get(r);
                    if (o.HasTag(c.TagId)) {
                        t = !0;
                        break
                    }
                }
                return t
            }
        }
        return !0
    }
    static GetLockOnTargetLocation(r) {
        let t = void 0;
        var e, i;
        return r?.IsValid() && (e = ActorUtils_1.ActorUtils.GetEntityByActor(r, !1), t = e ? (i = e.Entity?.GetComponent(212), (t = i && (i = i.GetInteractionMainActor()) && (i = i.GetActorByKey(SCENE_ITEM_ACTOR_KEY)) ? i.D_K2_GetActorLocation() : t) || e.Entity.GetComponent(1).ActorLocation) : r.D_K2_GetActorLocation()), t
    }
}
exports.LockOnUtils = LockOnUtils;
//# sourceMappingURL=LockOnUtils.js.map