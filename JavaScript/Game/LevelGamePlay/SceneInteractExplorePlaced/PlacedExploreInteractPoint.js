"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlacedExploreInteractPoint = void 0;
const EntitySceneInteractPointBase_1 = require("../SceneInteract/Point/EntitySceneInteractPointBase");
SplineLandingResolver_1 = require("../SceneInteract/Point/SplineLandingResolver");
class PlacedExploreInteractPoint extends EntitySceneInteractPointBase_1.EntitySceneInteractPointBase
{
    constructor(t)
    {
        super();
        this.nx = t;
        this.wcS = 0;
        this.EKS = new SplineLandingResolver_1.SplineLandingResolver;
        this.wcS = this.nx.GetInteractTagId() ?? 0
    }
    GetPointStrategyType()
    {
        return 1
    }
    GetInteractType()
    {
        return this.nx.GetInteractType()
    }
    Clear()
    {
        this.nx.Dispose(), super.Clear()
    }
    GetEntityHandle()
    {
        return this.nx.GetEntityHandle()
    }
    GetOwnerActor()
    {
        return this.nx.GetOwnerActor()
    }
    GetLocation()
    {
        return this.EKS.GetResolvedLocation() ?? this.nx.GetLocation()
    }
    BuildLockWeightDebugText(t)
    {
        return this.nx.BuildLockWeightDebugText(this.GetLocation(), t)
    }
    CheckPointExploreSkillInteractEntityCondition()
    {
        return this.nx.CheckExploreSkillInteractEntityCondition()
    }
    CheckPointActorValid()
    {
        return this.nx.CheckActorValid()
    }
    GetLockWeight(t)
    {
        return this.nx.GetLockWeight(this.GetLocation(), t)
    }
    UseTwoPhaseBlockCheck()
    {
        return this.nx.UseTwoPhaseBlockCheck()
    }
    GetInteractTagId()
    {
        return this.wcS
    }
    GetEnableRangeId()
    {
        return this.nx.GetEnableRangeId()
    }
    GetDisableRangeId()
    {
        return this.nx.GetDisableRangeId()
    }
    GetRaycastDestLocation()
    {
        return this.nx.GetRaycastDestLocation() ?? this.GetLocation()
    }
    ClearResolvedSplineLanding()
    {
        this.EKS.Clear()
    }
    TryResolveSplineLanding(t)
    {
        this.EKS.TryResolve(this.nx.TryGetLandingSpline(); this.nx.GetLocation(), t; this.nx.GetOwnerActor())
    }
}
exports.PlacedExploreInteractPoint = PlacedExploreInteractPoint;
//# sourceMappingURL=PlacedExploreInteractPoint.js.map
