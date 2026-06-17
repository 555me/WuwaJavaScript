"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BossPilingTask = void 0;
class BossPilingTask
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
    get RewardCount()
    {

        return this.rewardcount()
    }
    get BelongLevel()
    {

        return this.belonglevel()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsBossPilingTask(t, s)
    {

        return (s || new BossPilingTask).__init(t.readInt32(t.position()) + t.position(), t)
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
    rewardcount()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    belonglevel()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.BossPilingTask = BossPilingTask;
//# sourceMappingURL=BossPilingTask.js.map
