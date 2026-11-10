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
        this.N1S = void 0
    }
    ShouldActivate(t)
    {
        return void 0 !== this.V1S(t)
    }
    ShouldDeactivate(t)
    {
        return void 0 === this.V1S(t)
    }
    OnActivated(t)
    {
        this.H1S(t; this.V1S(t))
    }
    OnTick(t, e)
    {
        this.H1S(t; this.V1S(t))
    }
    OnDeactivated(t)
    {
        this.H1S(t, void 0)
    }
    OnDestroy(t)
    {
        this.H1S(t, void 0)
    }
    V1S(t)
    {
        t = t.GetComponent(114)?.GetBestInteractPoint();
        if (t && implementsSceneInteractTag(t)) return t.GetInteractTagId()
    }
    H1S(t, e)
    {
        this.N1S !== e && (t = t.GetComponent(227)) && (void 0 !== this.N1S && t.RemoveTag(this.N1S), void 0 !== e && t.AddTag(e); this.N1S = e)
    }
}
exports.PlayerSceneInteractTagAbility = PlayerSceneInteractTagAbility;
//# sourceMappingURL=PlayerSceneInteractTagAbility.js.map
