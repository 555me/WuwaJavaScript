"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorRoleCategory = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorRoleCategory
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
    get RegionName()
    {

        return this.regionname()
    }
    get SortId()
    {

        return this.sortid()
    }
    get Icon()
    {

        return this.icon()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMotorRoleCategory(t, e)
    {

        return (e || new MotorRoleCategory).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    regionname(t)
    {

        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t)
    {

        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.MotorRoleCategory = MotorRoleCategory;
//# sourceMappingURL=MotorRoleCategory.js.map
