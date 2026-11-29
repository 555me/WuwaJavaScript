"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalFieldTagReaction = void 0;
const ElementalCasketHelper_1 = require("../../ElementalCasketHelper");
class ElementalFieldTagReaction
{
    constructor()
    {
        this.ABy = new Map
    }
    ExecuteEnter(e, t)
    {
        var a = t.Id;
        this.ABy.has(a) || (t = t.Entity.GetComponent(229)) && void 0 !== (e = this.UBy(e)) && void 0 !== (e = ElementalCasketHelper_1.ElementalCasketHelper.GetElementalTag(e)) && (t.AddTag(e); this.ABy.set(a, e))
    }
    ExecuteLeave(e, t)
    {
        var a = t.Id;
        l = this.ABy.get(a);
        void 0 !== l && (t = t.Entity.GetComponent(229)) && (t.RemoveTag(l); this.ABy.delete(a))
    }
    UBy(e)
    {
        var t = e.Entity.GetComponent(385);
        return t ? t.FieldElementType : (t = e.Entity.GetComponent(386)) ? t.GetElementalType() : void 0
    }
}
exports.ElementalFieldTagReaction = ElementalFieldTagReaction;
//# sourceMappingURL=ElementalFieldTagReaction.js.map
