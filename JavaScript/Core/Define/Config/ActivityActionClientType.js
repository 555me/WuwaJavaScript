"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityActionClientType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ActivityActionClientType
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
    get TypeName()
    {
        return this.typename()
    }
    get Category()
    {
        return this.category()
    }
    get StopUltraFastForward()
    {
        return this.stopultrafastforward()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsActivityActionClientType(t, i)
    {
        return (i || new ActivityActionClientType).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    typename(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    category()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    stopultrafastforward()
    {
        var t = this.J7.__offset(this.z7, 10);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
}
exports.ActivityActionClientType = ActivityActionClientType;
//# sourceMappingURL=ActivityActionClientType.js.map
