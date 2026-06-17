"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevTypeManage = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleDevTypeManage
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ItemType()
    {

        return this.itemtype()
    }
    get TypeDecribe()
    {

        return this.typedecribe()
    }
    get TypeDescribe()
    {

        return this.typedescribe()
    }
    __init(e, t)
    {

        return this.z7 = e;
        this.J7 = t, this
    }
    static getRootAsRoleDevTypeManage(e, t)
    {

        return (t || new RoleDevTypeManage).__init(e.readInt32(e.position()) + e.position(), e)
    }
    itemtype()
    {

        var e = this.J7.__offset(this.z7, 4);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
    typedecribe(e)
    {

        var t = this.J7.__offset(this.z7, 6);
        t = t ? this.J7.__string(this.z7 + t, e) : null;
        return "string" == typeof t && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(t), t
    }
    typedescribe(e)
    {

        var t = this.J7.__offset(this.z7, 8);
        t = t ? this.J7.__string(this.z7 + t, e) : null;
        return "string" == typeof t && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(t), t
    }
}
exports.RoleDevTypeManage = RoleDevTypeManage;
//# sourceMappingURL=RoleDevTypeManage.js.map
