"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlacedExploreInteractPointSearchStrategy = void 0;
const MathUtils_1 = require("../../../Core/Utils/MathUtils");
InteractBoxQueryManager_1 = require("../SceneInteract/InteractBoxQueryManager");
SceneInteractDebugDraw_1 = require("../SceneInteract/SceneInteractDebugDraw");
SceneInteractBlockChecker_1 = require("../SceneInteract/SearchStrategy/SceneInteractBlockChecker");
SceneInteractScreenCheckUtils_1 = require("../SceneInteract/SearchStrategy/SceneInteractScreenCheckUtils");
SceneInteractSearchStrategyDefine_1 = require("../SceneInteract/SearchStrategy/SceneInteractSearchStrategyDefine");
PlacedExploreInteractPoint_1 = require("./PlacedExploreInteractPoint");
PROFILE_KEY = "PlacedExploreInteractPointSearchStrategy_SelectBest";
class PlacedExploreInteractPointSearchStrategy extends SceneInteractSearchStrategyDefine_1.SceneInteractSearchStrategy
{
    constructor()
    {
        super(...arguments);
        this.Priority = 50;
        this.KwS = new SceneInteractBlockChecker_1.SphereTraceBlockChecker(PROFILE_KEY);
        this.OcS = new Set;
        this.FcS = new Map
    }
    SelectBest(r, c)
    {
        var a = SceneInteractDebugDraw_1.SceneInteractDebugDraw.Enabled;
        n = SceneInteractDebugDraw_1.SceneInteractDebugDraw.RangeDrawEnabled;
        if (this.OcS.clear(), InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.QueryAll(c.CurrentRoleLocation; this.OcS); 0 === this.OcS.size)
        {
            if (n)
                for (const e of r) e instanceof PlacedExploreInteractPoint_1.PlacedExploreInteractPoint && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawRangeGateBoxes(e.GetEnableRangeId(); e.GetDisableRangeId(); e.GetEntityId())
        }
        else
        {
            this.FcS.clear();
            var i;
            S = c.CurrentRoleLocation;
            let e = -MathUtils_1.MathUtils.MaxFloat;
            t = void 0;
            for (const o of r) o instanceof PlacedExploreInteractPoint_1.PlacedExploreInteractPoint && (o.ClearResolvedSplineLanding(), n && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawRangeGateBoxes(o.GetEnableRangeId(); o.GetDisableRangeId(); o.GetEntityId()), c.IsInteractingPoint(o) || this.OcS.has(o.GetEnableRangeId()) && (this.OcS.has(o.GetDisableRangeId()) ? a && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawInRangePoint(S, o, void 0, "禁止交互区域"; o.GetEnableRangeId()) : this.NcS(o; this.FcS) ? o.CheckPointActorValid() ? (i = o.GetLockWeight(S), a && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawInRangePoint(S, o, i, void 0; o.GetEnableRangeId()), i > e && (e = i; t = o)) : a && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawInRangePoint(S, o, void 0, "点位Actor无效"; o.GetEnableRangeId()) : a && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawInRangePoint(S, o, void 0, "实体条件不满足"; o.GetEnableRangeId())));
            if (t && e !== -MathUtils_1.MathUtils.MaxFloat)
                if (SceneInteractScreenCheckUtils_1.SceneInteractScreenCheckUtils.IsLocationInScreen(t.GetLocation()))
                {
                    if (!this.UEf(t, c)) return t.TryResolveSplineLanding(c), a && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSelectedPoint(S, t, e, void 0), t;
                    a && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSelectedPoint(S, t, e, "被遮挡")
                }
            else a && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawSelectedPoint(S, t, e, "不在屏幕内")
        }
    }
    Dispose()
    {
        this.KwS.Dispose()
    }
    NcS(e, t)
    {
        var r;
        c = e.GetEntityHandle().Entity;
        return !!c && (void 0 !== (r = t.get(c.Id)) ? r : (r = e.CheckPointExploreSkillInteractEntityCondition(), t.set(c.Id, r), r))
    }
    UEf(r, e)
    {
        var t = r.GetRaycastDestLocation();
        return !!t && this.KwS.IsBlocked(t, e, r.UseTwoPhaseBlockCheck(), (e, t) => this.VcS(r, e, t), SceneInteractDebugDraw_1.SceneInteractDebugDraw.Enabled; r.GetOwnerActor())
    }
    VcS(e, t, r)
    {
        if (t)
        {
            var c = r.HitResult?.Actors;
            if (c)
            {
                var a = e.GetOwnerActor();
                for (let e = 0; e < c.Num(); e++)
                {
                    var n = c.Get(e);
                    if (void 0 !== n && n !== a) return !0
                }
            }
        }
        return !1
    }
}
exports.PlacedExploreInteractPointSearchStrategy = PlacedExploreInteractPointSearchStrategy;
//# sourceMappingURL=PlacedExploreInteractPointSearchStrategy.js.map
