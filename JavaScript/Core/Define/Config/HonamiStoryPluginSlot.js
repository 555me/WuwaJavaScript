"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryPluginSlot = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class HonamiStoryPluginSlot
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
    get SlotPos()
    {

        return this.slotpos()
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
    static getRootAsHonamiStoryPluginSlot(t, i)
    {

        return (i || new HonamiStoryPluginSlot).__init(t.readInt32(t.position()) + t.position(), t)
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
    slotpos()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetConsumeitemsAt(t, i)
    {

        return this.consumeitems(t)
    }
    consumeitems(t, i)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? (i || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    consumeitemsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.HonamiStoryPluginSlot = HonamiStoryPluginSlot;
//# sourceMappingURL=HonamiStoryPluginSlot.js.map
