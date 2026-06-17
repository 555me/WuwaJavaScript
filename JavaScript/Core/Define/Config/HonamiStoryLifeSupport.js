"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryLifeSupport = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class HonamiStoryLifeSupport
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
    get Icon()
    {

        return this.icon()
    }
    get SteadyValue()
    {

        return this.steadyvalue()
    }
    get ConsumeItems()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.consumeitemsLength(); this.consumeitemsKey; this.consumeitemsValue, this)
    }
    consumeitemsKey(t)
    {

        return this.consumeitems(t)?.key()
    }
    consumeitemsValue(t)
    {

        return this.consumeitems(t)?.value()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsHonamiStoryLifeSupport(t, i)
    {

        return (i || new HonamiStoryLifeSupport).__init(t.readInt32(t.position()) + t.position(), t)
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
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    steadyvalue()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetConsumeitemsAt(t, i)
    {

        return this.consumeitems(t)
    }
    consumeitems(t, i)
    {

        var s = this.J7.__offset(this.z7, 14);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    consumeitemsLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.HonamiStoryLifeSupport = HonamiStoryLifeSupport;
//# sourceMappingURL=HonamiStoryLifeSupport.js.map
