"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalBoxDefine = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ElementalBoxDefine
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {
        return this.id()
    }
    get ElementalType()
    {
        return this.elementaltype()
    }
    get Priority()
    {
        return this.priority()
    }
    get InitState()
    {
        return this.initstate()
    }
    get CustomBoxPrefab()
    {
        return this.customboxprefab()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsElementalBoxDefine(t, e)
    {
        return (e || new ElementalBoxDefine).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    elementaltype(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    priority()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initstate(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    customboxprefab(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.ElementalBoxDefine = ElementalBoxDefine;
//# sourceMappingURL=ElementalBoxDefine.js.map
