"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DiceGameGallery = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DiceGameGallery
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get CategoryId()
    {
        return this.categoryid()
    }
    get ListName()
    {
        return this.listname()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsDiceGameGallery(t, e)
    {
        return (e || new DiceGameGallery).__init(t.readInt32(t.position()) + t.position(), t)
    }
    categoryid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    listname(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.DiceGameGallery = DiceGameGallery;
//# sourceMappingURL=DiceGameGallery.js.map
