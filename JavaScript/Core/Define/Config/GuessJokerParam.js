"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerParam = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GuessJokerParam
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Key()
    {

        return this.key()
    }
    get Value()
    {

        return this.value()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGuessJokerParam(t, s)
    {

        return (s || new GuessJokerParam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    key(t)
    {

        var s = this.J7.__offset(this.z7, 4);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    value()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.GuessJokerParam = GuessJokerParam;
//# sourceMappingURL=GuessJokerParam.js.map
