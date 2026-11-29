"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechaLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
ConfigPropValue_1 = require("./SubType/ConfigPropValue");
class MechaLevel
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
    get ModelId()
    {
        return this.modelid()
    }
    get Level()
    {
        return this.level()
    }
    get Exp()
    {
        return this.exp()
    }
    get RewardId()
    {
        return this.rewardid()
    }
    get GrowthProp()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.growthpropLength(); this.growthprop, this)
    }
    get SprintSpeed()
    {
        return this.sprintspeed()
    }
    get FlightSpeed()
    {
        return this.flightspeed()
    }
    get SuspensionSpeed()
    {
        return this.suspensionspeed()
    }
    get KineticEnergyReserves()
    {
        return this.kineticenergyreserves()
    }
    get SprintKineticEnergyConsumptionRate()
    {
        return this.sprintkineticenergyconsumptionrate()
    }
    get FlightKineticEnergyConsumptionRate()
    {
        return this.flightkineticenergyconsumptionrate()
    }
    get SuspensionKineticEnergyConsumptionRate()
    {
        return this.suspensionkineticenergyconsumptionrate()
    }
    get KineticEnergyRecoveryRate()
    {
        return this.kineticenergyrecoveryrate()
    }
    get KineticEnergyRecoveryCooldownTime()
    {
        return this.kineticenergyrecoverycooldowntime()
    }
    get LevelCap()
    {
        return this.levelcap()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsMechaLevel(t, e)
    {
        return (e || new MechaLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    modelid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    exp()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetGrowthpropAt(t, e)
    {
        return this.growthprop(t)
    }
    growthprop(t, e)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? (e || new ConfigPropValue_1.ConfigPropValue).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    growthpropLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    sprintspeed()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    flightspeed()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    suspensionspeed()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    kineticenergyreserves()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sprintkineticenergyconsumptionrate()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    flightkineticenergyconsumptionrate()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    suspensionkineticenergyconsumptionrate()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    kineticenergyrecoveryrate()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    kineticenergyrecoverycooldowntime()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelcap()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MechaLevel = MechaLevel;
//# sourceMappingURL=MechaLevel.js.map
