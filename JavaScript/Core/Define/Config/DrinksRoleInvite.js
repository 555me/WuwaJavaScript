"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DrinksRoleInvite = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DrinksRoleInvite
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
    get EntityId()
    {

        return this.entityid()
    }
    get UnlockLevelConfigId()
    {

        return this.unlocklevelconfigid()
    }
    get LockTxt()
    {

        return this.locktxt()
    }
    get FirstAward()
    {

        return this.firstaward()
    }
    get DrinksFavor()
    {

        return this.drinksfavor()
    }
    get DrinksFavorBatching()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.drinksfavorbatchingLength(); this.drinksfavorbatching, this)
    }
    get DrinksFavorOrnament()
    {

        return this.drinksfavorornament()
    }
    get DrinksLock()
    {

        return this.drinkslock()
    }
    get DrinksUnlock()
    {

        return this.drinksunlock()
    }
    get CameraId()
    {

        return this.cameraid()
    }
    get DrinkSequence()
    {

        return this.drinksequence()
    }
    get AfterTalk()
    {

        return this.aftertalk()
    }
    get AfterTalkStateId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.aftertalkstateidLength(); this.aftertalkstateid, this)
    }
    get CupMesh()
    {

        return this.cupmesh()
    }
    get CupZOffset()
    {

        return this.cupzoffset()
    }
    get OrnamentCamera()
    {

        return this.ornamentcamera()
    }
    get FlowRotation()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.flowrotationLength(); this.flowrotation, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDrinksRoleInvite(t, i)
    {

        return (i || new DrinksRoleInvite).__init(t.readInt32(t.position()) + t.position(), t)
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
    entityid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlocklevelconfigid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    locktxt(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    firstaward()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    drinksfavor()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDrinksfavorbatchingAt(t)
    {

        return this.drinksfavorbatching(t)
    }
    drinksfavorbatching(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    drinksfavorbatchingLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    drinksfavorbatchingArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    drinksfavorornament()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    drinkslock(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    drinksunlock(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    cameraid()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    drinksequence(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    aftertalk(t)
    {

        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetAftertalkstateidAt(t)
    {

        return this.aftertalkstateid(t)
    }
    aftertalkstateid(t)
    {

        var i = this.J7.__offset(this.z7, 32);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    aftertalkstateidLength()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    aftertalkstateidArray()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    cupmesh(t)
    {

        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    cupzoffset()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ornamentcamera(t)
    {

        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetFlowrotationAt(t)
    {

        return this.flowrotation(t)
    }
    flowrotation(t)
    {

        var i = this.J7.__offset(this.z7, 40);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    flowrotationLength()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    flowrotationArray()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.DrinksRoleInvite = DrinksRoleInvite;
//# sourceMappingURL=DrinksRoleInvite.js.map
