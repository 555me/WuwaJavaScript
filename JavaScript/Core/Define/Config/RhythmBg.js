"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmBg = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RhythmBg {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get BgItemColor() {
        return this.bgitemcolor()
    }
    get BgMaskItemColor() {
        return this.bgmaskitemcolor()
    }
    get StartLevelSequence() {
        return this.startlevelsequence()
    }
    get GlowItemTexture() {
        return this.glowitemtexture()
    }
    get GlowItemMaterial() {
        return this.glowitemmaterial()
    }
    get NiaSphereParWhiteColor() {
        return this.niasphereparwhitecolor()
    }
    __init(t, e) {
        return this.z7 = t, this.J7 = e, this
    }
    static getRootAsRhythmBg(t, e) {
        return (e || new RhythmBg)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bgitemcolor(t) {
        var e = this.J7.__offset(this.z7, 6),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    bgmaskitemcolor(t) {
        var e = this.J7.__offset(this.z7, 8),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    startlevelsequence(t) {
        var e = this.J7.__offset(this.z7, 10),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    glowitemtexture(t) {
        var e = this.J7.__offset(this.z7, 12),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    glowitemmaterial(t) {
        var e = this.J7.__offset(this.z7, 14),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    niasphereparwhitecolor(t) {
        var e = this.J7.__offset(this.z7, 16),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
}
exports.RhythmBg = RhythmBg;
//# sourceMappingURL=RhythmBg.js.map
