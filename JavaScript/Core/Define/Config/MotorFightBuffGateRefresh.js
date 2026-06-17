"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightBuffGateRefresh = void 0;
class MotorFightBuffGateRefresh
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
    get Type()
    {

        return this.type()
    }
    get Weight()
    {

        return this.weight()
    }
    get BuffGateId()
    {

        return this.buffgateid()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMotorFightBuffGateRefresh(t, e)
    {

        return (e || new MotorFightBuffGateRefresh).__init(t.readInt32(t.position()) + t.position(), t)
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
    type()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weight()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buffgateid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorFightBuffGateRefresh = MotorFightBuffGateRefresh;
//# sourceMappingURL=MotorFightBuffGateRefresh.js.map
