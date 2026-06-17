"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoWeapon = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntFloat_1 = require("./SubType/DicIntFloat"),
    DicIntInt_1 = require("./SubType/DicIntInt");
class KurotatoWeapon {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get BasicProperty() {
        return this.basicproperty()
    }
    get GroupId() {
        return this.groupid()
    }
    get ShowProperty() {
        return GameUtils_1.GameUtils.ConvertToArray(this.showpropertyLength(), this.showproperty, this)
    }
    get Effect() {
        return GameUtils_1.GameUtils.ConvertToArray(this.effectLength(), this.effect, this)
    }
    get SimpleCombatSubtypeId() {
        return this.simplecombatsubtypeid()
    }
    get InitBuffs() {
        return GameUtils_1.GameUtils.ConvertToArray(this.initbuffsLength(), this.initbuffs, this)
    }
    get Name() {
        return this.name()
    }
    get SortId() {
        return this.sortid()
    }
    get Desc() {
        return this.desc()
    }
    get DescParams() {
        return GameUtils_1.GameUtils.ConvertToArray(this.descparamsLength(), this.descparams, this)
    }
    get BgDesc() {
        return this.bgdesc()
    }
    get Icon() {
        return this.icon()
    }
    get Quality() {
        return this.quality()
    }
    get ShopBasicCost() {
        return this.shopbasiccost()
    }
    get ShopSellMutiply() {
        return this.shopsellmutiply()
    }
    get InheritScale() {
        return GameUtils_1.GameUtils.ConvertToMap(this.inheritscaleLength(), this.inheritscaleKey, this
            .inheritscaleValue, this)
    }
    inheritscaleKey(t) {
        return this.inheritscale(t)
            ?.key()
    }
    inheritscaleValue(t) {
        return this.inheritscale(t)
            ?.value()
    }
    get InheritSource() {
        return GameUtils_1.GameUtils.ConvertToMap(this.inheritsourceLength(), this.inheritsourceKey, this
            .inheritsourceValue, this)
    }
    inheritsourceKey(t) {
        return this.inheritsource(t)
            ?.key()
    }
    inheritsourceValue(t) {
        return this.inheritsource(t)
            ?.value()
    }
    get AttackSpeedBasic() {
        return this.attackspeedbasic()
    }
    get Attr136Basic() {
        return this.attr136basic()
    }
    get Attr140Basic() {
        return this.attr140basic()
    }
    get Attr139Basic() {
        return this.attr139basic()
    }
    get Attr151Basic() {
        return this.attr151basic()
    }
    get AttackDes() {
        return this.attackdes()
    }
    get AttackDesParam() {
        return GameUtils_1.GameUtils.ConvertToArray(this.attackdesparamLength(), this.attackdesparam, this)
    }
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsKurotatoWeapon(t, s) {
        return (s || new KurotatoWeapon)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    basicproperty() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetShowpropertyAt(t) {
        return this.showproperty(t)
    }
    showproperty(t) {
        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    showpropertyLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    showpropertyArray() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetEffectAt(t) {
        return this.effect(t)
    }
    effect(t) {
        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    effectLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    effectArray() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    simplecombatsubtypeid() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetInitbuffsAt(t) {
        return this.initbuffs(t)
    }
    initbuffs(t) {
        var s = this.J7.__offset(this.z7, 16);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    initbuffsLength() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    initbuffsArray() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t) {
        var s = this.J7.__offset(this.z7, 18),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    sortid() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t) {
        var s = this.J7.__offset(this.z7, 22),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetDescparamsAt(t) {
        return this.descparams(t)
    }
    descparams(t, s) {
        var i = this.J7.__offset(this.z7, 24),
            i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    descparamsLength() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    bgdesc(t) {
        var s = this.J7.__offset(this.z7, 26),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    icon(t) {
        var s = this.J7.__offset(this.z7, 28),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    quality() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopbasiccost() {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shopsellmutiply() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.readFloat32(this.z7 + t) : .6
    }
    GetInheritscaleAt(t, s) {
        return this.inheritscale(t)
    }
    inheritscale(t, s) {
        var i = this.J7.__offset(this.z7, 36);
        return i ? (s || new DicIntFloat_1.DicIntFloat)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t), this.J7) : null
    }
    inheritscaleLength() {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetInheritsourceAt(t, s) {
        return this.inheritsource(t)
    }
    inheritsource(t, s) {
        var i = this.J7.__offset(this.z7, 38);
        return i ? (s || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + i) + 4 * t), this.J7) : null
    }
    inheritsourceLength() {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    attackspeedbasic() {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    attr136basic() {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attr140basic() {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attr139basic() {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attr151basic() {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    attackdes(t) {
        var s = this.J7.__offset(this.z7, 50),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetAttackdesparamAt(t) {
        return this.attackdesparam(t)
    }
    attackdesparam(t, s) {
        var i = this.J7.__offset(this.z7, 52),
            i = i ? this.J7.__string(this.J7.__vector(this.z7 + i) + 4 * t, s) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    attackdesparamLength() {
        var t = this.J7.__offset(this.z7, 52);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.KurotatoWeapon = KurotatoWeapon;
//# sourceMappingURL=KurotatoWeapon.js.map
