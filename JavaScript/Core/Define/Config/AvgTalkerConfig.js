"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AvgTalkerConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class AvgTalkerConfig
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
    get Name()
    {
        return this.name()
    }
    get IsGroup()
    {
        return this.isgroup()
    }
    get Interjections()
    {
        return this.interjections()
    }
    get SpineAtlas()
    {
        return this.spineatlas()
    }
    get SpineSkeletonData()
    {
        return this.spineskeletondata()
    }
    get SolarSchoolSpineAtlas()
    {
        return this.solarschoolspineatlas()
    }
    get SolarSchoolSpineSkeletonData()
    {
        return this.solarschoolspineskeletondata()
    }
    get SolarSchoolDefaultExpressionId()
    {
        return this.solarschooldefaultexpressionid()
    }
    get SolarSchoolPortraitTexture()
    {
        return this.solarschoolportraittexture()
    }
    get SolarSchoolPortraitTransform()
    {
        return this.solarschoolportraittransform()
    }
    get SolarSchoolHeadIconTransform()
    {
        return this.solarschoolheadicontransform()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsAvgTalkerConfig(t, s)
    {
        return (s || new AvgTalkerConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isgroup()
    {
        var t = this.J7.__offset(this.z7, 8);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    interjections(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineatlas(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    spineskeletondata(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    solarschoolspineatlas(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    solarschoolspineskeletondata(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    solarschooldefaultexpressionid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    solarschoolportraittexture(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    solarschoolportraittransform(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    solarschoolheadicontransform(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.AvgTalkerConfig = AvgTalkerConfig;
//# sourceMappingURL=AvgTalkerConfig.js.map
