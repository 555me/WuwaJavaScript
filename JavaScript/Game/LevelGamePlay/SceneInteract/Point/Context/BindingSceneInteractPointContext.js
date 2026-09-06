"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EntitySceneInteractPointContext = exports.BindingSceneInteractPointContext = void 0;
const SceneInteractPointBinding_1 = require("./SceneInteractPointBinding");
SceneInteractPointContext_1 = require("./SceneInteractPointContext");
class BindingSceneInteractPointContext extends SceneInteractPointContext_1.SceneInteractPointContext
{
    constructor()
    {
        super(...arguments);
        this.EntityBindingSlot = void 0;
        this.ActorBindingSlot = void 0;
        this.LocationBindingSlot = void 0;
        this.RangeGateBindingSlot = void 0;
        this.SplineLandingBindingSlot = void 0
    }
    GetEntityHandle()
    {
        return this.EntityBindingSlot?.Handle
    }
    GetOwnerActor()
    {
        return this.ActorBindingSlot?.Actor
    }
    GetLocation()
    {
        return this.LocationBindingSlot?.Location
    }
    TryGetLandingSpline()
    {
        return this.SplineLandingBindingSlot?.TryGetSplineComponent()
    }
    IsValid()
    {
        return !(this.EntityBindingSlot && !this.EntityBindingSlot.IsValid() || this.ActorBindingSlot && !this.ActorBindingSlot.IsValid())
    }
    Dispose()
    {
        this.RangeGateBindingSlot?.Dispose();
        this.SplineLandingBindingSlot?.Dispose()
    }
}
class EntitySceneInteractPointContext extends(exports.BindingSceneInteractPointContext = BindingSceneInteractPointContext)
{
    constructor(t)
    {
        super();
        this.EntityBindingSlot = new SceneInteractPointBinding_1.EntityBinding(t)
    }
    GetEntityHandle()
    {
        return this.EntityBindingSlot.Handle
    }
}
exports.EntitySceneInteractPointContext = EntitySceneInteractPointContext;
//# sourceMappingURL=BindingSceneInteractPointContext.js.map
