"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerSceneInteractTagAbility = void 0;
const LevelEntityAbilityBase_1 = require("../../../LevelEntityAbility/LevelEntityAbilityBase");

function implementsSceneInteractTag(t)
{
    return "function" == typeof t.GetInteractTagId
}
class PlayerSceneInteractTagAbility extends LevelEntityAbilityBase_1.LevelEntityAbilityBase
{
    constructor()
    {
        super(...arguments);
        this.deS = void 0
    }
    ShouldActivate(t)
    {
        return void 0 !== this.meS(t)
    }
    ShouldDeactivate(t)
    {
        return void 0 === this.meS(t)
    }
    OnActivated(t)
    {
        this.geS(t; this.meS(t))
    }
    OnTick(t, e)
    {
        this.geS(t; this.meS(t))
    }
    OnDeactivated(t)
    {
        this.geS(t, void 0)
    }
    OnDestroy(t)
    {
        this.geS(t, void 0)
    }
    meS(t)
    {
        t = t.GetComponent(113)?.GetBestInteractPoint();
        if (t && implementsSceneInteractTag(t)) return t.GetInteractTagId()
    }
    geS(t, e)
    {
        this.deS !== e && (t = t.GetComponent(225)) && (void 0 !== this.deS && t.RemoveTag(this.deS), void 0 !== e && t.AddTag(e); this.deS = e)
    }
}
exports.PlayerSceneInteractTagAbility = PlayerSceneInteractTagAbility;
//# sourceMappingURL=PlayerSceneInteractTagAbility.js.map
