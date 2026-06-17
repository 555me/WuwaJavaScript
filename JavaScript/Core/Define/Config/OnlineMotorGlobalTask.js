"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OnlineMotorGlobalTask = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class OnlineMotorGlobalTask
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
    get DropId()
    {

        return this.dropid()
    }
    get PlayCount()
    {

        return this.playcount()
    }
    get PlayCountDes()
    {

        return this.playcountdes()
    }
    get Champion()
    {

        return this.champion()
    }
    get ChampionDes()
    {

        return this.championdes()
    }
    get SpeedLap()
    {

        return this.speedlap()
    }
    get SpeedLapDes()
    {

        return this.speedlapdes()
    }
    get FirstRunner()
    {

        return this.firstrunner()
    }
    get FirstRunnerDes()
    {

        return this.firstrunnerdes()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsOnlineMotorGlobalTask(t, s)
    {

        return (s || new OnlineMotorGlobalTask).__init(t.readInt32(t.position()) + t.position(), t)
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
    dropid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    playcount()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    playcountdes(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    champion()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    championdes(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    speedlap()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    speedlapdes(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    firstrunner()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    firstrunnerdes(t)
    {

        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.OnlineMotorGlobalTask = OnlineMotorGlobalTask;
//# sourceMappingURL=OnlineMotorGlobalTask.js.map
