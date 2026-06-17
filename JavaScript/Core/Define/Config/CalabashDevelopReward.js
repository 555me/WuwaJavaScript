"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CalabashDevelopReward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class CalabashDevelopReward
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get MonsterId()
    {

        return this.monsterid()
    }
    get InteractAreaId()
    {

        return this.interactareaid()
    }
    get DevelopCondition()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.developconditionLength(); this.developcondition, this)
    }
    get MonsterInfoId()
    {

        return this.monsterinfoid()
    }
    get AllExp()
    {

        return this.allexp()
    }
    get SortId()
    {

        return this.sortid()
    }
    get MonsterProbeId()
    {

        return this.monsterprobeid()
    }
    get HandBookBp()
    {

        return this.handbookbp()
    }
    get MonsterBodyType()
    {

        return this.monsterbodytype()
    }
    get HandBookCamera()
    {

        return this.handbookcamera()
    }
    get MonsterNumber()
    {

        return this.monsternumber()
    }
    get InteractionRadius()
    {

        return this.interactionradius()
    }
    get IsShow()
    {

        return this.isshow()
    }
    get AllowVision()
    {

        return this.allowvision()
    }
    get IsWorldInteractable()
    {

        return this.isworldinteractable()
    }
    get SpecialSkillName()
    {

        return this.specialskillname()
    }
    get SpecialSkillDescription()
    {

        return this.specialskilldescription()
    }
    get SpecialSkillPicturePath()
    {

        return this.specialskillpicturepath()
    }
    get VisionCoolDown()
    {

        return this.visioncooldown()
    }
    get InteractAreaList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.interactarealistLength(); this.interactarealist, this)
    }
    get ItemAccess()
    {

        return this.itemaccess()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsCalabashDevelopReward(t, i)
    {

        return (i || new CalabashDevelopReward).__init(t.readInt32(t.position()) + t.position(), t)
    }
    monsterid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    interactareaid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDevelopconditionAt(t)
    {

        return this.developcondition(t)
    }
    developcondition(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    developconditionLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    developconditionArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    monsterinfoid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    allexp()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    monsterprobeid()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    handbookbp(t)
    {

        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    monsterbodytype()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    handbookcamera(t)
    {

        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    monsternumber(t)
    {

        var i = this.J7.__offset(this.z7, 24);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    interactionradius()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isshow()
    {

        var t = this.J7.__offset(this.z7, 28);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    allowvision()
    {

        var t = this.J7.__offset(this.z7, 30);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    isworldinteractable()
    {

        var t = this.J7.__offset(this.z7, 32);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    specialskillname(t)
    {

        var i = this.J7.__offset(this.z7, 34);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    specialskilldescription(t)
    {

        var i = this.J7.__offset(this.z7, 36);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    specialskillpicturepath(t)
    {

        var i = this.J7.__offset(this.z7, 38);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    visioncooldown()
    {

        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInteractarealistAt(t)
    {

        return this.interactarealist(t)
    }
    interactarealist(t)
    {

        var i = this.J7.__offset(this.z7, 42);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    interactarealistLength()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    interactarealistArray()
    {

        var t = this.J7.__offset(this.z7, 42);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    itemaccess()
    {

        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.CalabashDevelopReward = CalabashDevelopReward;
//# sourceMappingURL=CalabashDevelopReward.js.map
