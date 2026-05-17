"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OnlineMotorLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class OnlineMotorLevel {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get ActivityId() {
        return this.activityid()
    }
    get InstId() {
        return this.instid()
    }
    get PreLevel() {
        return this.prelevel()
    }
    get OpenDay() {
        return this.openday()
    }
    get LevelTaskIds() {
        return GameUtils_1.GameUtils.ConvertToArray(this.leveltaskidsLength(), this.leveltaskids, this)
    }
    get LevelTitleSprite() {
        return this.leveltitlesprite()
    }
    get LevelRomanSprite() {
        return this.levelromansprite()
    }
    get LevelTitleTexture() {
        return this.leveltitletexture()
    }
    get Name() {
        return this.name()
    }
    get LevelTexture() {
        return this.leveltexture()
    }
    get Difficulty() {
        return this.difficulty()
    }
    get CenterOffset() {
        return GameUtils_1.GameUtils.ConvertToArray(this.centeroffsetLength(), this.centeroffset, this)
    }
    get UiOffset() {
        return GameUtils_1.GameUtils.ConvertToArray(this.uioffsetLength(), this.uioffset, this)
    }
    get MapScale() {
        return this.mapscale()
    }
    get SplineId() {
        return this.splineid()
    }
    get SplineStartIndex() {
        return this.splinestartindex()
    }
    get SplineEndIndex() {
        return this.splineendindex()
    }
    get RouteTextureRotation() {
        return this.routetexturerotation()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsOnlineMotorLevel(t, i) {
        return (i || new OnlineMotorLevel).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    prelevel() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    openday() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetLeveltaskidsAt(t) {
        return this.leveltaskids(t)
    }
    leveltaskids(t) {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    leveltaskidsLength() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    leveltaskidsArray() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    leveltitlesprite(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    levelromansprite(t) {
        var i = this.J7.__offset(this.z7, 18),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    leveltitletexture(t) {
        var i = this.J7.__offset(this.z7, 20),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 22),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    leveltexture(t) {
        var i = this.J7.__offset(this.z7, 24),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    difficulty() {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetCenteroffsetAt(t) {
        return this.centeroffset(t)
    }
    centeroffset(t) {
        var i = this.J7.__offset(this.z7, 28);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    centeroffsetLength() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    centeroffsetArray() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Float32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUioffsetAt(t) {
        return this.uioffset(t)
    }
    uioffset(t) {
        var i = this.J7.__offset(this.z7, 30);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    uioffsetLength() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    uioffsetArray() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? new Float32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    mapscale() {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    splineid() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    splinestartindex() {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    splineendindex() {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    routetexturerotation() {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.OnlineMotorLevel = OnlineMotorLevel;
//# sourceMappingURL=OnlineMotorLevel.js.map