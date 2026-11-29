"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExploreRouletteType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ExploreRouletteType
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
    get SortId()
    {
        return this.sortid()
    }
    get ShowInAssemblyView()
    {
        return this.showinassemblyview()
    }
    get ShowInPad()
    {
        return this.showinpad()
    }
    get UnlockFuncId()
    {
        return this.unlockfuncid()
    }
    get TabName()
    {
        return this.tabname()
    }
    get TabIcon()
    {
        return this.tabicon()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsExploreRouletteType(t, s)
    {
        return (s || new ExploreRouletteType).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showinassemblyview()
    {
        var t = this.J7.__offset(this.z7, 8);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    showinpad()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    unlockfuncid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tabname(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    tabicon(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.ExploreRouletteType = ExploreRouletteType;
//# sourceMappingURL=ExploreRouletteType.js.map
