"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LockOnUtils = void 0;
const UE = require("ue"),
    QueryTypeDefine_1 = require("../../../../../../Core/Define/QueryTypeDefine"),
    TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ActorUtils_1 = require("../../../../../Utils/ActorUtils"),
    ColorUtils_1 = require("../../../../../Utils/ColorUtils"),
    SCENE_ITEM_ACTOR_KEY = "Center",
    PROFILE_KEY = "LockOnUtils_TraceDetectBlock",
    lockOnIgnoreBlockTag = -471465943;
class LockOnUtils {
    static CheckFriendCamp(e) {
        return 0 === e || 2 === e || 4 === e
    }
    static GetLockOnLineTrace(e, r = !1) {
        return this.uoe || (this.uoe = UE.NewObject(UE.TraceLineElement.StaticClass()), this.uoe.bIsSingle = !0,
            this.uoe.bIgnoreSelf = !0, this.uoe.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround)
            ), this.uoe.WorldContextObject = e, r ? (this.uoe.DrawTime = 5, this.uoe.SetDrawDebugTrace(2),
            TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.uoe, ColorUtils_1.ColorUtils
            .LinearGreen), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.uoe, ColorUtils_1
                .ColorUtils.LinearRed)) : this.uoe.SetDrawDebugTrace(0), this.uoe
    }
    static TraceDetectBlock(e, r, t, i, o = !1, n) {
        return !n?.HasTag(lockOnIgnoreBlockTag) && (n = this.GetLockOnLineTrace(e, o), TraceElementCommon_1
            .TraceElementCommon.SetStartLocation(n, r), TraceElementCommon_1.TraceElementCommon.SetEndLocation(
                n, t), !!(TraceElementCommon_1.TraceElementCommon.LineTrace(n, PROFILE_KEY) && n.HitResult
                .bBlockingHit)) && (e = n.HitResult.Actors.Get(0), o = ModelManager_1.ModelManager.CreatureModel
            .GetEntityActorByChildActor(e), i !== e) && i !== o
    }
    static IsValidLockOnTarget(e, t = void 0, r = void 0, i = !1) {
        if (!e?.Valid || !e?.IsInit) return !1;
        if (!e?.Entity?.Active) return !1;
        var o = e.Entity.GetComponent(0);
        if (o?.GetRemoveState()) return !1;
        if (!o?.GetVisible()) return !1;
        var n = e.Entity.GetComponent(221);
        if (!n && i) return !1;
        if (n) {
            var l = r ? r.GameplayTags.Num() : 0;
            if (0 < l)
                for (let e = 0; e < l; ++e) {
                    var s = r.GameplayTags.Get(e);
                    if (n.HasTag(s.TagId)) return !1
                } else if (n.HasAnyTag([1008164187, -1243968098])) return !1;
            var a = t ? t.GameplayTags.Num() : 0;
            if (0 < a) {
                let r = !1;
                for (let e = 0; e < a; ++e) {
                    var c = t.GameplayTags.Get(e);
                    if (n.HasTag(c.TagId)) {
                        r = !0;
                        break
                    }
                }
                return r
            }
        }
        return !0
    }
    static GetLockOnTargetLocation(e) {
        let r = void 0;
        var t, i;
        return e?.IsValid() && (t = ActorUtils_1.ActorUtils.GetEntityByActor(e, !1), r = t ? (i = t.Entity
            ?.GetComponent(218), (r = i && (i = i.GetInteractionMainActor()) && (i = i.GetActorByKey(
                SCENE_ITEM_ACTOR_KEY)) ? i.D_K2_GetActorLocation() : r) || t.Entity.GetComponent(1)
            .ActorLocation) : e.D_K2_GetActorLocation()), r
    }
}(exports.LockOnUtils = LockOnUtils)
.uoe = void 0;
//# sourceMappingURL=LockOnUtils.js.map
