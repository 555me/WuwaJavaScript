"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryAreaTask = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class HonamiStoryAreaTask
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
    get AreaId()
    {

        return this.areaid()
    }
    get DropId()
    {

        return this.dropid()
    }
    get Weight()
    {

        return this.weight()
    }
    get TaskType()
    {

        return this.tasktype()
    }
    get MainTargetDesText()
    {

        return this.maintargetdestext()
    }
    get TargetDesText()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.targetdestextLength(); this.targetdestext, this)
    }
    get Name()
    {

        return this.name()
    }
    get Desc()
    {

        return this.desc()
    }
    get BTId()
    {

        return this.btid()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsHonamiStoryAreaTask(t, s)
    {

        return (s || new HonamiStoryAreaTask).__init(t.readInt32(t.position()) + t.position(), t)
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
    areaid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weight()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tasktype()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 3
    }
    maintargetdestext(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetTargetdestextAt(t)
    {

        return this.targetdestext(t)
    }
    targetdestext(t, s)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    targetdestextLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    name(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    btid()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.HonamiStoryAreaTask = HonamiStoryAreaTask;
//# sourceMappingURL=HonamiStoryAreaTask.js.map
