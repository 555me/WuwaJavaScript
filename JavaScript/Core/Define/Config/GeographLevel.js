"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GeographLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntVector2D_1 = require("./SubType/IntVector2D");
class GeographLevel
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
    get Title()
    {
        return this.title()
    }
    get Description()
    {
        return this.description()
    }
    get Message()
    {
        return this.message()
    }
    get Dialogue()
    {
        return this.dialogue()
    }
    get Chapter()
    {
        return this.chapter()
    }
    get UnLockDay()
    {
        return this.unlockday()
    }
    get Difficulty()
    {
        return this.difficulty()
    }
    get RewardDrop()
    {
        return this.rewarddrop()
    }
    get MapId()
    {
        return this.mapid()
    }
    get HintUnlockGuessCounts()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.hintunlockguesscountsLength(); this.hintunlockguesscounts, this)
    }
    get TargetPhotoAssetPath()
    {
        return this.targetphotoassetpath()
    }
    get TargetThumbnailPath()
    {
        return this.targetthumbnailpath()
    }
    get HintPhotoRects()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.hintphotorectsLength(); this.hintphotorects, this)
    }
    get HintBubbleScales()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.hintbubblescalesLength(); this.hintbubblescales, this)
    }
    get CrosshairMoveBox()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.crosshairmoveboxLength(); this.crosshairmovebox, this)
    }
    get MapZoomMin()
    {
        return this.mapzoommin()
    }
    get MapZoomMax()
    {
        return this.mapzoommax()
    }
    get TargetPhotoYaw()
    {
        return this.targetphotoyaw()
    }
    get DefaultOpenPoint()
    {
        return this.defaultopenpoint()
    }
    get HIntCircleFrequency()
    {
        return this.hintcirclefrequency()
    }
    get Center()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.centerLength(); this.center, this)
    }
    get Radius()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.radiusLength(); this.radius, this)
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsGeographLevel(t, s)
    {
        return (s || new GeographLevel).__init(t.readInt32(t.position()) + t.position(), t)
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
    title(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    description(t)
    {
        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    message(t)
    {
        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    dialogue(t)
    {
        var s = this.J7.__offset(this.z7, 14);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    chapter()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockday()
    {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    difficulty()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rewarddrop()
    {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid()
    {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetHintunlockguesscountsAt(t)
    {
        return this.hintunlockguesscounts(t)
    }
    hintunlockguesscounts(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    hintunlockguesscountsLength()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    hintunlockguesscountsArray()
    {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    targetphotoassetpath(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    targetthumbnailpath(t)
    {
        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetHintphotorectsAt(t, s)
    {
        return this.hintphotorects(t)
    }
    hintphotorects(t, s)
    {
        var i = this.J7.__offset(this.z7, 32);
        return i ? (s || new IntVector2D_1.IntVector2D).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    hintphotorectsLength()
    {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetHintbubblescalesAt(t)
    {
        return this.hintbubblescales(t)
    }
    hintbubblescales(t)
    {
        var s = this.J7.__offset(this.z7, 34);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    hintbubblescalesLength()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    hintbubblescalesArray()
    {
        var t = this.J7.__offset(this.z7, 34);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetCrosshairmoveboxAt(t, s)
    {
        return this.crosshairmovebox(t)
    }
    crosshairmovebox(t, s)
    {
        var i = this.J7.__offset(this.z7, 36);
        return i ? (s || new IntVector2D_1.IntVector2D).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    crosshairmoveboxLength()
    {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    mapzoommin()
    {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    mapzoommax()
    {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    targetphotoyaw()
    {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    defaultopenpoint(t)
    {
        var s = this.J7.__offset(this.z7, 44);
        return s ? (t || new IntVector2D_1.IntVector2D).__init(this.J7.__indirect(this.z7 + s); this.J7) : null
    }
    hintcirclefrequency()
    {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetCenterAt(t, s)
    {
        return this.center(t)
    }
    center(t, s)
    {
        var i = this.J7.__offset(this.z7, 48);
        return i ? (s || new IntVector2D_1.IntVector2D).__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t); this.J7) : null
    }
    centerLength()
    {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetRadiusAt(t)
    {
        return this.radius(t)
    }
    radius(t)
    {
        var s = this.J7.__offset(this.z7, 50);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    radiusLength()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    radiusArray()
    {
        var t = this.J7.__offset(this.z7, 50);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.GeographLevel = GeographLevel;
//# sourceMappingURL=GeographLevel.js.map
