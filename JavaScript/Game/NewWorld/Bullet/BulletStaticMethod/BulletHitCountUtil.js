"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletHitCountUtil = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    BulletConstant_1 = require("../BulletConstant");
class BulletHitCountUtil {
    static HitCountCondition(t, i) {
        if (t.CountByParent && t.ParentBulletInfo) return BulletHitCountUtil.HitCountCondition(t.ParentBulletInfo,
            i);
        BulletConstant_1.BulletConstant.OpenHitActorLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 20,
            "HitCountCondition", ["EntityHitSet", t.EntityHitSet.size], ["EntityHitSet", Array.from(t
                .EntityHitSet.values())]);
        let e = i;
        if (!e) return !1;
        e = e.GetComponent(63)
            ?.GetAttributeHolderExceptVisionSummon() ?? e;
        i = t.BulletDataMain;
        if (0 <= i.Base.VictimCount && t.EntityHitSet.size >= i.Base.VictimCount && !t.EntityHitSet.has(e.Id))
            return !1;
        if (0 <= i.Base.HitCountMax && t.HitNumberAll >= i.Base.HitCountMax) return !1;
        var n = t.EntityHitCount.get(e.Id);
        if (n) {
            if (0 < i.Base.HitCountPerVictim && n >= i.Base.HitCountPerVictim) return !1;
            t.EntityHitCount.set(e.Id, n + 1)
        } else t.EntityHitCount.set(e.Id, 1);
        return t.EntityHitSet.add(e.Id), t.HitNumberAll++, !0
    }
    static AddHitCount(t, i) {
        var e;
        t.CountByParent && t.ParentBulletInfo ? BulletHitCountUtil.AddHitCount(t.ParentBulletInfo, i) : (e = t
            .EntityHitCount.get(i.Id) ?? 0, t.EntityHitCount.set(i.Id, e + 1), t.EntityHitSet.add(i.Id), t
            .HitNumberAll++)
    }
    static CheckHitCountPerVictim(t, i) {
        var e, n;
        return t.CountByParent && t.ParentBulletInfo ? BulletHitCountUtil.CheckHitCountPerVictim(t.ParentBulletInfo,
            i) : (n = t.EntityHitSet.size, BulletConstant_1.BulletConstant.OpenHitActorLog && Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Bullet", 20, "CheckHitCountPerVictim", ["EntityHitSet.Size", n], [
                "EntityHitSet", Array.from(t.EntityHitSet.values())
            ]), !(0 <= (e = t.BulletDataMain)
                .Base.VictimCount && n >= e.Base.VictimCount && !t.EntityHitSet.has(i.Id) || (n = t
                    .EntityHitCount.get(i.Id) ?? 0, 0 <= e.Base.HitCountPerVictim && n >= e.Base
                    .HitCountPerVictim) || 0 < e.Base.HitCountMax && t.HitNumberAll >= e.Base.HitCountMax))
    }
    static CheckHitCountTotal(t) {
        var i;
        return t.CountByParent && t.ParentBulletInfo ? BulletHitCountUtil.CheckHitCountTotal(t.ParentBulletInfo) : (
                i = t.BulletDataMain)
            .Logic.DestroyOnCountZero && 0 < i.Base.HitCountMax && t.HitNumberAll >= i.Base.HitCountMax
    }
    static GetHitCountByVictim(t, i) {
        return t.CountByParent && t.ParentBulletInfo ? BulletHitCountUtil.GetHitCountByVictim(t.ParentBulletInfo,
            i) : t.EntityHitCount.get(i) ?? 0
    }
}
exports.BulletHitCountUtil = BulletHitCountUtil;
//# sourceMappingURL=BulletHitCountUtil.js.map
