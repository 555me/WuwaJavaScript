"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballRoleConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PinballRoleConfig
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
    get SubId()
    {

        return this.subid()
    }
    get ActivityId()
    {

        return this.activityid()
    }
    get InitLevelId()
    {

        return this.initlevelid()
    }
    get GradeUpGroup()
    {

        return this.gradeupgroup()
    }
    get RoleId()
    {

        return this.roleid()
    }
    get QualityId()
    {

        return this.qualityid()
    }
    get AttributesDescription()
    {

        return this.attributesdescription()
    }
    get WeaponType()
    {

        return this.weapontype()
    }
    get InitWeapon()
    {

        return this.initweapon()
    }
    get PersonWeaponType()
    {

        return this.personweapontype()
    }
    get Bd()
    {

        return this.bd()
    }
    get PinballClass()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.pinballclassLength(); this.pinballclass, this)
    }
    get SkillDisplayList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skilldisplaylistLength(); this.skilldisplaylist, this)
    }
    get IsTrail()
    {

        return this.istrail()
    }
    get SpineAtlasPath()
    {

        return this.spineatlaspath()
    }
    get SpineSkeletonDataPath()
    {

        return this.spineskeletondatapath()
    }
    get SmallIcon()
    {

        return this.smallicon()
    }
    get MiddleIcon()
    {

        return this.middleicon()
    }
    get Icon()
    {

        return this.icon()
    }
    get BigIcon()
    {

        return this.bigicon()
    }
    get CircleIcon()
    {

        return this.circleicon()
    }
    get SortId()
    {

        return this.sortid()
    }
    get TemplateId()
    {

        return this.templateid()
    }
    get SimpleCombatSubtypeId()
    {

        return this.simplecombatsubtypeid()
    }
    get FailBubbleTxts()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.failbubbletxtsLength(); this.failbubbletxts, this)
    }
    get RoleSkillIcon()
    {

        return this.roleskillicon()
    }
    get RoleSkillReleaseIcon()
    {

        return this.roleskillreleaseicon()
    }
    get RoleSkillReleaseDesc()
    {

        return this.roleskillreleasedesc()
    }
    get KscEntityId()
    {

        return this.kscentityid()
    }
    get BornBuff()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.bornbuffLength(); this.bornbuff, this)
    }
    get LeaderBuff()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.leaderbuffLength(); this.leaderbuff, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsPinballRoleConfig(t, i)
    {

        return (i || new PinballRoleConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    subid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initlevelid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gradeupgroup()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    qualityid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attributesdescription(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    weapontype()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    initweapon()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    personweapontype()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bd()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPinballclassAt(t)
    {

        return this.pinballclass(t)
    }
    pinballclass(t)
    {

        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    pinballclassLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    pinballclassArray()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSkilldisplaylistAt(t)
    {

        return this.skilldisplaylist(t)
    }
    skilldisplaylist(t)
    {

        var i = this.J7.__offset(this.z7, 30);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    skilldisplaylistLength()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skilldisplaylistArray()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    istrail()
    {

        var t = this.J7.__offset(this.z7, 32);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    spineatlaspath(t)
    {

        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    spineskeletondatapath(t)
    {

        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    smallicon(t)
    {

        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    middleicon(t)
    {

        var i = this.J7.__offset(this.z7, 40);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {

        var i = this.J7.__offset(this.z7, 42);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    bigicon(t)
    {

        var i = this.J7.__offset(this.z7, 44);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    circleicon(t)
    {

        var i = this.J7.__offset(this.z7, 46);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    templateid()
    {

        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplecombatsubtypeid()
    {

        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFailbubbletxtsAt(t)
    {

        return this.failbubbletxts(t)
    }
    failbubbletxts(t, i)
    {

        var s = this.J7.__offset(this.z7, 54);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    failbubbletxtsLength()
    {

        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roleskillicon(t)
    {

        var i = this.J7.__offset(this.z7, 56);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    roleskillreleaseicon(t)
    {

        var i = this.J7.__offset(this.z7, 58);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    roleskillreleasedesc(t)
    {

        var i = this.J7.__offset(this.z7, 60);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    kscentityid()
    {

        var t = this.J7.__offset(this.z7, 62);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBornbuffAt(t)
    {

        return this.bornbuff(t)
    }
    bornbuff(t)
    {

        var i = this.J7.__offset(this.z7, 64);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    bornbuffLength()
    {

        var t = this.J7.__offset(this.z7, 64);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bornbuffArray()
    {

        var t = this.J7.__offset(this.z7, 64);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetLeaderbuffAt(t)
    {

        return this.leaderbuff(t)
    }
    leaderbuff(t)
    {

        var i = this.J7.__offset(this.z7, 66);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    leaderbuffLength()
    {

        var t = this.J7.__offset(this.z7, 66);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    leaderbuffArray()
    {

        var t = this.J7.__offset(this.z7, 66);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.PinballRoleConfig = PinballRoleConfig;
//# sourceMappingURL=PinballRoleConfig.js.map
