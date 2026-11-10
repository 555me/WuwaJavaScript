"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityCondition = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicStringString_1 = require("./SubType/DicStringString");
class ActivityCondition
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
    get Type()
    {
        return this.type()
    }
    get Params()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.paramsLength(); this.paramsKey; this.paramsValue, this)
    }
    paramsKey(t)
    {
        return this.params(t)?.key()
    }
    paramsValue(t)
    {
        return this.params(t)?.value()
    }
    get Description()
    {
        return this.description()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsActivityCondition(t, i)
    {
        return (i || new ActivityCondition).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetParamsAt(t, i)
    {
        return this.params(t)
    }
    params(t, i)
    {
        var s = this.J7.__offset(this.z7, 8);
        return s ? (i || new DicStringString_1.DicStringString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    paramsLength()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    description(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.ActivityCondition = ActivityCondition;
//# sourceMappingURL=ActivityCondition.js.map
