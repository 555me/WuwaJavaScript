"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AtmosphereLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AtmosphereLevel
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
    get Level()
    {

        return this.level()
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get AtmosphereNext()
    {

        return this.atmospherenext()
    }
    get AtmosphereNeed()
    {

        return this.atmosphereneed()
    }
    get DropId()
    {

        return this.dropid()
    }
    get UnlockFunction()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.unlockfunctionLength(); this.unlockfunction, this)
    }
    get UpgradeWay()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.upgradewayLength(); this.upgradeway, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsAtmosphereLevel(t, s)
    {

        return (s || new AtmosphereLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    atmospherenext()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    atmosphereneed()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetUnlockfunctionAt(t)
    {

        return this.unlockfunction(t)
    }
    unlockfunction(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    unlockfunctionLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockfunctionArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUpgradewayAt(t)
    {

        return this.upgradeway(t)
    }
    upgradeway(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    upgradewayLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    upgradewayArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.AtmosphereLevel = AtmosphereLevel;
//# sourceMappingURL=AtmosphereLevel.js.map
