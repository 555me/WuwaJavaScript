"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewPlayerSupportActivityV2 = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class NewPlayerSupportActivityV2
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
    get ContinueDays()
    {
        return this.continuedays()
    }
    get LivenessContinueDays()
    {
        return this.livenesscontinuedays()
    }
    get LivenessBonusItemId()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.livenessbonusitemidLength(); this.livenessbonusitemid, this)
    }
    get LivenessTimes()
    {
        return this.livenesstimes()
    }
    get PayGifts()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.paygiftsLength(); this.paygifts, this)
    }
    get PayGiftsContinueDays()
    {
        return this.paygiftscontinuedays()
    }
    get GachaIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.gachaidsLength(); this.gachaids, this)
    }
    get GachaContinueDays()
    {
        return this.gachacontinuedays()
    }
    get WeekCardContinueDays()
    {
        return this.weekcardcontinuedays()
    }
    get WeekCardIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.weekcardidsLength(); this.weekcardids, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsNewPlayerSupportActivityV2(t, s)
    {
        return (s || new NewPlayerSupportActivityV2).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    continuedays()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    livenesscontinuedays()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetLivenessbonusitemidAt(t)
    {
        return this.livenessbonusitemid(t)
    }
    livenessbonusitemid(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    livenessbonusitemidLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    livenessbonusitemidArray()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    livenesstimes()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPaygiftsAt(t)
    {
        return this.paygifts(t)
    }
    paygifts(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    paygiftsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    paygiftsArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    paygiftscontinuedays()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetGachaidsAt(t)
    {
        return this.gachaids(t)
    }
    gachaids(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    gachaidsLength()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    gachaidsArray()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    gachacontinuedays()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weekcardcontinuedays()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWeekcardidsAt(t)
    {
        return this.weekcardids(t)
    }
    weekcardids(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    weekcardidsLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    weekcardidsArray()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.NewPlayerSupportActivityV2 = NewPlayerSupportActivityV2;
//# sourceMappingURL=NewPlayerSupportActivityV2.js.map
