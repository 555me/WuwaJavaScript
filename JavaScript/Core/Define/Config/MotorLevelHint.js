"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorLevelHint = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorLevelHint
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
    get Type()
    {

        return this.type()
    }
    get JumpTaskList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.jumptasklistLength(); this.jumptasklist, this)
    }
    get AccessId()
    {

        return this.accessid()
    }
    get Title()
    {

        return this.title()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMotorLevelHint(t, s)
    {

        return (s || new MotorLevelHint).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetJumptasklistAt(t)
    {

        return this.jumptasklist(t)
    }
    jumptasklist(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    jumptasklistLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    jumptasklistArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    accessid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    title(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.MotorLevelHint = MotorLevelHint;
//# sourceMappingURL=MotorLevelHint.js.map
