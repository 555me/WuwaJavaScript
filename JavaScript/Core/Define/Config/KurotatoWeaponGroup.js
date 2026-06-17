"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoWeaponGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoWeaponGroup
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
    get TemplateId()
    {
        return this.templateid()
    }
    get UnlockConditionId()
    {
        return this.unlockconditionid()
    }
    get WeaponBuildIds()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.weaponbuildidsLength(); this.weaponbuildids, this)
    }
    get Name()
    {
        return this.name()
    }
    get IsVisibleInManual()
    {
        return this.isvisibleinmanual()
    }
    get Desc()
    {
        return this.desc()
    }
    get DescParams()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.descparamsLength(); this.descparams, this)
    }
    get BgDesc()
    {
        return this.bgdesc()
    }
    get Icon()
    {
        return this.icon()
    }
    get Tags()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.tagsLength(); this.tags, this)
    }
    get Type()
    {
        return this.type()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsKurotatoWeaponGroup(t, s)
    {
        return (s || new KurotatoWeaponGroup).__init(t.readInt32(t.position()) + t.position(), t)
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
    templateid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockconditionid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetWeaponbuildidsAt(t)
    {
        return this.weaponbuildids(t)
    }
    weaponbuildids(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    weaponbuildidsLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    weaponbuildidsArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isvisibleinmanual()
    {
        var t = this.J7.__offset(this.z7, 16);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    desc(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetDescparamsAt(t)
    {
        return this.descparams(t)
    }
    descparams(t, s)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    descparamsLength()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bgdesc(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    icon(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetTagsAt(t)
    {
        return this.tags(t)
    }
    tags(t, s)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tagsLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    type()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
}
exports.KurotatoWeaponGroup = KurotatoWeaponGroup;
//# sourceMappingURL=KurotatoWeaponGroup.js.map
