"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballActivity = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballActivity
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
    get ActivityId()
    {

        return this.activityid()
    }
    get ShopId()
    {

        return this.shopid()
    }
    get TitleTipId()
    {

        return this.titletipid()
    }
    get RecommendTaskId()
    {

        return this.recommendtaskid()
    }
    get DailyLevelFuncId()
    {

        return this.dailylevelfuncid()
    }
    get RoleFuncId()
    {

        return this.rolefuncid()
    }
    get ShopFuncId()
    {

        return this.shopfuncid()
    }
    get DefaultDailyRandomId()
    {

        return this.defaultdailyrandomid()
    }
    get ExpItemId()
    {

        return this.expitemid()
    }
    get WeaponFragmentId()
    {

        return this.weaponfragmentid()
    }
    get MainAttrShowList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.mainattrshowlistLength(); this.mainattrshowlist, this)
    }
    get AttrShowList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.attrshowlistLength(); this.attrshowlist, this)
    }
    get BattleAttrShowList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.battleattrshowlistLength(); this.battleattrshowlist, this)
    }
    get ForceKickBallTime()
    {

        return this.forcekickballtime()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPinballActivity(t, i)
    {

        return (i || new PinballActivity).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    titletipid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendtaskid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dailylevelfuncid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rolefuncid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopfuncid()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultdailyrandomid()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    expitemid()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weaponfragmentid()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetMainattrshowlistAt(t)
    {

        return this.mainattrshowlist(t)
    }
    mainattrshowlist(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    mainattrshowlistLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mainattrshowlistArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetAttrshowlistAt(t)
    {

        return this.attrshowlist(t)
    }
    attrshowlist(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    attrshowlistLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attrshowlistArray()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBattleattrshowlistAt(t)
    {

        return this.battleattrshowlist(t)
    }
    battleattrshowlist(t)
    {

        var i = this.J7.__offset(this.z7, 30);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    battleattrshowlistLength()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    battleattrshowlistArray()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    forcekickballtime()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PinballActivity = PinballActivity;
//# sourceMappingURL=PinballActivity.js.map
