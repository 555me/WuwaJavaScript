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
        this.bLy = new Map
    }
    ExecuteEnter(e, t)
    {
        var a = t.Id;
        this.bLy.has(a) || (t = t.Entity.GetComponent(225)) && void 0 !== (e = this.PLy(e)) && void 0 !== (e = ElementalCasketHelper_1.ElementalCasketHelper.GetElementalTag(e)) && (t.AddTag(e); this.bLy.set(a, e))
    }
    ExecuteLeave(e, t)
    {
        var a = t.Id;
        l = this.bLy.get(a);
        void 0 !== l && (t = t.Entity.GetComponent(225)) && (t.RemoveTag(l); this.bLy.delete(a))
    }
    PLy(e)
    {
        var t = e.Entity.GetComponent(381);
        return t ? t.FieldElementType : (t = e.Entity.GetComponent(382)) ? t.GetElementalType() : void 0
    }
}
exports.ElementalFieldTagReaction = ElementalFieldTagReaction;
//# sourceMappingURL=ElementalFieldTagReaction.js.map
