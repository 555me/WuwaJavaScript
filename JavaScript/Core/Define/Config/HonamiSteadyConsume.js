"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiSteadyConsume = void 0;
class HonamiSteadyConsume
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
    get CostGroup()
    {

        return this.costgroup()
    }
    get DangerLevel()
    {

        return this.dangerlevel()
    }
    get SteadyConsume()
    {

        return this.steadyconsume()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsHonamiSteadyConsume(t, s)
    {

        return (s || new HonamiSteadyConsume).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    costgroup()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dangerlevel()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    steadyconsume()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.HonamiSteadyConsume = HonamiSteadyConsume;
//# sourceMappingURL=HonamiSteadyConsume.js.map
