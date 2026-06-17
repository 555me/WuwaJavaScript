"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksBatching = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt"),
    DicIntIntArray_1 = require("./SubType/DicIntIntArray");
class DrinksBatching {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Icon() {
        return this.icon()
    }
    get Name() {
        return this.name()
    }
    get Flavor() {
        return GameUtils_1.GameUtils.ConvertToMap(this.flavorLength(), this.flavorKey, this.flavorValue, this)
    }
    flavorKey(t) {
        return this.flavor(t)
            ?.key()
    }
    flavorValue(t) {
        return this.flavor(t)
            ?.value()
    }
    get MeshTagId() {
        return this.meshtagid()
    }
    get ScaleMap() {
        return GameUtils_1.GameUtils.ConvertToMap(this.scalemapLength(), this.scalemapKey, this.scalemapValue, this)
    }
    scalemapKey(t) {
        return this.scalemap(t)
            ?.key()
    }
    scalemapValue(t) {
        return this.scalemap(t)
            ?.value()
    }
    get HeighScaleMap() {
        return GameUtils_1.GameUtils.ConvertToMap(this.heighscalemapLength(), this.heighscalemapKey, this
            .heighscalemapValue, this)
    }
    heighscalemapKey(t) {
        return this.heighscalemap(t)
            ?.key()
    }
    heighscalemapValue(t) {
        return this.heighscalemap(t)
            ?.value()
    }
    get PosScaleMap() {
        return GameUtils_1.GameUtils.ConvertToMap(this.posscalemapLength(), this.posscalemapKey, this
            .posscalemapValue, this)
    }
    posscalemapKey(t) {
        return this.posscalemap(t)
            ?.key()
    }
    posscalemapValue(t) {
        return this.posscalemap(t)
            ?.value()
    }
    get PosOnLiquid1() {
        return GameUtils_1.GameUtils.ConvertToMap(this.posonliquid1Length(), this.posonliquid1Key, this
            .posonliquid1Value, this)
    }
    posonliquid1Key(t) {
        return this.posonliquid1(t)
            ?.key()
    }
    posonliquid1Value(t) {
        return this.posonliquid1(t)
            ?.value()
    }
    get PosOnLiquid2() {
        return GameUtils_1.GameUtils.ConvertToMap(this.posonliquid2Length(), this.posonliquid2Key, this
            .posonliquid2Value, this)
    }
    posonliquid2Key(t) {
        return this.posonliquid2(t)
            ?.key()
    }
    posonliquid2Value(t) {
        return this.posonliquid2(t)
            ?.value()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsDrinksBatching(t, i) {
        return (i || new DrinksBatching)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetFlavorAt(t, i) {
        return this.flavor(t)
    }
    flavor(t, i) {
        var s = this.J7.__offset(this.z7, 10);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    flavorLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    meshtagid() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetScalemapAt(t, i) {
        return this.scalemap(t)
    }
    scalemap(t, i) {
        var s = this.J7.__offset(this.z7, 14);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    scalemapLength() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetHeighscalemapAt(t, i) {
        return this.heighscalemap(t)
    }
    heighscalemap(t, i) {
        var s = this.J7.__offset(this.z7, 16);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    heighscalemapLength() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetPosscalemapAt(t, i) {
        return this.posscalemap(t)
    }
    posscalemap(t, i) {
        var s = this.J7.__offset(this.z7, 18);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    posscalemapLength() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetPosonliquid1At(t, i) {
        return this.posonliquid1(t)
    }
    posonliquid1(t, i) {
        var s = this.J7.__offset(this.z7, 20);
        return s ? (i || new DicIntIntArray_1.DicIntIntArray)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    posonliquid1Length() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetPosonliquid2At(t, i) {
        return this.posonliquid2(t)
    }
    posonliquid2(t, i) {
        var s = this.J7.__offset(this.z7, 22);
        return s ? (i || new DicIntIntArray_1.DicIntIntArray)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    posonliquid2Length() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.DrinksBatching = DrinksBatching;
//# sourceMappingURL=DrinksBatching.js.map
