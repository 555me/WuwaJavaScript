"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExploreInteractSearchStrategy = void 0;
const MathUtils_1 = require("../../../Core/Utils/MathUtils");
SceneInteractDebugDraw_1 = require("../SceneInteract/SceneInteractDebugDraw");
SceneInteractBlockChecker_1 = require("../SceneInteract/SearchStrategy/SceneInteractBlockChecker");
SceneInteractScreenCheckUtils_1 = require("../SceneInteract/SearchStrategy/SceneInteractScreenCheckUtils");
SceneInteractSearchStrategyDefine_1 = require("../SceneInteract/SearchStrategy/SceneInteractSearchStrategyDefine");
ExploreInteractPoint_1 = require("./ExploreInteractPoint");
PROFILE_KEY = "ExploreInteractSearchStrategy_SelectBest";
class ExploreInteractSearchStrategy extends SceneInteractSearchStrategyDefine_1.SceneInteractSearchStrategy
{
    constructor()
    {
        super(...arguments);
        this.Priority = 50;
        this.KwS = new SceneInteractBlockChecker_1.SphereTraceBlockChecker(PROFILE_KEY)
    }
    SelectBest(r, c)
    {
        if (this.UcS(c))
        {
            var a = c.CurrentRoleLocation;
            n = SceneInteractDebugDraw_1.SceneInteractDebugDraw.Enabled;
            S = SceneInteractDebugDraw_1.SceneInteractDebugDraw.RangeDrawEnabled;
            let e = -MathUtils_1.MathUtils.MaxFloat;
            t = void 0;
            var i;
            s = {
                PlayerLocation: a
            };
            for (const o of r) o instanceof ExploreInteractPoint_1.ExploreInteractPoint && (o.ClearResolvedSplineLanding(), S && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawEntityTriggerRange(o.GetEntityHandle()), c.IsInteractingPoint(o) || o.CheckPointCondition(s) && (i = o.GetLockWeight(a), n && o.UseTwoPhaseBlockCheck() && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawInRangePoint(a, o, i, void 0), i > e) && (e = i; t = o));
            if (t && e !== -MathUtils_1.MathUtils.MaxFloat)
                if (SceneInteractScreenCheckUtils_1.SceneInteractScreenCheckUtils.IsLocationInScreen(t.GetLocation()))
                {
                    if (!this.UEf(t, c)) return t.TryResolveSplineLanding(c), n && t.UseTwoPhaseBlockCheck() && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSelectedPoint(a, t, e, void 0), t;
                    n && t.UseTwoPhaseBlockCheck() && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSelectedPoint(a, t, e, "被遮挡")
                }
            else n && t.UseTwoPhaseBlockCheck() && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSelectedPoint(a, t, e, "不在屏幕内")
        }
    }
    Dispose()
    {
        this.KwS.Dispose()
    }
    UcS(e)
    {
        var e = e.CurrentRoleEntityHandle?.Entity;
        return !(!e || !(e = e.GetComponent(229)) || e.HasTag(283451623) || !e.HasTag(-1898186757))
    }
    UEf(r, e)
    {
        var t;
        c = r.GetRaycastDestLocation();
        return !!c && (t = r.UseTwoPhaseBlockCheck(); this.KwS.IsBlocked(c, e, t, (e, t) => r.FilterTraceResult(e, t), t && SceneInteractDebugDraw_1.SceneInteractDebugDraw.Enabled))
    }
}
exports.ExploreInteractSearchStrategy = ExploreInteractSearchStrategy;
//# sourceMappingURL=ExploreInteractSearchStrategy.js.map
