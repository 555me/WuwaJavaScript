"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseAuxiliary = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TrapDefenseAuxiliary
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
    get Desc()
    {

        return this.desc()
    }
    get DescArgs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descargsLength(); this.descargs, this)
    }
    get DescDetail()
    {

        return this.descdetail()
    }
    get DescDetailArgs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.descdetailargsLength(); this.descdetailargs, this)
    }
    get AuxiliaryType()
    {

        return this.auxiliarytype()
    }
    get SimpleCombatSubtypeId()
    {

        return this.simplecombatsubtypeid()
    }
    get InitBuffs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.initbuffsLength(); this.initbuffs, this)
    }
    get Level()
    {

        return this.level()
    }
    get Branch()
    {

        return this.branch()
    }
    get BranchDesc()
    {

        return this.branchdesc()
    }
    get BranchDescArgs()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.branchdescargsLength(); this.branchdescargs, this)
    }
    get CoolDown()
    {

        return this.cooldown()
    }
    get UpgradeCost()
    {

        return this.upgradecost()
    }
    get ConstructDefaultCost()
    {

        return this.constructdefaultcost()
    }
    get InitSkills()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.initskillsLength(); this.initskills, this)
    }
    get InitProperty()
    {

        return this.initproperty()
    }
    get CDSkill()
    {

        return this.cdskill()
    }
    get CueIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.cueidsLength(); this.cueids, this)
    }
    get CDCueId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.cdcueidLength(); this.cdcueid, this)
    }
    get ReadyCueId()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.readycueidLength(); this.readycueid, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTrapDefenseAuxiliary(t, s)
    {

        return (s || new TrapDefenseAuxiliary).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescargsAt(t)
    {

        return this.descargs(t)
    }
    descargs(t, s)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descargsLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    descdetail(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescdetailargsAt(t)
    {

        return this.descdetailargs(t)
    }
    descdetailargs(t, s)
    {

        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descdetailargsLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    auxiliarytype()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    simplecombatsubtypeid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInitbuffsAt(t)
    {

        return this.initbuffs(t)
    }
    initbuffs(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    initbuffsLength()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initbuffsArray()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    level()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    branch()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    branchdesc(t)
    {

        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetBranchdescargsAt(t)
    {

        return this.branchdescargs(t)
    }
    branchdescargs(t, s)
    {

        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    branchdescargsLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    cooldown()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    upgradecost()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    constructdefaultcost()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInitskillsAt(t)
    {

        return this.initskills(t)
    }
    initskills(t)
    {

        var s = this.J7.__offset(this.z7, 34);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    initskillsLength()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initskillsArray()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    initproperty()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    cdskill()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetCueidsAt(t)
    {

        return this.cueids(t)
    }
    cueids(t)
    {

        var s = this.J7.__offset(this.z7, 40);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    cueidsLength()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    cueidsArray()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetCdcueidAt(t)
    {

        return this.cdcueid(t)
    }
    cdcueid(t)
    {

        var s = this.J7.__offset(this.z7, 42);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    cdcueidLength()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    cdcueidArray()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetReadycueidAt(t)
    {

        return this.readycueid(t)
    }
    readycueid(t)
    {

        var s = this.J7.__offset(this.z7, 44);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    readycueidLength()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    readycueidArray()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.TrapDefenseAuxiliary = TrapDefenseAuxiliary;
//# sourceMappingURL=TrapDefenseAuxiliary.js.map
