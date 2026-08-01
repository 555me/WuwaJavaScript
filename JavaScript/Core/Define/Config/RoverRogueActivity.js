"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntString_1 = require("./SubType/DicIntString");
class RoverRogueActivity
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
    get InsideCurrencyItemId()
    {
        return this.insidecurrencyitemid()
    }
    get TalentPointItemId()
    {
        return this.talentpointitemid()
    }
    get TokenItemId()
    {
        return this.tokenitemid()
    }
    get ShopId()
    {
        return this.shopid()
    }
    get ShopTokenMax()
    {
        return this.shoptokenmax()
    }
    get ShopRedDotPrice()
    {
        return this.shopreddotprice()
    }
    get BlessRepeatSortId()
    {
        return this.blessrepeatsortid()
    }
    get BaseRefreshBless()
    {
        return this.baserefreshbless()
    }
    get BaseRefreshBlessGroup()
    {
        return this.baserefreshblessgroup()
    }
    get BaseRefreshRoleEnhance()
    {
        return this.baserefreshroleenhance()
    }
    get BaseRefreshShop()
    {
        return this.baserefreshshop()
    }
    get SettleLevel()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.settlelevelLength(); this.settlelevel, this)
    }
    get RoomTypeMonster()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roomtypemonsterLength(); this.roomtypemonster, this)
    }
    get RoomTypeEssence()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roomtypeessenceLength(); this.roomtypeessence, this)
    }
    get RoomTypeBoss()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.roomtypebossLength(); this.roomtypeboss, this)
    }
    get SettleLevelIcon()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.settleleveliconLength(); this.settleleveliconKey; this.settleleveliconValue, this)
    }
    settleleveliconKey(t)
    {
        return this.settlelevelicon(t)?.key()
    }
    settleleveliconValue(t)
    {
        return this.settlelevelicon(t)?.value()
    }
    get SafeguardRoomReward()
    {
        return this.safeguardroomreward()
    }
    get SlotList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.slotlistLength(); this.slotlist, this)
    }
    get SlotEmptyIcon()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.slotemptyiconLength(); this.slotemptyiconKey; this.slotemptyiconValue, this)
    }
    slotemptyiconKey(t)
    {
        return this.slotemptyicon(t)?.key()
    }
    slotemptyiconValue(t)
    {
        return this.slotemptyicon(t)?.value()
    }
    get SlotName()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.slotnameLength(); this.slotnameKey; this.slotnameValue, this)
    }
    slotnameKey(t)
    {
        return this.slotname(t)?.key()
    }
    slotnameValue(t)
    {
        return this.slotname(t)?.value()
    }
    get AttributeList()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.attributelistLength(); this.attributelist, this)
    }
    get BlessRoleInfoShowTime()
    {
        return this.blessroleinfoshowtime()
    }
    get AttributeName()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.attributenameLength(); this.attributenameKey; this.attributenameValue, this)
    }
    attributenameKey(t)
    {
        return this.attributename(t)?.key()
    }
    attributenameValue(t)
    {
        return this.attributename(t)?.value()
    }
    get IgnoreLoseEffectType()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.ignoreloseeffecttypeLength(); this.ignoreloseeffecttype, this)
    }
    get TaskCoreReward()
    {
        return this.taskcorereward()
    }
    get ReviveBuffIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.revivebuffidsLength(); this.revivebuffids, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoverRogueActivity(t, s)
    {
        return (s || new RoverRogueActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    insidecurrencyitemid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    talentpointitemid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    tokenitemid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shoptokenmax()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopreddotprice()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    blessrepeatsortid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    baserefreshbless()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    baserefreshblessgroup()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    baserefreshroleenhance()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    baserefreshshop()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSettlelevelAt(t)
    {
        return this.settlelevel(t)
    }
    settlelevel(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    settlelevelLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    settlelevelArray()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRoomtypemonsterAt(t)
    {
        return this.roomtypemonster(t)
    }
    roomtypemonster(t, s)
    {
        var e = this.J7.__offset(this.z7, 30);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    roomtypemonsterLength()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetRoomtypeessenceAt(t)
    {
        return this.roomtypeessence(t)
    }
    roomtypeessence(t, s)
    {
        var e = this.J7.__offset(this.z7, 32);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    roomtypeessenceLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetRoomtypebossAt(t)
    {
        return this.roomtypeboss(t)
    }
    roomtypeboss(t, s)
    {
        var e = this.J7.__offset(this.z7, 34);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    roomtypebossLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSettleleveliconAt(t, s)
    {
        return this.settlelevelicon(t)
    }
    settlelevelicon(t, s)
    {
        var e = this.J7.__offset(this.z7, 36);
        return e ? (s || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    settleleveliconLength()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    safeguardroomreward()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSlotlistAt(t)
    {
        return this.slotlist(t)
    }
    slotlist(t)
    {
        var s = this.J7.__offset(this.z7, 40);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    slotlistLength()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    slotlistArray()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSlotemptyiconAt(t, s)
    {
        return this.slotemptyicon(t)
    }
    slotemptyicon(t, s)
    {
        var e = this.J7.__offset(this.z7, 42);
        return e ? (s || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    slotemptyiconLength()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetSlotnameAt(t, s)
    {
        return this.slotname(t)
    }
    slotname(t, s)
    {
        var e = this.J7.__offset(this.z7, 44);
        return e ? (s || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    slotnameLength()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetAttributelistAt(t)
    {
        return this.attributelist(t)
    }
    attributelist(t)
    {
        var s = this.J7.__offset(this.z7, 46);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    attributelistLength()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attributelistArray()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    blessroleinfoshowtime()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAttributenameAt(t, s)
    {
        return this.attributename(t)
    }
    attributename(t, s)
    {
        var e = this.J7.__offset(this.z7, 50);
        return e ? (s || new DicIntString_1.DicIntString).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    attributenameLength()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetIgnoreloseeffecttypeAt(t)
    {
        return this.ignoreloseeffecttype(t)
    }
    ignoreloseeffecttype(t, s)
    {
        var e = this.J7.__offset(this.z7, 52);
        e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    ignoreloseeffecttypeLength()
    {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    taskcorereward()
    {
        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRevivebuffidsAt(t)
    {
        return this.revivebuffids(t)
    }
    revivebuffids(t)
    {
        var s = this.J7.__offset(this.z7, 56);
        return s ? this.J7.readFloat64(this.J7.__vector(this.z7 + s) + 8 * t) : 0
    }
    revivebuffidsLength()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    revivebuffidsArray()
    {
        var t = this.J7.__offset(this.z7, 56);
        return t ? new Float64Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RoverRogueActivity = RoverRogueActivity;
//# sourceMappingURL=RoverRogueActivity.js.map
