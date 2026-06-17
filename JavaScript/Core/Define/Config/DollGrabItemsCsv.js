"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabItemsCsv = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DollGrabItemsCsv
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
    get Name()
    {
        return this.name()
    }
    get ShowcaseBelongType()
    {
        return this.showcasebelongtype()
    }
    get ItemBpPath()
    {
        return this.itembppath()
    }
    get MaxGetCount()
    {
        return this.maxgetcount()
    }
    get AddTime()
    {
        return this.addtime()
    }
    get DropId()
    {
        return this.dropid()
    }
    get BindingItemId()
    {
        return this.bindingitemid()
    }
    get InfiniteModeScore()
    {
        return this.infinitemodescore()
    }
    get IsTouchGet()
    {
        return this.istouchget()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsDollGrabItemsCsv(t, s)
    {
        return (s || new DollGrabItemsCsv).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    showcasebelongtype(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    itembppath(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    maxgetcount()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    addtime()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bindingitemid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    infinitemodescore()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    istouchget()
    {
        var t = this.J7.__offset(this.z7, 22);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.DollGrabItemsCsv = DollGrabItemsCsv;
//# sourceMappingURL=DollGrabItemsCsv.js.map
