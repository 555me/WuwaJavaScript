"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewTowerWave = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntIntArray_1 = require("./SubType/DicIntIntArray");
class NewTowerWave {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Level() {
        return this.level()
    }
    get Round() {
        return this.round()
    }
    get Wave() {
        return this.wave()
    }
    get IsShowInView() {
        return this.isshowinview()
    }
    get RecommendId() {
        return this.recommendid()
    }
    get KillScore() {
        return this.killscore()
    }
    get MonsterLevel() {
        return this.monsterlevel()
    }
    get DamegaRate() {
        return this.damegarate()
    }
    get MonsterId() {
        return this.monsterid()
    }
    get Icon() {
        return this.icon()
    }
    get Name() {
        return this.name()
    }
    get Desc() {
        return this.desc()
    }
    get SmallIcon() {
        return this.smallicon()
    }
    get BigIcon() {
        return GameUtils_1.GameUtils.ConvertToArray(this.bigiconLength(), this.bigicon, this)
    }
    get TagIdList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.tagidlistLength(), this.tagidlist, this)
    }
    get SmallIconInModeView() {
        return this.smalliconinmodeview()
    }
    get BigIconInModeView() {
        return this.bigiconinmodeview()
    }
    get SmallIconHandBook() {
        return this.smalliconhandbook()
    }
    get MonsterPortrait() {
        return this.monsterportrait()
    }
    get ElementId() {
        return this.elementid()
    }
    get ShowBuffIds() {
        return GameUtils_1.GameUtils.ConvertToArray(this.showbuffidsLength(), this.showbuffids, this)
    }
    get HandBookBuff() {
        return GameUtils_1.GameUtils.ConvertToMap(this.handbookbuffLength(), this.handbookbuffKey, this
            .handbookbuffValue, this)
    }
    handbookbuffKey(t) {
        return this.handbookbuff(t)
            ?.key()
    }
    handbookbuffValue(t) {
        return this.handbookbuff(t)
            ?.value()
    }
    get RecommendTeamFeature() {
        return GameUtils_1.GameUtils.ConvertToArray(this.recommendteamfeatureLength(), this.recommendteamfeature,
            this)
    }
    get DamegaRateShow() {
        return this.damegarateshow()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsNewTowerWave(t, i) {
        return (i || new NewTowerWave)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    round() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wave() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isshowinview() {
        var t = this.J7.__offset(this.z7, 12);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    recommendid() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    killscore() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 100
    }
    monsterlevel() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    damegarate() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 1e6
    }
    monsterid() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t) {
        var i = this.J7.__offset(this.z7, 24),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 26),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    desc(t) {
        var i = this.J7.__offset(this.z7, 28),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    smallicon(t) {
        var i = this.J7.__offset(this.z7, 30),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetBigiconAt(t) {
        return this.bigicon(t)
    }
    bigicon(t, i) {
        var s = this.J7.__offset(this.z7, 32),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    bigiconLength() {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetTagidlistAt(t) {
        return this.tagidlist(t)
    }
    tagidlist(t) {
        var i = this.J7.__offset(this.z7, 34);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    tagidlistLength() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tagidlistArray() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    smalliconinmodeview(t) {
        var i = this.J7.__offset(this.z7, 36),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    bigiconinmodeview(t) {
        var i = this.J7.__offset(this.z7, 38),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    smalliconhandbook(t) {
        var i = this.J7.__offset(this.z7, 40),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    monsterportrait(t) {
        var i = this.J7.__offset(this.z7, 42),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    elementid() {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetShowbuffidsAt(t) {
        return this.showbuffids(t)
    }
    showbuffids(t) {
        var i = this.J7.__offset(this.z7, 46);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    showbuffidsLength() {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    showbuffidsArray() {
        var t = this.J7.__offset(this.z7, 46);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetHandbookbuffAt(t, i) {
        return this.handbookbuff(t)
    }
    handbookbuff(t, i) {
        var s = this.J7.__offset(this.z7, 48);
        return s ? (i || new DicIntIntArray_1.DicIntIntArray)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    handbookbuffLength() {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetRecommendteamfeatureAt(t) {
        return this.recommendteamfeature(t)
    }
    recommendteamfeature(t) {
        var i = this.J7.__offset(this.z7, 50);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    recommendteamfeatureLength() {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommendteamfeatureArray() {
        var t = this.J7.__offset(this.z7, 50);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    damegarateshow() {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
}
exports.NewTowerWave = NewTowerWave;
//# sourceMappingURL=NewTowerWave.js.map
