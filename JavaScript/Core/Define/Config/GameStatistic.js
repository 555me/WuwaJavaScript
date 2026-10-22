"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameStatistic = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GameStatistic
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
    get GoogleGameKey()
    {
        return this.googlegamekey()
    }
    get GooglePropertyName()
    {
        return this.googlepropertyname()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsGameStatistic(t, e)
    {
        return (e || new GameStatistic).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    googlegamekey(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    googlepropertyname(t)
    {
        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.GameStatistic = GameStatistic;
//# sourceMappingURL=GameStatistic.js.map
