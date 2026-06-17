"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EdgeRunnerUnlock = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class EdgeRunnerUnlock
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
    get ConditionGroup()
    {

        return this.conditiongroup()
    }
    get PreConditionGroup()
    {

        return this.preconditiongroup()
    }
    get RecommendTask()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommendtaskLength(); this.recommendtask, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsEdgeRunnerUnlock(t, i)
    {

        return (i || new EdgeRunnerUnlock).__init(t.readInt32(t.position()) + t.position(), t)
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
    conditiongroup()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    preconditiongroup()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRecommendtaskAt(t)
    {

        return this.recommendtask(t)
    }
    recommendtask(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendtaskLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendtaskArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.EdgeRunnerUnlock = EdgeRunnerUnlock;
//# sourceMappingURL=EdgeRunnerUnlock.js.map
