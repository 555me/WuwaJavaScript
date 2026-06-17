"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EncircleMapItem = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
EncircleHexType_1 = require("./SubType/EncircleHexType");
class EncircleMapItem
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
    get Type()
    {

        return this.type()
    }
    get Memo()
    {

        return this.memo()
    }
    get ResourcePath()
    {

        return this.resourcepath()
    }
    get SpinePath()
    {

        return this.spinepath()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsEncircleMapItem(t, e)
    {

        return (e || new EncircleMapItem).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt8(this.z7 + t) : EncircleHexType_1.EncircleHexType.Plain
    }
    memo(t)
    {

        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    resourcepath(t)
    {

        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    spinepath(t)
    {

        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.EncircleMapItem = EncircleMapItem;
//# sourceMappingURL=EncircleMapItem.js.map
