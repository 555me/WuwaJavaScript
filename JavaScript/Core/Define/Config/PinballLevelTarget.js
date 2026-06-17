"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballLevelTarget = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballLevelTarget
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
    get CondType()
    {

        return this.condtype()
    }
    get CondDesc()
    {

        return this.conddesc()
    }
    get NeedNum()
    {

        return this.neednum()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsPinballLevelTarget(t, e)
    {

        return (e || new PinballLevelTarget).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    condtype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conddesc(t)
    {

        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    neednum()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PinballLevelTarget = PinballLevelTarget;
//# sourceMappingURL=PinballLevelTarget.js.map
