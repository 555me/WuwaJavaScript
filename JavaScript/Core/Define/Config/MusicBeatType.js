"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MusicBeatType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MusicBeatType {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get BeatType() {
        return this.beattype()
    }
    get MusicType() {
        return this.musictype()
    }
    get BeatConfigType() {
        return this.beatconfigtype()
    }
    get BeatConfig() {
        return GameUtils_1.GameUtils.ConvertToArray(this.beatconfigLength(), this.beatconfig, this)
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsMusicBeatType(t, i) {
        return (i || new MusicBeatType)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    beattype(t) {
        var i = this.J7.__offset(this.z7, 4),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    musictype(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    beatconfigtype(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetBeatconfigAt(t) {
        return this.beatconfig(t)
    }
    beatconfig(t) {
        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    beatconfigLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    beatconfigArray() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.MusicBeatType = MusicBeatType;
//# sourceMappingURL=MusicBeatType.js.map
