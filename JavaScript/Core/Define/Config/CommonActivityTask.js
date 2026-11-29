"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonActivityTask = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class CommonActivityTask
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
    get GruopId()
    {
        return this.gruopid()
    }
    get DescType()
    {
        return this.desctype()
    }
    get SaveBit()
    {
        return this.savebit()
    }
    get ProgressCondition()
    {
        return this.progresscondition()
    }
    get DropId()
    {
        return this.dropid()
    }
    get MaxRepeatTimes()
    {
        return this.maxrepeattimes()
    }
    get Desc()
    {
        return this.desc()
    }
    get DescParams()
    {
        return this.descparams()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsCommonActivityTask(t, s)
    {
        return (s || new CommonActivityTask).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gruopid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desctype()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    savebit()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    progresscondition()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxrepeattimes()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    descparams(t)
    {
        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.CommonActivityTask = CommonActivityTask;
//# sourceMappingURL=CommonActivityTask.js.map
