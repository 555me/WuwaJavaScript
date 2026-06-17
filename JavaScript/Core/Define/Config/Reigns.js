"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.Reigns = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class Reigns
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
    get NextReignsId()
    {

        return this.nextreignsid()
    }
    get PropertyDownReducePercent()
    {

        return this.propertydownreducepercent()
    }
    get TargetText()
    {

        return this.targettext()
    }
    get TitleText()
    {

        return this.titletext()
    }
    get FlowId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.flowidLength(); this.flowid, this)
    }
    get EndingList()
    {

        return this.endinglist()
    }
    get BaseProperty()
    {

        return this.baseproperty()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsReigns(t, i)
    {

        return (i || new Reigns).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    nextreignsid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    propertydownreducepercent()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    targettext(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    titletext(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetFlowidAt(t)
    {

        return this.flowid(t)
    }
    flowid(t, i)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    flowidLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    endinglist(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    baseproperty(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.Reigns = Reigns;
//# sourceMappingURL=Reigns.js.map
