"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEntityAbilityBase = void 0;
class LevelEntityAbilityBase
{
    constructor(t, e, i, s)
    {
        this.Type = t;
        this.TickPhase = e;
        this.TickOrder = i;
        this.NeedTickActivate = s;
        this.NeedTick = this.OnTick !== LevelEntityAbilityBase.prototype.OnTick
    }
    OnAddAbility(t)
    {
        return !0
    }
    ShouldActivate(t)
    {
        return !0
    }
    ShouldDeactivate(t)
    {
        return !1
    }
    OnTick(t, e)
    {}
    OnDestroy(t)
    {}
}
exports.LevelEntityAbilityBase = LevelEntityAbilityBase;
//# sourceMappingURL=LevelEntityAbilityBase.js.map
