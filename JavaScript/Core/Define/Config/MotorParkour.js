"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorParkour = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorParkour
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
    get InstId()
    {

        return this.instid()
    }
    get RewardIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.rewardidsLength(); this.rewardids, this)
    }
    get LevelName()
    {

        return this.levelname()
    }
    get RouteName()
    {

        return this.routename()
    }
    get SmallBgTexture()
    {

        return this.smallbgtexture()
    }
    get SelectedSmallBgTexture()
    {

        return this.selectedsmallbgtexture()
    }
    get RaceTrackTexture()
    {

        return this.racetracktexture()
    }
    get RomanNum()
    {

        return this.romannum()
    }
    get MapTexture()
    {

        return this.maptexture()
    }
    get CenterOffset()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.centeroffsetLength(); this.centeroffset, this)
    }
    get UiOffset()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.uioffsetLength(); this.uioffset, this)
    }
    get MapScale()
    {

        return this.mapscale()
    }
    get SplineId()
    {

        return this.splineid()
    }
    get SplineStartIndex()
    {

        return this.splinestartindex()
    }
    get SplineEndIndex()
    {

        return this.splineendindex()
    }
    get RouteTextureRotation()
    {

        return this.routetexturerotation()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsMotorParkour(t, s)
    {

        return (s || new MotorParkour).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRewardidsAt(t)
    {

        return this.rewardids(t)
    }
    rewardids(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    rewardidsLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rewardidsArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    levelname(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    routename(t)
    {

        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    smallbgtexture(t)
    {

        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    selectedsmallbgtexture(t)
    {

        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    racetracktexture(t)
    {

        var s = this.J7.__offset(this.z7, 20);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    romannum(t)
    {

        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    maptexture(t)
    {

        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetCenteroffsetAt(t)
    {

        return this.centeroffset(t)
    }
    centeroffset(t)
    {

        var s = this.J7.__offset(this.z7, 26);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    centeroffsetLength()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    centeroffsetArray()
    {

        var t = this.J7.__offset(this.z7, 26);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUioffsetAt(t)
    {

        return this.uioffset(t)
    }
    uioffset(t)
    {

        var s = this.J7.__offset(this.z7, 28);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    uioffsetLength()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    uioffsetArray()
    {

        var t = this.J7.__offset(this.z7, 28);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    mapscale()
    {

        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    splineid()
    {

        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    splinestartindex()
    {

        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    splineendindex()
    {

        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    routetexturerotation()
    {

        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorParkour = MotorParkour;
//# sourceMappingURL=MotorParkour.js.map
