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
        this.hdS = void 0
    }
    ShouldActivate(t)
    {
        return void 0 !== this.ldS(t)
    }
    ShouldDeactivate(t)
    {
        return void 0 === this.ldS(t)
    }
    OnActivated(t)
    {
        this._dS(t; this.ldS(t))
    }
    OnTick(t, e)
    {
        this._dS(t; this.ldS(t))
    }
    OnDeactivated(t)
    {
        this._dS(t, void 0)
    }
    OnDestroy(t)
    {
        this._dS(t, void 0)
    }
    ldS(t)
    {
        t = t.GetComponent(114)?.GetBestInteractPoint();
        if (t && implementsSceneInteractTag(t)) return t.GetInteractTagId()
    }
    _dS(t, e)
    {
        this.hdS !== e && (t = t.GetComponent(229)) && (void 0 !== this.hdS && t.RemoveTag(this.hdS), void 0 !== e && t.AddTag(e); this.hdS = e)
    }
}
exports.PlayerSceneInteractTagAbility = PlayerSceneInteractTagAbility;
//# sourceMappingURL=PlayerSceneInteractTagAbility.js.map
