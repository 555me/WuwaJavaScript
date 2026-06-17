"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorParkourNPC = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorParkourNPC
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
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsMotorParkourNPC(t, r)
    {

        return (r || new MotorParkourNPC).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var r = this.J7.__offset(this.z7, 6);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
}
exports.MotorParkourNPC = MotorParkourNPC;
//# sourceMappingURL=MotorParkourNPC.js.map
