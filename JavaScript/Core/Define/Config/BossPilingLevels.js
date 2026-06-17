"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingLevels = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class BossPilingLevels {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get ActivityId() {
        return this.activityid()
    }
    get InstIds() {
        return GameUtils_1.GameUtils.ConvertToArray(this.instidsLength(), this.instids, this)
    }
    get RareBuffGroup() {
        return GameUtils_1.GameUtils.ConvertToArray(this.rarebuffgroupLength(), this.rarebuffgroup, this)
    }
    get BuffGroup() {
        return GameUtils_1.GameUtils.ConvertToArray(this.buffgroupLength(), this.buffgroup, this)
    }
    get BuffShow() {
        return GameUtils_1.GameUtils.ConvertToArray(this.buffshowLength(), this.buffshow, this)
    }
    get RecommendFetter() {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendfetterLength(), this.recommendfetter, this)
    }
    get RecommendLevel() {
        return this.recommendlevel()
    }
    get Achievement() {
        return GameUtils_1.GameUtils.ConvertToArray(this.achievementLength(), this.achievement, this)
    }
    get LevelName() {
        return this.levelname()
    }
    get Bg() {
        return this.bg()
    }
    get ToggleLock() {
        return this.togglelock()
    }
    get ToggleUnlock() {
        return this.toggleunlock()
    }
    get TaskIndexTex() {
        return this.taskindextex()
    }
    get LevelMechanism1() {
        return this.levelmechanism1()
    }
    get LevelMechanism2() {
        return this.levelmechanism2()
    }
    get LevelMonsterDesc1() {
        return this.levelmonsterdesc1()
    }
    get LevelDesc1() {
        return this.leveldesc1()
    }
    get LevelMonsterDesc2() {
        return this.levelmonsterdesc2()
    }
    get LevelDesc2() {
        return this.leveldesc2()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsBossPilingLevels(t, s) {
        return (s || new BossPilingLevels)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInstidsAt(t) {
        return this.instids(t)
    }
    instids(t) {
        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    instidsLength() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    instidsArray() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRarebuffgroupAt(t) {
        return this.rarebuffgroup(t)
    }
    rarebuffgroup(t) {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    rarebuffgroupLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rarebuffgroupArray() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBuffgroupAt(t) {
        return this.buffgroup(t)
    }
    buffgroup(t) {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    buffgroupLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    buffgroupArray() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetBuffshowAt(t) {
        return this.buffshow(t)
    }
    buffshow(t) {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    buffshowLength() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    buffshowArray() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendfetterAt(t) {
        return this.recommendfetter(t)
    }
    recommendfetter(t) {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    recommendfetterLength() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendfetterArray() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    recommendlevel() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAchievementAt(t) {
        return this.achievement(t)
    }
    achievement(t) {
        var s = this.J7.__offset(this.z7, 20);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    achievementLength() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    achievementArray() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    levelname(t) {
        var s = this.J7.__offset(this.z7, 22),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    bg(t) {
        var s = this.J7.__offset(this.z7, 24),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    togglelock(t) {
        var s = this.J7.__offset(this.z7, 26),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    toggleunlock(t) {
        var s = this.J7.__offset(this.z7, 28),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    taskindextex(t) {
        var s = this.J7.__offset(this.z7, 30),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    levelmechanism1(t) {
        var s = this.J7.__offset(this.z7, 32),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    levelmechanism2(t) {
        var s = this.J7.__offset(this.z7, 34),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    levelmonsterdesc1(t) {
        var s = this.J7.__offset(this.z7, 36),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    leveldesc1(t) {
        var s = this.J7.__offset(this.z7, 38),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    levelmonsterdesc2(t) {
        var s = this.J7.__offset(this.z7, 40),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    leveldesc2(t) {
        var s = this.J7.__offset(this.z7, 42),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
}
exports.BossPilingLevels = BossPilingLevels;
//# sourceMappingURL=BossPilingLevels.js.map
