"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityConditionClientType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ActivityConditionClientType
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
    get TypeName()
    {
        return this.typename()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsActivityConditionClientType(t, i)
    {
        return (i || new ActivityConditionClientType).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    typename(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.ActivityConditionClientType = ActivityConditionClientType;
//# sourceMappingURL=ActivityConditionClientType.js.map
