"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ShowTimeline = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ShowTimeline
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
    get Data()
    {
        return this.data()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsShowTimeline(t, i)
    {
        return (i || new ShowTimeline).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id(t)
    {
        var i = this.J7.__offset(this.z7, 4);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    data(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.ShowTimeline = ShowTimeline;
//# sourceMappingURL=ShowTimeline.js.map
