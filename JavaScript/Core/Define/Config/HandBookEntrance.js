"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HandBookEntrance = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class HandBookEntrance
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
    get Name()
    {

        return this.name()
    }
    get TitleIcon()
    {

        return this.titleicon()
    }
    get Texture()
    {

        return this.texture()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsHandBookEntrance(t, s)
    {

        return (s || new HandBookEntrance).__init(t.readInt32(t.position()) + t.position(), t)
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
    name(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    titleicon(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    texture(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.HandBookEntrance = HandBookEntrance;
//# sourceMappingURL=HandBookEntrance.js.map
