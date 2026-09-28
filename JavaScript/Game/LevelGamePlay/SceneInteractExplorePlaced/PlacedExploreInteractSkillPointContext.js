"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlacedExploreInteractSkillPointContext = void 0;
const SceneInteractPointBinding_1 = require("../SceneInteract/Point/Context/SceneInteractPointBinding");
ExploreSkillInteractPointContextBase_1 = require("../SceneInteractExplore/ExploreSkillInteractPointContextBase");
class PlacedExploreInteractSkillPointContext extends ExploreSkillInteractPointContextBase_1.ExploreSkillInteractPointContextBase
{
    constructor(t, e, n, i, r, o, c, a)
    {
        super(t, e);
        this.ocS = c;
        this.ActorBindingSlot = new SceneInteractPointBinding_1.ActorBinding(n);
        this.LocationBindingSlot = new SceneInteractPointBinding_1.LocationBinding(i);
        this.RangeGateBindingSlot = new SceneInteractPointBinding_1.RangeGateBinding(r, o), void 0 !== a && 0 !== a && (this.SplineLandingBindingSlot = new SceneInteractPointBinding_1.SplineLandingBinding(a, e.PbDataId))
    }
    GetInteractPointType()
    {
        return 1
    }
    GetOwnerActor()
    {
        return this.ActorBindingSlot.Actor
    }
    GetLocation()
    {
        return this.LocationBindingSlot.Location
    }
    GetEnableRangeId()
    {
        return this.RangeGateBindingSlot.EnableRangeId
    }
    GetDisableRangeId()
    {
        return this.RangeGateBindingSlot.DisableRangeId
    }
    GetRaycastDestLocation()
    {
        return this.ocS
    }
}
exports.PlacedExploreInteractSkillPointContext = PlacedExploreInteractSkillPointContext;
//# sourceMappingURL=PlacedExploreInteractSkillPointContext.js.map
