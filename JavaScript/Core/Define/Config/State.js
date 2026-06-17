"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.State = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class State
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get StateId()
    {

        return this.stateid()
    }
    get StateName()
    {

        return this.statename()
    }
    get CountryId()
    {

        return this.countryid()
    }
    get SortIndex()
    {

        return this.sortindex()
    }
    get AudioName()
    {

        return this.audioname()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsState(t, s)
    {

        return (s || new State).__init(t.readInt32(t.position()) + t.position(), t)
    }
    stateid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    statename(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    countryid(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    sortindex()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    audioname(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.State = State;
//# sourceMappingURL=State.js.map
