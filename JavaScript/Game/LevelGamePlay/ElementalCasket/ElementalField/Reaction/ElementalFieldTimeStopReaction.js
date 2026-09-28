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
        this.DLy = new Map
    }
    ExecuteEnter(e, t)
    {
        var i = t.Id;
        this.DLy.has(i) || (t = t.Entity).GetComponent(383)?.IsImmuneTimeStop() || void 0 !== (t = t.GetComponent(139)?.SetForeverTimeScale(18, 0)) && this.DLy.set(i, t)
    }
    ExecuteLeave(e, t)
    {
        var i = t.Id;
        s = this.DLy.get(i);
        void 0 !== s && (t.Entity.GetComponent(139)?.RemoveForeverTimeScale(s); this.DLy.delete(i))
    }
}
exports.ElementalFieldTimeStopReaction = ElementalFieldTimeStopReaction;
//# sourceMappingURL=ElementalFieldTimeStopReaction.js.map
