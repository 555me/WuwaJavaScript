"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerConditionalPerceptionAbility = void 0;
const EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
LevelEntityAbilityBase_1 = require("../../../LevelEntityAbility/LevelEntityAbilityBase");
class PlayerConditionalPerceptionAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.JbS = -1
    }
    ShouldActivate(t)
    {
        return this.ZbS(t)
    }
    ShouldDeactivate(t)
    {
        return !this.ZbS(t)
    }
    OnActivated(t)
    {
        this.JbS = t.GetComponent(401)?.ActiveEnableType ?? -1
    }
    OnDeactivated(t)
    {
        this.ePS(this.JbS, t)
    }
    OnTick(t, e)
    {
        var i = t.GetComponent(401);
        i && -1 !== (i = i.GetActivePerceptionEnableType()) && (i !== this.JbS && (this.ePS(this.JbS, t); this.JbS = i); this.tPS(i, t))
    }
    ZbS(t)
    {
        return t.GetComponent(401)?.HasPerceptionEntities() ?? !1
    }
    tPS(t, e)
    {
        var i = e.GetComponent(401);
        if (i)
            for (const s of i.GetPerceptionEntityIds(t))
            {
                var r = EntitySystem_1.EntitySystem.Get(s);
                !r || i.HasMarkPerceptionEntity(t, s) || (r = r.GetComponent(179)) && (r.EnableTracking = !0, i.AddMarkPerceptionEntity(t, s))
            }
    }
    ePS(t, e)
    {
        var i = e.GetComponent(401);
        if (i)
            for (const s of i.GetPerceptionEntityIds(t))
            {
                var r = EntitySystem_1.EntitySystem.Get(s);
                r && (r = r.GetComponent(179)) && (r.EnableTracking = !1, i.RemoveMarkPerceptionEntity(t, s))
            }
    }
}
exports.PlayerConditionalPerceptionAbility = PlayerConditionalPerceptionAbility;
//# sourceMappingURL=PlayerConditionalPerceptionAbility.js.map
