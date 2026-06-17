"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleGiftConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleGiftConfig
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
    get ActivityId()
    {

        return this.activityid()
    }
    get DropId()
    {

        return this.dropid()
    }
    get MainPrefabId()
    {

        return this.mainprefabid()
    }
    get SplashPrefabId()
    {

        return this.splashprefabid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoleGiftConfig(t, i)
    {

        return (i || new RoleGiftConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mainprefabid(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    splashprefabid(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.RoleGiftConfig = RoleGiftConfig;
//# sourceMappingURL=RoleGiftConfig.js.map
