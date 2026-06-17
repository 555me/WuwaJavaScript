"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvertisingTabEnemy = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntString_1 = require("./SubType/DicIntString");
class AdvertisingTabEnemy {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Type() {
        return this.type()
    }
    get ThumbnailText() {
        return this.thumbnailtext()
    }
    get ThumbnailPic() {
        return this.thumbnailpic()
    }
    get Title() {
        return this.title()
    }
    get SubTitle() {
        return this.subtitle()
    }
    get Description() {
        return this.description()
    }
    get MainPic() {
        return this.mainpic()
    }
    get EnemyDescription() {
        return this.enemydescription()
    }
    get VisionDescription() {
        return this.visiondescription()
    }
    get VisionFetterList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.visionfetterlistLength(), this.visionfetterlist, this)
    }
    get VisionFetterColorList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.visionfettercolorlistLength(), this.visionfettercolorlist,
            this)
    }
    get VisionFetterIconList() {
        return GameUtils_1.GameUtils.ConvertToArray(this.visionfettericonlistLength(), this.visionfettericonlist,
            this)
    }
    get VisionEffectMap() {
        return GameUtils_1.GameUtils.ConvertToMap(this.visioneffectmapLength(), this.visioneffectmapKey, this
            .visioneffectmapValue, this)
    }
    visioneffectmapKey(t) {
        return this.visioneffectmap(t)
            ?.key()
    }
    visioneffectmapValue(t) {
        return this.visioneffectmap(t)
            ?.value()
    }
    get SuitCoreSprite() {
        return this.suitcoresprite()
    }
    get SuitCoreBgSprite() {
        return this.suitcorebgsprite()
    }
    get SuitOuterBgTexture() {
        return this.suitouterbgtexture()
    }
    get SuitNiagaraColor() {
        return this.suitniagaracolor()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsAdvertisingTabEnemy(t, i) {
        return (i || new AdvertisingTabEnemy)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    thumbnailtext(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    thumbnailpic(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    title(t) {
        var i = this.J7.__offset(this.z7, 12),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    subtitle(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    description(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    mainpic(t) {
        var i = this.J7.__offset(this.z7, 18),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    enemydescription(t) {
        var i = this.J7.__offset(this.z7, 20),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    visiondescription(t) {
        var i = this.J7.__offset(this.z7, 22),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetVisionfetterlistAt(t) {
        return this.visionfetterlist(t)
    }
    visionfetterlist(t) {
        var i = this.J7.__offset(this.z7, 24);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    visionfetterlistLength() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    visionfetterlistArray() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetVisionfettercolorlistAt(t) {
        return this.visionfettercolorlist(t)
    }
    visionfettercolorlist(t, i) {
        var s = this.J7.__offset(this.z7, 26),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    visionfettercolorlistLength() {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetVisionfettericonlistAt(t) {
        return this.visionfettericonlist(t)
    }
    visionfettericonlist(t, i) {
        var s = this.J7.__offset(this.z7, 28),
            s = s ? this.J7.__string(this.J7.__vector(this.z7 + s) + 4 * t, i) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    visionfettericonlistLength() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetVisioneffectmapAt(t, i) {
        return this.visioneffectmap(t)
    }
    visioneffectmap(t, i) {
        var s = this.J7.__offset(this.z7, 30);
        return s ? (i || new DicIntString_1.DicIntString)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    visioneffectmapLength() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    suitcoresprite(t) {
        var i = this.J7.__offset(this.z7, 32),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    suitcorebgsprite(t) {
        var i = this.J7.__offset(this.z7, 34),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    suitouterbgtexture(t) {
        var i = this.J7.__offset(this.z7, 36),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    suitniagaracolor(t) {
        var i = this.J7.__offset(this.z7, 38),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
}
exports.AdvertisingTabEnemy = AdvertisingTabEnemy;
//# sourceMappingURL=AdvertisingTabEnemy.js.map
