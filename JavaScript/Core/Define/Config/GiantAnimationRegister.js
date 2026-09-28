"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantAnimationRegister = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class GiantAnimationRegister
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
    get Desc()
    {
        return this.desc()
    }
    get AnimData()
    {
        return this.animdata()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsGiantAnimationRegister(t, i)
    {
        return (i || new GiantAnimationRegister).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    animdata(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.GiantAnimationRegister = GiantAnimationRegister;
//# sourceMappingURL=GiantAnimationRegister.js.map
