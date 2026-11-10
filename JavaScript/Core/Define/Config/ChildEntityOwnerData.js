"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChildEntityOwnerData = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ChildEntityOwnerData
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get Guid()
    {
        return this.guid()
    }
    get Owner()
    {
        return this.owner()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsChildEntityOwnerData(t, i)
    {
        return (i || new ChildEntityOwnerData).__init(t.readInt32(t.position()) + t.position(), t)
    }
    guid(t)
    {
        var i = this.J7.__offset(this.z7, 4);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    owner(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.ChildEntityOwnerData = ChildEntityOwnerData;
//# sourceMappingURL=ChildEntityOwnerData.js.map
