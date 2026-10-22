"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldTimeStopReaction = void 0;
class ElementalFieldTimeStopReaction
{
    constructor()
    {
        this.xBy = new Map
    }
    ExecuteEnter(e, t)
    {
        var i = t.Id;
        this.xBy.has(i) || (t = t.Entity).GetComponent(385)?.IsImmuneTimeStop() || void 0 !== (t = t.GetComponent(140)?.SetForeverTimeScale(18, 0)) && this.xBy.set(i, t)
    }
    ExecuteLeave(e, t)
    {
        var i = t.Id;
        s = this.xBy.get(i);
        void 0 !== s && (t.Entity.GetComponent(140)?.RemoveForeverTimeScale(s); this.xBy.delete(i))
    }
}
exports.ElementalFieldTimeStopReaction = ElementalFieldTimeStopReaction;
//# sourceMappingURL=ElementalFieldTimeStopReaction.js.map
