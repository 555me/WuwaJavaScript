"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RollBlockTemplate = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RollBlockTemplate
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
    get Name()
    {

        return this.name()
    }
    get Length()
    {

        return this.length()
    }
    get DelayTime()
    {

        return this.delaytime()
    }
    get DeadDelayTime()
    {

        return this.deaddelaytime()
    }
    get BlockTemplate()
    {

        return this.blocktemplate()
    }
    get GridTemplates()
    {

        return this.gridtemplates()
    }
    get ItemTemplates()
    {

        return this.itemtemplates()
    }
    get TreasureTemplate()
    {

        return this.treasuretemplate()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsRollBlockTemplate(t, e)
    {

        return (e || new RollBlockTemplate).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    length()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readFloat32(this.z7 + t) : 100
    }
    delaytime()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    deaddelaytime()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    blocktemplate(t)
    {

        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    gridtemplates(t)
    {

        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    itemtemplates(t)
    {

        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    treasuretemplate(t)
    {

        var e = this.J7.__offset(this.z7, 20);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.RollBlockTemplate = RollBlockTemplate;
//# sourceMappingURL=RollBlockTemplate.js.map
