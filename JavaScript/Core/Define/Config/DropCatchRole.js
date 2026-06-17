"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchRole = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class DropCatchRole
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
    get MoveSpeed()
    {

        return this.movespeed()
    }
    get EnergyGetRate()
    {

        return this.energygetrate()
    }
    get EnergySelfRecover()
    {

        return this.energyselfrecover()
    }
    get MaxEnergy()
    {

        return this.maxenergy()
    }
    get RoleSize()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rolesizeLength(); this.rolesize, this)
    }
    get RoleSizeBiasNew()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rolesizebiasnewLength(); this.rolesizebiasnew, this)
    }
    get RoleSizeBias()
    {

        return this.rolesizebias()
    }
    get BowlSize()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bowlsizeLength(); this.bowlsize, this)
    }
    get BowlSizeBiasNew()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bowlsizebiasnewLength(); this.bowlsizebiasnew, this)
    }
    get BowlSizeBias()
    {

        return this.bowlsizebias()
    }
    get BowlSpineScaleX()
    {

        return this.bowlspinescalex()
    }
    get Name()
    {

        return this.name()
    }
    get Desc()
    {

        return this.desc()
    }
    get SkillReduceEnergy()
    {

        return this.skillreduceenergy()
    }
    get SkillReduceEnergyRateInterval()
    {

        return this.skillreduceenergyrateinterval()
    }
    get SkillReduceEnergyRate()
    {

        return this.skillreduceenergyrate()
    }
    get ReceiveRange()
    {

        return this.receiverange()
    }
    get GuideMoveSpeed()
    {

        return this.guidemovespeed()
    }
    get GuideEnergyGetRate()
    {

        return this.guideenergygetrate()
    }
    get SilhouettePath()
    {

        return this.silhouettepath()
    }
    get RoleTexturePath()
    {

        return this.roletexturepath()
    }
    get SpineAtlasPath()
    {

        return this.spineatlaspath()
    }
    get SpineSkeletonDataPath()
    {

        return this.spineskeletondatapath()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsDropCatchRole(t, e)
    {

        return (e || new DropCatchRole).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    movespeed()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    energygetrate()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    energyselfrecover()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    maxenergy()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    GetRolesizeAt(t)
    {

        return this.rolesize(t)
    }
    rolesize(t)
    {

        var e = this.J7.__offset(this.z7, 14);
        return e ? this.J7.readFloat32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    rolesizeLength()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rolesizeArray()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRolesizebiasnewAt(t)
    {

        return this.rolesizebiasnew(t)
    }
    rolesizebiasnew(t)
    {

        var e = this.J7.__offset(this.z7, 16);
        return e ? this.J7.readFloat32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    rolesizebiasnewLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rolesizebiasnewArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    rolesizebias()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    GetBowlsizeAt(t)
    {

        return this.bowlsize(t)
    }
    bowlsize(t)
    {

        var e = this.J7.__offset(this.z7, 20);
        return e ? this.J7.readFloat32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    bowlsizeLength()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bowlsizeArray()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBowlsizebiasnewAt(t)
    {

        return this.bowlsizebiasnew(t)
    }
    bowlsizebiasnew(t)
    {

        var e = this.J7.__offset(this.z7, 22);
        return e ? this.J7.readFloat32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    bowlsizebiasnewLength()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bowlsizebiasnewArray()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    bowlsizebias()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    bowlspinescalex()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    name(t)
    {

        var e = this.J7.__offset(this.z7, 28);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    desc(t)
    {

        var e = this.J7.__offset(this.z7, 30);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    skillreduceenergy()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    skillreduceenergyrateinterval()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    skillreduceenergyrate()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    receiverange()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    guidemovespeed()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    guideenergygetrate()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    silhouettepath(t)
    {

        var e = this.J7.__offset(this.z7, 44);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    roletexturepath(t)
    {

        var e = this.J7.__offset(this.z7, 46);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    spineatlaspath(t)
    {

        var e = this.J7.__offset(this.z7, 48);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    spineskeletondatapath(t)
    {

        var e = this.J7.__offset(this.z7, 50);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.DropCatchRole = DropCatchRole;
//# sourceMappingURL=DropCatchRole.js.map
