"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CoopTaskConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class CoopTaskConfig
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
    get CoopRoleId()
    {

        return this.cooproleid()
    }
    get CoopLevelId()
    {

        return this.cooplevelid()
    }
    get CoopPreQuest()
    {

        return this.coopprequest()
    }
    get ConditionGroup()
    {

        return this.conditiongroup()
    }
    get TaskTitle2()
    {

        return this.tasktitle2()
    }
    get ItemId()
    {

        return this.itemid()
    }
    get Condition2MapId()
    {

        return this.condition2mapid()
    }
    get Condition2MarkId()
    {

        return this.condition2markid()
    }
    get LevelId1()
    {

        return this.levelid1()
    }
    get TaskTitle3()
    {

        return this.tasktitle3()
    }
    get TraceMarkId3()
    {

        return this.tracemarkid3()
    }
    get LevelId2()
    {

        return this.levelid2()
    }
    get TaskTitle4()
    {

        return this.tasktitle4()
    }
    get TraceMarkId4()
    {

        return this.tracemarkid4()
    }
    get OpenTimeId()
    {

        return this.opentimeid()
    }
    get TaskTitle5()
    {

        return this.tasktitle5()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsCoopTaskConfig(t, i)
    {

        return (i || new CoopTaskConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cooproleid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cooplevelid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    coopprequest()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditiongroup()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tasktitle2(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    itemid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    condition2mapid()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    condition2markid()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelid1()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tasktitle3(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tracemarkid3()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelid2()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tasktitle4(t)
    {

        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tracemarkid4()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    opentimeid()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tasktitle5(t)
    {

        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.CoopTaskConfig = CoopTaskConfig;
//# sourceMappingURL=CoopTaskConfig.js.map
