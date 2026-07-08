"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeekCard = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class WeekCard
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
    get PayGiftId()
    {
        return this.paygiftid()
    }
    get HelpGroupId()
    {
        return this.helpgroupid()
    }
    get Days()
    {
        return this.days()
    }
    get ShowType()
    {
        return this.showtype()
    }
    get Title()
    {
        return this.title()
    }
    get DiscountTexture()
    {
        return this.discounttexture()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsWeekCard(t, s)
    {
        return (s || new WeekCard).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    paygiftid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    helpgroupid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    days()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    showtype()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    title(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    discounttexture(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.WeekCard = WeekCard;
//# sourceMappingURL=WeekCard.js.map
