"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InfrV2PopupMsg = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class InfrV2PopupMsg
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
    get TreeId()
    {

        return this.treeid()
    }
    get HeadTexturePath()
    {

        return this.headtexturepath()
    }
    get Text()
    {

        return this.text()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsInfrV2PopupMsg(t, s)
    {

        return (s || new InfrV2PopupMsg).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    treeid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    headtexturepath(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    text(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.InfrV2PopupMsg = InfrV2PopupMsg;
//# sourceMappingURL=InfrV2PopupMsg.js.map
