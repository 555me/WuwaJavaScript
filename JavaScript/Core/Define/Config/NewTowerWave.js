"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewTowerWave = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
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
    get Wave() {
        return this.wave()
    }
    get KillScore() {
        return this.killscore()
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
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsNewTowerWave(t, i) {
        return (i || new NewTowerWave).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    level() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    wave() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    killscore() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 100
    }
    monsterid() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    desc(t) {
        var i = this.J7.__offset(this.z7, 18),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    smallicon(t) {
        var i = this.J7.__offset(this.z7, 20),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetBigiconAt(t) {
        return this.bigicon(t)
    }
    bigicon(t, i) {
        var s = this.J7.__offset(this.z7, 22),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    bigiconLength() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetTagidlistAt(t) {
        return this.tagidlist(t)
    }
    tagidlist(t) {
        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    tagidlistLength() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    tagidlistArray() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.NewTowerWave = NewTowerWave;
//# sourceMappingURL=NewTowerWave.js.map