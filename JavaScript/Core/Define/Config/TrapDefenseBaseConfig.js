"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBaseConfig = void 0;
class TrapDefenseBaseConfig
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
    get TechPointItem()
    {

        return this.techpointitem()
    }
    get ShopId()
    {

        return this.shopid()
    }
    get ShopItemId()
    {

        return this.shopitemid()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsTrapDefenseBaseConfig(t, e)
    {

        return (e || new TrapDefenseBaseConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    techpointitem()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopitemid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TrapDefenseBaseConfig = TrapDefenseBaseConfig;
//# sourceMappingURL=TrapDefenseBaseConfig.js.map
