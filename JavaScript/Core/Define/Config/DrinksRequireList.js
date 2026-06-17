"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DrinksRequireList = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DrinksRequireList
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
    get RoleId()
    {

        return this.roleid()
    }
    get ScoreMax()
    {

        return this.scoremax()
    }
    get FlavorRequire()
    {

        return this.flavorrequire()
    }
    get DrinkNeedV2()
    {

        return this.drinkneedv2()
    }
    get DrinkNeedKey()
    {

        return this.drinkneedkey()
    }
    get DrinkLikePoint()
    {

        return this.drinklikepoint()
    }
    get BatchingNeedV2()
    {

        return this.batchingneedv2()
    }
    get BatchingNeedKey()
    {

        return this.batchingneedkey()
    }
    get BatchingLikePoint()
    {

        return this.batchinglikepoint()
    }
    get OrnamentNeedV2()
    {

        return this.ornamentneedv2()
    }
    get OrnamentNeedKey()
    {

        return this.ornamentneedkey()
    }
    get OrnaLike()
    {

        return this.ornalike()
    }
    get Reward()
    {

        return this.reward()
    }
    get RoleLikeSetting()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rolelikesettingLength(); this.rolelikesetting, this)
    }
    get ScriptName()
    {

        return this.scriptname()
    }
    get ScriptId()
    {

        return this.scriptid()
    }
    get ScriptStateId()
    {

        return this.scriptstateid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDrinksRequireList(t, i)
    {

        return (i || new DrinksRequireList).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scoremax()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    flavorrequire()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    drinkneedv2()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    drinkneedkey(t)
    {

        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    drinklikepoint()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    batchingneedv2()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    batchingneedkey(t)
    {

        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    batchinglikepoint()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ornamentneedv2()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ornamentneedkey(t)
    {

        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    ornalike()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    reward()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRolelikesettingAt(t)
    {

        return this.rolelikesetting(t)
    }
    rolelikesetting(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rolelikesettingLength()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rolelikesettingArray()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    scriptname(t)
    {

        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    scriptid()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    scriptstateid()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DrinksRequireList = DrinksRequireList;
//# sourceMappingURL=DrinksRequireList.js.map
