"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksOrnament = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntInt_1 = require("./SubType/DicIntInt"),
    DicIntIntArray_1 = require("./SubType/DicIntIntArray");
class DrinksOrnament {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Name() {
        return this.name()
    }
    get Icon() {
        return this.icon()
    }
    get Mesh() {
        return this.mesh()
    }
    get Scale() {
        return GameUtils_1.GameUtils.ConvertToMap(this.scaleLength(), this.scaleKey, this.scaleValue, this)
    }
    scaleKey(t) {
        return this.scale(t)
            ?.key()
    }
    scaleValue(t) {
        return this.scale(t)
            ?.value()
    }
    get Location() {
        return GameUtils_1.GameUtils.ConvertToMap(this.locationLength(), this.locationKey, this.locationValue, this)
    }
    locationKey(t) {
        return this.location(t)
            ?.key()
    }
    locationValue(t) {
        return this.location(t)
            ?.value()
    }
    get Rotation() {
        return GameUtils_1.GameUtils.ConvertToMap(this.rotationLength(), this.rotationKey, this.rotationValue, this)
    }
    rotationKey(t) {
        return this.rotation(t)
            ?.key()
    }
    rotationValue(t) {
        return this.rotation(t)
            ?.value()
    }
    get MeshTagId() {
        return this.meshtagid()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsDrinksOrnament(t, i) {
        return (i || new DrinksOrnament)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    icon(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    mesh(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetScaleAt(t, i) {
        return this.scale(t)
    }
    scale(t, i) {
        var s = this.J7.__offset(this.z7, 12);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    scaleLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetLocationAt(t, i) {
        return this.location(t)
    }
    location(t, i) {
        var s = this.J7.__offset(this.z7, 14);
        return s ? (i || new DicIntIntArray_1.DicIntIntArray)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    locationLength() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetRotationAt(t, i) {
        return this.rotation(t)
    }
    rotation(t, i) {
        var s = this.J7.__offset(this.z7, 16);
        return s ? (i || new DicIntIntArray_1.DicIntIntArray)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    rotationLength() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    meshtagid() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DrinksOrnament = DrinksOrnament;
//# sourceMappingURL=DrinksOrnament.js.map
