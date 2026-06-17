"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DirectTrainMain = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DirectTrainMain
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get SubActivityIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.subactivityidsLength(); this.subactivityids, this)
    }
    get BottomTipText()
    {
        return this.bottomtiptext()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDirectTrainMain(t, i)
    {
        return (i || new DirectTrainMain).__init(t.readInt32(t.position()) + t.position(), t)
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSubactivityidsAt(t)
    {
        return this.subactivityids(t)
    }
    subactivityids(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    subactivityidsLength()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    subactivityidsArray()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    bottomtiptext(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.DirectTrainMain = DirectTrainMain;
//# sourceMappingURL=DirectTrainMain.js.map
