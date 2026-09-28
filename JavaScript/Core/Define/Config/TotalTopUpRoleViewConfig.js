"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpRoleViewConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TotalTopUpRoleViewConfig
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get ItemId()
    {
        return this.itemid()
    }
    get SpinePrefabResource()
    {
        return this.spineprefabresource()
    }
    get TexturePath()
    {
        return this.texturepath()
    }
    get RoleBackgroundPath()
    {
        return this.rolebackgroundpath()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsTotalTopUpRoleViewConfig(t, e)
    {
        return (e || new TotalTopUpRoleViewConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    itemid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    spineprefabresource(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    texturepath(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    rolebackgroundpath(t)
    {
        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.TotalTopUpRoleViewConfig = TotalTopUpRoleViewConfig;
//# sourceMappingURL=TotalTopUpRoleViewConfig.js.map
