"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryItemQuality = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class HonamiStoryItemQuality {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Bg() {
        return this.bg()
    }
    get Mesh() {
        return this.mesh()
    }
    get GridBg() {
        return this.gridbg()
    }
    get MediumItemGridQualitySpritePath() {
        return this.mediumitemgridqualityspritepath()
    }
    get PayShopQualitySprite() {
        return this.payshopqualitysprite()
    }
    get QualityColor() {
        return this.qualitycolor()
    }
    get DropColor() {
        return this.dropcolor()
    }
    get TipsQualityTexturePath() {
        return this.tipsqualitytexturepath()
    }
    get AcquireNewItemQualityTexPath() {
        return this.acquirenewitemqualitytexpath()
    }
    get AcquireQualityTexPath() {
        return this.acquirequalitytexpath()
    }
    get TextColor() {
        return this.textcolor()
    }
    get AcquireQualitySpritePath() {
        return this.acquirequalityspritepath()
    }
    get InteractionHintColor() {
        return this.interactionhintcolor()
    }
    get Name() {
        return this.name()
    }
    get BackgroundSprite() {
        return this.backgroundsprite()
    }
    get SpecialEffects() {
        return this.specialeffects()
    }
    get FilterIconPath() {
        return this.filtericonpath()
    }
    get TextureAcquireFlow() {
        return this.textureacquireflow()
    }
    get TextureAcquireBg() {
        return this.textureacquirebg()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsHonamiStoryItemQuality(t, i) {
        return (i || new HonamiStoryItemQuality)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    bg(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    mesh(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    gridbg(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    mediumitemgridqualityspritepath(t) {
        var i = this.J7.__offset(this.z7, 12),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    payshopqualitysprite(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    qualitycolor(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    dropcolor(t) {
        var i = this.J7.__offset(this.z7, 18),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    tipsqualitytexturepath(t) {
        var i = this.J7.__offset(this.z7, 20),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    acquirenewitemqualitytexpath(t) {
        var i = this.J7.__offset(this.z7, 22),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    acquirequalitytexpath(t) {
        var i = this.J7.__offset(this.z7, 24),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    textcolor(t) {
        var i = this.J7.__offset(this.z7, 26),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    acquirequalityspritepath(t) {
        var i = this.J7.__offset(this.z7, 28),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    interactionhintcolor(t) {
        var i = this.J7.__offset(this.z7, 30),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 32),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    backgroundsprite(t) {
        var i = this.J7.__offset(this.z7, 34),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    specialeffects(t) {
        var i = this.J7.__offset(this.z7, 36),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    filtericonpath(t) {
        var i = this.J7.__offset(this.z7, 38),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    textureacquireflow(t) {
        var i = this.J7.__offset(this.z7, 40),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    textureacquirebg(t) {
        var i = this.J7.__offset(this.z7, 42),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
}
exports.HonamiStoryItemQuality = HonamiStoryItemQuality;
//# sourceMappingURL=HonamiStoryItemQuality.js.map
