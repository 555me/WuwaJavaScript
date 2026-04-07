"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsLegMatches = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RacingBetsLegMatches {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get MatchId() {
        return this.matchid()
    }
    get Name() {
        return this.name()
    }
    get SimpleName() {
        return this.simplename()
    }
    get Type() {
        return this.type()
    }
    get EndPoint() {
        return this.endpoint()
    }
    get DiceTypeList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.dicetypelistLength(), this.dicetypelist, this)
    }
    get OrganList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.organlistLength(), this.organlist, this)
    }
    get BtnBgPath() {
        return this.btnbgpath()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsRacingBetsLegMatches(t, i) {
        return (i || new RacingBetsLegMatches).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    matchid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    simplename(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    type() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    endpoint() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDicetypelistAt(t) {
        return this.dicetypelist(t)
    }
    dicetypelist(t) {
        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    dicetypelistLength() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    dicetypelistArray() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer, this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetOrganlistAt(t) {
        return this.organlist(t)
    }
    organlist(t, i) {
        var s = this.J7.__offset(this.z7, 18),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    organlistLength() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    btnbgpath(t) {
        var i = this.J7.__offset(this.z7, 20),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.RacingBetsLegMatches = RacingBetsLegMatches;
//# sourceMappingURL=RacingBetsLegMatches.js.map