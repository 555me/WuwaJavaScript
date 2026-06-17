"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WuWuTaskPackage = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class WuWuTaskPackage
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
    get PreWrap()
    {

        return this.prewrap()
    }
    get OpenDay()
    {

        return this.openday()
    }
    get DropId()
    {

        return this.dropid()
    }
    get Title()
    {

        return this.title()
    }
    get DescGroupId()
    {

        return this.descgroupid()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsWuWuTaskPackage(t, s)
    {

        return (s || new WuWuTaskPackage).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prewrap()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    openday()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    title(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    descgroupid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.WuWuTaskPackage = WuWuTaskPackage;
//# sourceMappingURL=WuWuTaskPackage.js.map
