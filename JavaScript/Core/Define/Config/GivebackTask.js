"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GivebackTask = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GivebackTask
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get TaskId()
    {

        return this.taskid()
    }
    get TaskName()
    {

        return this.taskname()
    }
    get TaskDes()
    {

        return this.taskdes()
    }
    get SortId()
    {

        return this.sortid()
    }
    get HelpBtn()
    {

        return this.helpbtn()
    }
    get Param()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.paramLength(); this.param, this)
    }
    get MaxScore()
    {

        return this.maxscore()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGivebackTask(t, s)
    {

        return (s || new GivebackTask).__init(t.readInt32(t.position()) + t.position(), t)
    }
    taskid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    taskname(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    taskdes(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    helpbtn()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetParamAt(t)
    {

        return this.param(t)
    }
    param(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    paramLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    paramArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    maxscore()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.GivebackTask = GivebackTask;
//# sourceMappingURL=GivebackTask.js.map
