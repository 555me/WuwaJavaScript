"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorTask = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorTask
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
    get TreeType()
    {

        return this.treetype()
    }
    get SortOrder()
    {

        return this.sortorder()
    }
    get Title()
    {

        return this.title()
    }
    get JumpId()
    {

        return this.jumpid()
    }
    get RewardTpCount()
    {

        return this.rewardtpcount()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsMotorTask(t, r)
    {

        return (r || new MotorTask).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    treetype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortorder()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    title(t)
    {

        var r = this.J7.__offset(this.z7, 10);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    jumpid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardtpcount()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorTask = MotorTask;
//# sourceMappingURL=MotorTask.js.map
