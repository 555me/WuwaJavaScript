"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomBattleCardGroupInfo = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhantomBattleCardGroupInfo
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
    get CoreSlotLocked()
    {

        return this.coreslotlocked()
    }
    get CoreCardCountLimit()
    {

        return this.corecardcountlimit()
    }
    get FieldCardCountLimit()
    {

        return this.fieldcardcountlimit()
    }
    get ItemCardCountLimit()
    {

        return this.itemcardcountlimit()
    }
    get NormalCardCountLimit()
    {

        return this.normalcardcountlimit()
    }
    get ElementCountLimit()
    {

        return this.elementcountlimit()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPhantomBattleCardGroupInfo(t, i)
    {

        return (i || new PhantomBattleCardGroupInfo).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    coreslotlocked()
    {

        var t = this.J7.__offset(this.z7, 8);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    corecardcountlimit()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    fieldcardcountlimit()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemcardcountlimit()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    normalcardcountlimit()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    elementcountlimit()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PhantomBattleCardGroupInfo = PhantomBattleCardGroupInfo;
//# sourceMappingURL=PhantomBattleCardGroupInfo.js.map
