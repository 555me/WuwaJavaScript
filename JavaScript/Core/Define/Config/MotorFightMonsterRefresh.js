"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightMonsterRefresh = void 0;
class MotorFightMonsterRefresh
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
    get GroupId()
    {

        return this.groupid()
    }
    get Weight()
    {

        return this.weight()
    }
    get MonsterId()
    {

        return this.monsterid()
    }
    get DropGroupId()
    {

        return this.dropgroupid()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsMotorFightMonsterRefresh(t, r)
    {

        return (r || new MotorFightMonsterRefresh).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weight()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    monsterid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropgroupid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorFightMonsterRefresh = MotorFightMonsterRefresh;
//# sourceMappingURL=MotorFightMonsterRefresh.js.map
