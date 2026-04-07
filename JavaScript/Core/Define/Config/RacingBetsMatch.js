"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsMatch = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RacingBetsMatch {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get SeasonId() {
        return this.seasonid()
    }
    get Name() {
        return this.name()
    }
    get GroupMatchList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.groupmatchlistLength(), this.groupmatchlist, this)
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsRacingBetsMatch(t, s) {
        return (s || new RacingBetsMatch).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    seasonid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var s = this.J7.__offset(this.z7, 8),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    GetGroupmatchlistAt(t) {
        return this.groupmatchlist(t)
    }
    groupmatchlist(t) {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    groupmatchlistLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    groupmatchlistArray() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RacingBetsMatch = RacingBetsMatch;
//# sourceMappingURL=RacingBetsMatch.js.map