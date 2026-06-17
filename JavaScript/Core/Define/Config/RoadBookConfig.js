"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoadBookConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntString_1 = require("./SubType/DicIntString");
class RoadBookConfig
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get MaxLevel()
    {

        return this.maxlevel()
    }
    get ExpItemId()
    {

        return this.expitemid()
    }
    get FinalRewardId()
    {

        return this.finalrewardid()
    }
    get VehicleClassificationName()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.vehicleclassificationnameLength(); this.vehicleclassificationnameKey; this.vehicleclassificationnameValue, this)
    }
    vehicleclassificationnameKey(t)
    {

        return this.vehicleclassificationname(t)?.key()
    }
    vehicleclassificationnameValue(t)
    {

        return this.vehicleclassificationname(t)?.value()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoadBookConfig(t, i)
    {

        return (i || new RoadBookConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxlevel()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    expitemid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    finalrewardid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetVehicleclassificationnameAt(t, i)
    {

        return this.vehicleclassificationname(t)
    }
    vehicleclassificationname(t, i)
    {

        var e = this.J7.__offset(this.z7, 12);
        return e ? (i || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    vehicleclassificationnameLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.RoadBookConfig = RoadBookConfig;
//# sourceMappingURL=RoadBookConfig.js.map
