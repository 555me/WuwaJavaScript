"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchReward = void 0;
class DropCatchReward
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
    get DropId()
    {

        return this.dropid()
    }
    get Score()
    {

        return this.score()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsDropCatchReward(t, r)
    {

        return (r || new DropCatchReward).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    score()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DropCatchReward = DropCatchReward;
//# sourceMappingURL=DropCatchReward.js.map
