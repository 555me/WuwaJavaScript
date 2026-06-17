"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryRoleGrowth = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class HonamiStoryRoleGrowth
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
    get Level()
    {

        return this.level()
    }
    get AddPro()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.addproLength(); this.addproKey; this.addproValue, this)
    }
    addproKey(t)
    {

        return this.addpro(t)?.key()
    }
    addproValue(t)
    {

        return this.addpro(t)?.value()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsHonamiStoryRoleGrowth(t, i)
    {

        return (i || new HonamiStoryRoleGrowth).__init(t.readInt32(t.position()) + t.position(), t)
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
    level()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAddproAt(t, i)
    {

        return this.addpro(t)
    }
    addpro(t, i)
    {

        var r = this.J7.__offset(this.z7, 10);
        return r ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + r) + 4 * t); this.J7) : null
    }
    addproLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.HonamiStoryRoleGrowth = HonamiStoryRoleGrowth;
//# sourceMappingURL=HonamiStoryRoleGrowth.js.map
