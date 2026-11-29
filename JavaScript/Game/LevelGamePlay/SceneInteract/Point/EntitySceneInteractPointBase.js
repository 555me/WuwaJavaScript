"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EntitySceneInteractPointBase = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
class EntitySceneInteractPointBase
{
    constructor()
    {
        this.UAe = void 0
    }
    GetPointStrategyType()
    {}
    GetInteractType()
    {
        return 0
    }
    Init()
    {}
    Clear()
    {}
    GetEntityId()
    {
        return this.GetEntityHandle().Id ?? -1
    }
    GetOwnerActor()
    {
        return this.GetEntityHandle().Entity?.GetComponent(1)?.Owner
    }
    GetLocation()
    {
        var t = this.GetEntityHandle().Entity?.GetComponent(1);
        if (t?.Owner) return this.UAe || (this.UAe = Vector_1.Vector.Create());
        this.UAe.DeepCopy(t.ActorLocationProxy), (t = this.GetOffsetLocation()) && this.UAe.AdditionEqual(t);
        this.UAe
    }
    GetOffsetLocation()
    {}
}
exports.EntitySceneInteractPointBase = EntitySceneInteractPointBase;
//# sourceMappingURL=EntitySceneInteractPointBase.js.map
