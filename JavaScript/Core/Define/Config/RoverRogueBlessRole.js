"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueBlessRole = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
DicIntInt_1 = require("./SubType/DicIntInt");
class RoverRogueBlessRole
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
    get UnlockInsId()
    {
        return this.unlockinsid()
    }
    get ActivityId()
    {
        return this.activityid()
    }
    get BlessRoleWeightChange()
    {
        return GameUtils_1.GameUtils.ConvertToMap(this.blessroleweightchangeLength(); this.blessroleweightchangeKey; this.blessroleweightchangeValue, this)
    }
    blessroleweightchangeKey(t)
    {
        return this.blessroleweightchange(t)?.key()
    }
    blessroleweightchangeValue(t)
    {
        return this.blessroleweightchange(t)?.value()
    }
    get BaseWeight()
    {
        return this.baseweight()
    }
    get BlessRoleName()
    {
        return this.blessrolename()
    }
    get UnlockDesc()
    {
        return this.unlockdesc()
    }
    get SortId()
    {
        return this.sortid()
    }
    get EnableRoleType()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.enableroletypeLength(); this.enableroletype, this)
    }
    get RoleIcon()
    {
        return this.roleicon()
    }
    get IconPath()
    {
        return this.iconpath()
    }
    get Stand()
    {
        return this.stand()
    }
    get UnlockStand()
    {
        return this.unlockstand()
    }
    get SkillStand()
    {
        return this.skillstand()
    }
    get SkillDesc()
    {
        return this.skilldesc()
    }
    get EntityId()
    {
        return this.entityid()
    }
    get PortalBallEntityId()
    {
        return this.portalballentityid()
    }
    get BlessSelectDesc()
    {
        return this.blessselectdesc()
    }
    get BlessVoice()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.blessvoiceLength(); this.blessvoice, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRoverRogueBlessRole(t, s)
    {
        return (s || new RoverRogueBlessRole).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockinsid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBlessroleweightchangeAt(t, s)
    {
        return this.blessroleweightchange(t)
    }
    blessroleweightchange(t, s)
    {
        var e = this.J7.__offset(this.z7, 10);
        return e ? (s || new DicIntInt_1.DicIntInt).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    blessroleweightchangeLength()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    baseweight()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 100
    }
    blessrolename(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    unlockdesc(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetEnableroletypeAt(t)
    {
        return this.enableroletype(t)
    }
    enableroletype(t)
    {
        var s = this.J7.__offset(this.z7, 20);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    enableroletypeLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    enableroletypeArray()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    roleicon(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    iconpath(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    stand(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    unlockstand(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    skillstand(t)
    {
        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    skilldesc(t)
    {
        var s = this.J7.__offset(this.z7, 32);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    entityid()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    portalballentityid()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    blessselectdesc(t)
    {
        var s = this.J7.__offset(this.z7, 38);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetBlessvoiceAt(t)
    {
        return this.blessvoice(t)
    }
    blessvoice(t)
    {
        var s = this.J7.__offset(this.z7, 40);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    blessvoiceLength()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    blessvoiceArray()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RoverRogueBlessRole = RoverRogueBlessRole;
//# sourceMappingURL=RoverRogueBlessRole.js.map
