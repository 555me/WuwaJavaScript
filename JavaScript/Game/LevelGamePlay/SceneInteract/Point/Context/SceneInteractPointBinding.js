"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SplineLandingBinding = exports.RangeGateBinding = exports.LocationBinding = exports.ActorBinding = exports.EntityBinding = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
InteractBoxQueryManager_1 = require("../../InteractBoxQueryManager");
class EntityBinding
{
    constructor(t)
    {
        this.Handle = t
    }
    IsValid()
    {
        var t;
        return !!this.Handle.Valid && !(t = this.Handle.Entity).GetComponent(0)?.GetRemoveState() && !!t.GetComponent(1)?.Owner?.IsValid()
    }
}
exports.EntityBinding = EntityBinding;
class ActorBinding
{
    constructor(t)
    {
        this.Actor = t
    }
    IsValid()
    {
        return this.Actor.IsValid()
    }
}
exports.ActorBinding = ActorBinding;
class LocationBinding
{
    constructor(t)
    {
        this.Location = t
    }
}
exports.LocationBinding = LocationBinding;
class RangeGateBinding
{
    constructor(t, i)
    {
        this.EnableRangeId = t;
        this.DisableRangeId = i;
        this.dAa = !1, InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.AddRef(this.EnableRangeId), InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.AddRef(this.DisableRangeId)
    }
    Dispose()
    {
        this.dAa || (this.dAa = !0, InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.Release(this.EnableRangeId), InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.Release(this.DisableRangeId))
    }
}
exports.RangeGateBinding = RangeGateBinding;
class SplineLandingBinding
{
    constructor(t, i)
    {
        this.SplineEntityId = t;
        this.F0S = i;
        this.zie = void 0;
        this.N0S = !1;
        this.dAa = !1
    }
    TryGetSplineComponent()
    {
        if (!this.dAa) return this.N0S ? this.zie?.IsValid() ? this.zie : void 0 : (this.N0S = !0, 0 !== this.SplineEntityId && (this.zie = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(this.SplineEntityId; this.F0S, 0); this.zie?.IsValid()) ? this.zie : void 0)
    }
    Dispose()
    {
        this.dAa || (this.dAa = !0; this.N0S && 0 !== this.SplineEntityId && ModelManager_1.ModelManager.GameSplineModel?.ReleaseSpline(this.SplineEntityId; this.F0S, 0); this.zie = void 0; this.N0S = !1)
    }
}
exports.SplineLandingBinding = SplineLandingBinding;
//# sourceMappingURL=SceneInteractPointBinding.js.map
