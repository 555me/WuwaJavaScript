"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExploreInteractPointContext = void 0;
const Vector_1 = require("../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
SceneInteractPointBinding_1 = require("../SceneInteract/Point/Context/SceneInteractPointBinding");
ExploreSkillInteractPointContextBase_1 = require("./ExploreSkillInteractPointContextBase");
class ExploreInteractPointContext extends ExploreSkillInteractPointContextBase_1.ExploreSkillInteractPointContextBase
{
    constructor(t, e)
    {
        super(t, e);
        this.IKS = void 0;
        t = t.Option;
        t.Type === IComponent_1.EExploreSkillInteractType.FoxJumpInteractPoint && t.PositionConfig.Type === IComponent_1.EFoxJumpInteractPointRelationType.ThisEntity && void 0 !== t.PositionConfig.SplineEntityId && 0 !== t.PositionConfig.SplineEntityId && (this.SplineLandingBindingSlot = new SceneInteractPointBinding_1.SplineLandingBinding(t.PositionConfig.SplineEntityId, e.PbDataId))
    }
    GetInteractPointType()
    {
        return 0
    }
    GetIgnoresCollisionCfg()
    {
        return this.Config.IgnoresCollisionCfg
    }
    GetRaycastDestOffset()
    {
        var t = this.Config.Option;
        if (t.Type === IComponent_1.EExploreSkillInteractType.FoxJumpInteractPoint && void 0 !== t.PositionConfig.RaycastDestOffset) return void 0 === this.IKS && (this.IKS = Vector_1.Vector.Create());
        this.IKS.FromConfigVector(t.PositionConfig.RaycastDestOffset);
        this.IKS
    }
}
exports.ExploreInteractPointContext = ExploreInteractPointContext;
//# sourceMappingURL=ExploreInteractPointContext.js.map
