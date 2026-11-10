"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleTowerToken = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleTowerToken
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
    get ItemId()
    {
        return this.itemid()
    }
    get Quality()
    {
        return this.quality()
    }
    get UseCount()
    {
        return this.usecount()
    }
    get UseCd()
    {
        return this.usecd()
    }
    get TypeId()
    {
        return this.typeid()
    }
    get ZoneId()
    {
        return this.zoneid()
    }
    get IconTexture()
    {
        return this.icontexture()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoleTowerToken(t, i)
    {
        return (i || new RoleTowerToken).__init(t.readInt32(t.position()) + t.position(), t)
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
    itemid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    quality()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    usecount()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    usecd()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    typeid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    zoneid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icontexture(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.RoleTowerToken = RoleTowerToken;
//# sourceMappingURL=RoleTowerToken.js.map
