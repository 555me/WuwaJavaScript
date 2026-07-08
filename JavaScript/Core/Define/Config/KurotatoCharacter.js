"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoCharacter = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoCharacter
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
    get BasicProperty()
    {
        return this.basicproperty()
    }
    get TemplateId()
    {
        return this.templateid()
    }
    get UnlockConditionId()
    {
        return this.unlockconditionid()
    }
    get InitItemIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.inititemidsLength(); this.inititemids, this)
    }
    get InitWeaponIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.initweaponidsLength(); this.initweaponids, this)
    }
    get Name()
    {
        return this.name()
    }
    get SortId()
    {
        return this.sortid()
    }
    get Desc()
    {
        return this.desc()
    }
    get DescParams()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.descparamsLength(); this.descparams, this)
    }
    get Icon()
    {
        return this.icon()
    }
    get RelatedCharacterId()
    {
        return this.relatedcharacterid()
    }
    get TrialRole()
    {
        return this.trialrole()
    }
    get Type()
    {
        return this.type()
    }
    get ExcludedTags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.excludedtagsLength(); this.excludedtags, this)
    }
    get RecommendedTags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendedtagsLength(); this.recommendedtags, this)
    }
    get ExcludedRecommendWeaponIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.excludedrecommendweaponidsLength(); this.excludedrecommendweaponids, this)
    }
    get ExcludedRecommendItemIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.excludedrecommenditemidsLength(); this.excludedrecommenditemids, this)
    }
    get SimpleCombatSubtypeId()
    {
        return this.simplecombatsubtypeid()
    }
    get InitBuffs()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.initbuffsLength(); this.initbuffs, this)
    }
    get MainProperty()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.mainpropertyLength(); this.mainproperty, this)
    }
    get JumpLevelId()
    {
        return this.jumplevelid()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsKurotatoCharacter(t, i)
    {
        return (i || new KurotatoCharacter).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 3401
    }
    basicproperty()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    templateid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditionid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInititemidsAt(t)
    {
        return this.inititemids(t)
    }
    inititemids(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    inititemidsLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    inititemidsArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetInitweaponidsAt(t)
    {
        return this.initweaponids(t)
    }
    initweaponids(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    initweaponidsLength()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initweaponidsArray()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    sortid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 22);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetDescparamsAt(t)
    {
        return this.descparams(t)
    }
    descparams(t, i)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    descparamsLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    relatedcharacterid()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    trialrole()
    {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetExcludedtagsAt(t)
    {
        return this.excludedtags(t)
    }
    excludedtags(t, i)
    {
        var s = this.J7.__offset(this.z7, 34);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    excludedtagsLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetRecommendedtagsAt(t)
    {
        return this.recommendedtags(t)
    }
    recommendedtags(t, i)
    {
        var s = this.J7.__offset(this.z7, 36);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    recommendedtagsLength()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetExcludedrecommendweaponidsAt(t)
    {
        return this.excludedrecommendweaponids(t)
    }
    excludedrecommendweaponids(t)
    {
        var i = this.J7.__offset(this.z7, 38);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    excludedrecommendweaponidsLength()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    excludedrecommendweaponidsArray()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetExcludedrecommenditemidsAt(t)
    {
        return this.excludedrecommenditemids(t)
    }
    excludedrecommenditemids(t)
    {
        var i = this.J7.__offset(this.z7, 40);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    excludedrecommenditemidsLength()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    excludedrecommenditemidsArray()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    simplecombatsubtypeid()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInitbuffsAt(t)
    {
        return this.initbuffs(t)
    }
    initbuffs(t)
    {
        var i = this.J7.__offset(this.z7, 44);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    initbuffsLength()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initbuffsArray()
    {
        var t = this.J7.__offset(this.z7, 44);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetMainpropertyAt(t)
    {
        return this.mainproperty(t)
    }
    mainproperty(t)
    {
        var i = this.J7.__offset(this.z7, 46);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    mainpropertyLength()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mainpropertyArray()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    jumplevelid()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.KurotatoCharacter = KurotatoCharacter;
//# sourceMappingURL=KurotatoCharacter.js.map
