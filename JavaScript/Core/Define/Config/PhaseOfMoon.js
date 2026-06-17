"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhaseOfMoon = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PhaseOfMoon {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Reward() {
        return this.reward()
    }
    get BuffDes() {
        return this.buffdes()
    }
    get BuffName() {
        return this.buffname()
    }
    get BuffTexture() {
        return this.bufftexture()
    }
    get Texture() {
        return this.texture()
    }
    get RewardTexture() {
        return this.rewardtexture()
    }
    get MoonName() {
        return this.moonname()
    }
    get MoonDes() {
        return this.moondes()
    }
    get Talk() {
        return GameUtils_1.GameUtils.ConvertToArray(this.talkLength(), this.talk, this)
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsPhaseOfMoon(t, s) {
        return (s || new PhaseOfMoon)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    reward() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buffdes(t) {
        var s = this.J7.__offset(this.z7, 8),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    buffname(t) {
        var s = this.J7.__offset(this.z7, 10),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    bufftexture(t) {
        var s = this.J7.__offset(this.z7, 12),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    texture(t) {
        var s = this.J7.__offset(this.z7, 14),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    rewardtexture(t) {
        var s = this.J7.__offset(this.z7, 16),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    moonname(t) {
        var s = this.J7.__offset(this.z7, 18),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    moondes(t) {
        var s = this.J7.__offset(this.z7, 20),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetTalkAt(t) {
        return this.talk(t)
    }
    talk(t, s) {
        var e = this.J7.__offset(this.z7, 22),
            e = e ? this.J7.__string(this.J7.__vector(this.z7 + e) + 4 * t, s) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    talkLength() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.PhaseOfMoon = PhaseOfMoon;
//# sourceMappingURL=PhaseOfMoon.js.map
