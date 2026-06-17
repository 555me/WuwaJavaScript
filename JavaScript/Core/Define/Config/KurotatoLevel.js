"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoLevel = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class KurotatoLevel {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get ActivityId() {
        return this.activityid()
    }
    get Difficulty() {
        return this.difficulty()
    }
    get SecondGroup() {
        return this.secondgroup()
    }
    get InstId() {
        return this.instid()
    }
    get LevelGroup() {
        return this.levelgroup()
    }
    get SortId() {
        return this.sortid()
    }
    get PerId() {
        return this.perid()
    }
    get Characters() {
        return GameUtils_1.GameUtils.ConvertToArray(this.charactersLength(), this.characters, this)
    }
    get RecommendCharacters() {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendcharactersLength(), this.recommendcharacters,
            this)
    }
    get SaveWaveIds() {
        return GameUtils_1.GameUtils.ConvertToArray(this.savewaveidsLength(), this.savewaveids, this)
    }
    get TargetWaveIds() {
        return GameUtils_1.GameUtils.ConvertToArray(this.targetwaveidsLength(), this.targetwaveids, this)
    }
    get UnlockCharacters() {
        return GameUtils_1.GameUtils.ConvertToArray(this.unlockcharactersLength(), this.unlockcharacters, this)
    }
    get UnLockedItems() {
        return GameUtils_1.GameUtils.ConvertToArray(this.unlockeditemsLength(), this.unlockeditems, this)
    }
    get UnLockedWeapons() {
        return GameUtils_1.GameUtils.ConvertToArray(this.unlockedweaponsLength(), this.unlockedweapons, this)
    }
    get Icon() {
        return this.icon()
    }
    get Name() {
        return this.name()
    }
    get Picture() {
        return this.picture()
    }
    get Number() {
        return this.number()
    }
    get SpawnPoints() {
        return GameUtils_1.GameUtils.ConvertToArray(this.spawnpointsLength(), this.spawnpoints, this)
    }
    get LevelRange() {
        return this.levelrange()
    }
    get DetailDesc() {
        return this.detaildesc()
    }
    get DetailDescParams() {
        return GameUtils_1.GameUtils.ConvertToArray(this.detaildescparamsLength(), this.detaildescparams, this)
    }
    get TargetDesc() {
        return GameUtils_1.GameUtils.ConvertToArray(this.targetdescLength(), this.targetdesc, this)
    }
    get TotalWave() {
        return this.totalwave()
    }
    get BoundCenter() {
        return GameUtils_1.GameUtils.ConvertToArray(this.boundcenterLength(), this.boundcenter, this)
    }
    get BoundRadius() {
        return this.boundradius()
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsKurotatoLevel(t, s) {
        return (s || new KurotatoLevel)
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
    difficulty() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    secondgroup() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelgroup() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    sortid() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    perid() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetCharactersAt(t) {
        return this.characters(t)
    }
    characters(t) {
        var s = this.J7.__offset(this.z7, 20);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    charactersLength() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    charactersArray() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRecommendcharactersAt(t) {
        return this.recommendcharacters(t)
    }
    recommendcharacters(t) {
        var s = this.J7.__offset(this.z7, 22);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    recommendcharactersLength() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendcharactersArray() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSavewaveidsAt(t) {
        return this.savewaveids(t)
    }
    savewaveids(t) {
        var s = this.J7.__offset(this.z7, 24);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    savewaveidsLength() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    savewaveidsArray() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetTargetwaveidsAt(t) {
        return this.targetwaveids(t)
    }
    targetwaveids(t) {
        var s = this.J7.__offset(this.z7, 26);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    targetwaveidsLength() {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    targetwaveidsArray() {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUnlockcharactersAt(t) {
        return this.unlockcharacters(t)
    }
    unlockcharacters(t) {
        var s = this.J7.__offset(this.z7, 28);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    unlockcharactersLength() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockcharactersArray() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUnlockeditemsAt(t) {
        return this.unlockeditems(t)
    }
    unlockeditems(t) {
        var s = this.J7.__offset(this.z7, 30);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    unlockeditemsLength() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockeditemsArray() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUnlockedweaponsAt(t) {
        return this.unlockedweapons(t)
    }
    unlockedweapons(t) {
        var s = this.J7.__offset(this.z7, 32);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    unlockedweaponsLength() {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unlockedweaponsArray() {
        var t = this.J7.__offset(this.z7, 32);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    icon(t) {
        var s = this.J7.__offset(this.z7, 34),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    name(t) {
        var s = this.J7.__offset(this.z7, 36),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    picture(t) {
        var s = this.J7.__offset(this.z7, 38),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    number(t) {
        var s = this.J7.__offset(this.z7, 40),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetSpawnpointsAt(t) {
        return this.spawnpoints(t)
    }
    spawnpoints(t) {
        var s = this.J7.__offset(this.z7, 42);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    spawnpointsLength() {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    spawnpointsArray() {
        var t = this.J7.__offset(this.z7, 42);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    levelrange(t) {
        var s = this.J7.__offset(this.z7, 44),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    detaildesc(t) {
        var s = this.J7.__offset(this.z7, 46),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetDetaildescparamsAt(t) {
        return this.detaildescparams(t)
    }
    detaildescparams(t, s) {
        var i = this.J7.__offset(this.z7, 48),
            i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    detaildescparamsLength() {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetTargetdescAt(t) {
        return this.targetdesc(t)
    }
    targetdesc(t, s) {
        var i = this.J7.__offset(this.z7, 50),
            i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    targetdescLength() {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    totalwave() {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetBoundcenterAt(t) {
        return this.boundcenter(t)
    }
    boundcenter(t) {
        var s = this.J7.__offset(this.z7, 54);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    boundcenterLength() {
        var t = this.J7.__offset(this.z7, 54);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    boundcenterArray() {
        var t = this.J7.__offset(this.z7, 54);
        return t ? new Float32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    boundradius() {
        var t = this.J7.__offset(this.z7, 56);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
}
exports.KurotatoLevel = KurotatoLevel;
//# sourceMappingURL=KurotatoLevel.js.map
