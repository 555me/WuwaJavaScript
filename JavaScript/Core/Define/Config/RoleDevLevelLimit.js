"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevLevelLimit = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntPair_1 = require("./SubType/IntPair");
class RoleDevLevelLimit
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ProjectNum()
    {

        return this.projectnum()
    }
    get PlayerLevel()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.playerlevelLength(); this.playerlevel, this)
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRoleDevLevelLimit(t, e)
    {

        return (e || new RoleDevLevelLimit).__init(t.readInt32(t.position()) + t.position(), t)
    }
    projectnum()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPlayerlevelAt(t, e)
    {

        return this.playerlevel(t)
    }
    playerlevel(t, e)
    {

        var i = this.J7.__offset(this.z7, 6);
        return i ? (e || new IntPair_1.IntPair).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    playerlevelLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RoleDevLevelLimit = RoleDevLevelLimit;
//# sourceMappingURL=RoleDevLevelLimit.js.map
