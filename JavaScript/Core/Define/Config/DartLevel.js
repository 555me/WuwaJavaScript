"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DartLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DartLevel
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
    get OpponentId()
    {
        return this.opponentid()
    }
    get ModeId()
    {
        return this.modeid()
    }
    get RewardId()
    {
        return this.rewardid()
    }
    get UnlockId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.unlockidLength(); this.unlockid, this)
    }
    get UnlockDesc()
    {
        return this.unlockdesc()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDartLevel(t, i)
    {
        return (i || new DartLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    opponentid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    modeid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetUnlockidAt(t)
    {
        return this.unlockid(t)
    }
    unlockid(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    unlockidLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockidArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    unlockdesc(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.DartLevel = DartLevel;
//# sourceMappingURL=DartLevel.js.map
