"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffAnomaly = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SheriffAnomaly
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
    get QuestionId()
    {
        return this.questionid()
    }
    get MarkId()
    {
        return this.markid()
    }
    get CriminalId()
    {
        return this.criminalid()
    }
    get Type()
    {
        return this.type()
    }
    get UnlockConditionGroupId()
    {
        return this.unlockconditiongroupid()
    }
    get UnlockMarkIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.unlockmarkidsLength(); this.unlockmarkids, this)
    }
    get Name()
    {
        return this.name()
    }
    get SheriffZoneId()
    {
        return this.sheriffzoneid()
    }
    get MainBTId()
    {
        return this.mainbtid()
    }
    get DropId()
    {
        return this.dropid()
    }
    get ClueLessCount()
    {
        return this.cluelesscount()
    }
    get BTParamName()
    {
        return this.btparamname()
    }
    get TextVisibleScale()
    {
        return this.textvisiblescale()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsSheriffAnomaly(t, i)
    {
        return (i || new SheriffAnomaly).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    questionid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    criminalid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditiongroupid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetUnlockmarkidsAt(t)
    {
        return this.unlockmarkids(t)
    }
    unlockmarkids(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    unlockmarkidsLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockmarkidsArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sheriffzoneid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mainbtid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cluelesscount()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    btparamname(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    textvisiblescale()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.SheriffAnomaly = SheriffAnomaly;
//# sourceMappingURL=SheriffAnomaly.js.map
