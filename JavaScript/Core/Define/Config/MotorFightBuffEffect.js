"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightBuffEffect = void 0;
class MotorFightBuffEffect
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
    get BuffId()
    {

        return this.buffid()
    }
    get DurationType()
    {

        return this.durationtype()
    }
    get Param1()
    {

        return this.param1()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMotorFightBuffEffect(t, i)
    {

        return (i || new MotorFightBuffEffect).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buffid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    durationtype()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    param1()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorFightBuffEffect = MotorFightBuffEffect;
//# sourceMappingURL=MotorFightBuffEffect.js.map
