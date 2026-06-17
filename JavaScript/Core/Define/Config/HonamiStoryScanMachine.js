"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryScanMachine = void 0;
class HonamiStoryScanMachine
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
    get InstEntityTeleportId()
    {

        return this.instentityteleportid()
    }
    get FogId()
    {

        return this.fogid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsHonamiStoryScanMachine(t, i)
    {

        return (i || new HonamiStoryScanMachine).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instentityteleportid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    fogid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.HonamiStoryScanMachine = HonamiStoryScanMachine;
//# sourceMappingURL=HonamiStoryScanMachine.js.map
