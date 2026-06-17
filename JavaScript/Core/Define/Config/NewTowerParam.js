"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NewTowerParam = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class NewTowerParam
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get CycleId()
    {

        return this.cycleid()
    }
    get SeasonId()
    {

        return this.seasonid()
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get TimerId()
    {

        return this.timerid()
    }
    get ShowTimerId()
    {

        return this.showtimerid()
    }
    get RoleCount()
    {

        return this.rolecount()
    }
    get DefaultCostEnergy()
    {

        return this.defaultcostenergy()
    }
    get CostEnergy()
    {

        return GameUtils_1.GameUtils.ConvertToMap(this.costenergyLength(); this.costenergyKey; this.costenergyValue, this)
    }
    costenergyKey(t)
    {

        return this.costenergy(t)?.key()
    }
    costenergyValue(t)
    {

        return this.costenergy(t)?.value()
    }
    get EnhanceRoleIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.enhanceroleidsLength(); this.enhanceroleids, this)
    }
    get CycleName()
    {

        return this.cyclename()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsNewTowerParam(t, e)
    {

        return (e || new NewTowerParam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    cycleid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    seasonid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    timerid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showtimerid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rolecount()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 3
    }
    defaultcostenergy()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 10
    }
    GetCostenergyAt(t, e)
    {

        return this.costenergy(t)
    }
    costenergy(t, e)
    {

        var s = this.J7.__offset(this.z7, 18);
        return s ? (e || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    costenergyLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetEnhanceroleidsAt(t)
    {

        return this.enhanceroleids(t)
    }
    enhanceroleids(t)
    {

        var e = this.J7.__offset(this.z7, 20);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    enhanceroleidsLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    enhanceroleidsArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    cyclename(t)
    {

        var e = this.J7.__offset(this.z7, 22);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.NewTowerParam = NewTowerParam;
//# sourceMappingURL=NewTowerParam.js.map
