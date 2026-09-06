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
        this.hcS = new SceneInteractBlockChecker_1.SphereTraceBlockChecker(PROFILE_KEY)
    }
    SelectBest(r, c)
    {
        if (this.JZy(c))
        {
            var n;
            a = c.CurrentRoleLocation;
            S = SceneInteractDebugDraw_1.SceneInteractDebugDraw.Enabled;
            i = SceneInteractDebugDraw_1.SceneInteractDebugDraw.RangeDrawEnabled;
            let e = -MathUtils_1.MathUtils.MaxFloat;
            t = void 0;
            for (const s of r) s instanceof ExploreInteractPoint_1.ExploreInteractPoint && (s.ClearResolvedSplineLanding(), i && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawEntityTriggerRange(s.GetEntityHandle()), c.IsInteractingPoint(s) || s.CheckEntityCondition() && (n = s.GetLockWeight(a), S && s.UseTwoPhaseBlockCheck() && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawInRangePoint(a, s, n, void 0), n > e) && (e = n; t = s));
            if (t && e !== -MathUtils_1.MathUtils.MaxFloat)
                if (SceneInteractScreenCheckUtils_1.SceneInteractScreenCheckUtils.IsLocationInScreen(t.GetLocation()))
                {
                    if (!this.UEf(t, c)) return t.TryResolveSplineLanding(c), S && t.UseTwoPhaseBlockCheck() && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSelectedPoint(a, t, e, void 0), t;
                    S && t.UseTwoPhaseBlockCheck() && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSelectedPoint(a, t, e, "被遮挡")
                }
            else S && t.UseTwoPhaseBlockCheck() && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSelectedPoint(a, t, e, "不在屏幕内")
        }
    }
    Dispose()
    {
        this.hcS.Dispose()
    }
    JZy(e)
    {
        var e = e.CurrentRoleEntityHandle?.Entity;
        return !(!e || !(e = e.GetComponent(225)) || e.HasTag(283451623) || !e.HasTag(-1898186757))
    }
    UEf(r, e)
    {
        var t;
        c = r.GetRaycastDestLocation();
        return !!c && (t = r.UseTwoPhaseBlockCheck(); this.hcS.IsBlocked(c, e, t, (e, t) => r.FilterTraceResult(e, t), t && SceneInteractDebugDraw_1.SceneInteractDebugDraw.Enabled))
    }
}
exports.ExploreInteractSearchStrategy = ExploreInteractSearchStrategy;
//# sourceMappingURL=ExploreInteractSearchStrategy.js.map
