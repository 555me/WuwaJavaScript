"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AreaTerminal = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AreaTerminal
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
    get Country()
    {
        return this.country()
    }
    get Name()
    {
        return this.name()
    }
    get TagName()
    {
        return this.tagname()
    }
    get Desc()
    {
        return this.desc()
    }
    get Icon()
    {
        return this.icon()
    }
    get TexBgLock()
    {
        return this.texbglock()
    }
    get TexBg()
    {
        return this.texbg()
    }
    get SortId()
    {
        return this.sortid()
    }
    get GroupId()
    {
        return this.groupid()
    }
    get Area()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.areaLength(); this.area, this)
    }
    get AreaForbiddenTips()
    {
        return this.areaforbiddentips()
    }
    get AreaMapGroup()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.areamapgroupLength(); this.areamapgroup, this)
    }
    get UnlockButtonText()
    {
        return this.unlockbuttontext()
    }
    get GamePlayType()
    {
        return this.gameplaytype()
    }
    get GamePlayId()
    {
        return this.gameplayid()
    }
    get RewardPreview()
    {
        return this.rewardpreview()
    }
    get GamePlayHints()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.gameplayhintsLength(); this.gameplayhints, this)
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsAreaTerminal(t, i)
    {
        return (i || new AreaTerminal).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    country()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    tagname(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    icon(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    texbglock(t)
    {
        var i = this.J7.__offset(this.z7, 16);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    texbg(t)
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
    groupid()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAreaAt(t)
    {
        return this.area(t)
    }
    area(t)
    {
        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    areaLength()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    areaArray()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    areaforbiddentips(t)
    {
        var i = this.J7.__offset(this.z7, 26);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetAreamapgroupAt(t)
    {
        return this.areamapgroup(t)
    }
    areamapgroup(t)
    {
        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    areamapgroupLength()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    areamapgroupArray()
    {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    unlockbuttontext(t)
    {
        var i = this.J7.__offset(this.z7, 30);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    gameplaytype()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    gameplayid()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewardpreview()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetGameplayhintsAt(t)
    {
        return this.gameplayhints(t)
    }
    gameplayhints(t, i)
    {
        var s = this.J7.__offset(this.z7, 38);
        s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    gameplayhintsLength()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.AreaTerminal = AreaTerminal;
//# sourceMappingURL=AreaTerminal.js.map
