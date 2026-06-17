"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BuffGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class BuffGroup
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
    get Buffs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.buffsLength(); this.buffs, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsBuffGroup(t, s)
    {

        return (s || new BuffGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBuffsAt(t)
    {

        return this.buffs(t)
    }
    buffs(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt64(this.J7.__vector(this.z7 + s) + 8 * t) : BigInt(0)
    }
    buffsLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.BuffGroup = BuffGroup;
//# sourceMappingURL=BuffGroup.js.map
