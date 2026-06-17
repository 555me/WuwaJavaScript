"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayAbilityVisionBase = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
class GameplayAbilityVisionBase
{

    constructor(t)
    {

        this.VisionComponent = t
    }
    static Spawn(t)
    {

        t = new this(t);
        return t.Create(), t
    }
    Create()
    {

        this.OnCreate()
    }
    Destroy()
    {

        this.OnDestroy()
    }
    Tick(t)
    {

        this.OnTick(t)
    }
    ActivateAbility()
    {

        return this.OnActivateAbility()
    }
    EndAbility()
    {

        return this.OnEndAbility()
    }
    HandlePress(t, e)
    {

        return !1
    }
    TeleportStart()
    {

        this.OnTeleportStart()
    }
    OnCreate()
    {}
    OnDestroy()
    {}
    OnTick(t)
    {}
    OnActivateAbility()
    {

        return !0
    }
    OnEndAbility()
    {

        return !0
    }
    OnTeleportStart()
    {}
    get Entity()
    {

        return this.VisionComponent.Entity
    }
    get EntityHandle()
    {

        return ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.VisionComponent.Entity.Id)
    }
    get CreatureDataComponent()
    {

        return this.Entity.GetComponent(0)
    }
    get ActorComponent()
    {

        return this.Entity.GetComponent(3)
    }
    get AttributeComponent()
    {

        return this.Entity.GetComponent(185)
    }
    get GameplayTagComponent()
    {

        return this.Entity.GetComponent(220)
    }
    get SkillComponent()
    {

        return this.Entity.GetComponent(45)
    }
    get BuffComponent()
    {

        return this.Entity.GetComponent(187)
    }
    get MoveComponent()
    {

        return this.Entity.GetComponent(191)
    }
    get AudioComponent()
    {

        return this.Entity.GetComponent(56)
    }
    get TeamComponent()
    {

        return this.Entity.GetComponent(103)
    }
    get CueComponent()
    {

        return this.Entity.GetComponent(23)
    }
}
exports.GameplayAbilityVisionBase = GameplayAbilityVisionBase;
//# sourceMappingURL=GameplayAbilityVisionBase.js.map
