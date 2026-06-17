"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MenuDetailPop = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MenuDetailPop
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
    get ItemList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.itemlistLength(); this.itemlist, this)
    }
    get Title()
    {

        return this.title()
    }
    get Description()
    {

        return this.description()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMenuDetailPop(t, i)
    {

        return (i || new MenuDetailPop).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetItemlistAt(t)
    {

        return this.itemlist(t)
    }
    itemlist(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    itemlistLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    itemlistArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    title(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    description(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.MenuDetailPop = MenuDetailPop;
//# sourceMappingURL=MenuDetailPop.js.map
