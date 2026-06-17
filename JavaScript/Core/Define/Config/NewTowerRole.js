"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewTowerRole = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntString_1 = require("./SubType/DicIntString"),
    DicIntStringArray_1 = require("./SubType/DicIntStringArray"),
    LongArray_1 = require("./SubType/LongArray");
class NewTowerRole {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get AddBuffs() {
        return GameUtils_1.GameUtils.ConvertToArray(this.addbuffsLength(), this.addbuffs, this)
    }
    get TemplateRoleId() {
        return this.templateroleid()
    }
    get EnhanceSkillDesc() {
        return GameUtils_1.GameUtils.ConvertToMap(this.enhanceskilldescLength(), this.enhanceskilldescKey, this
            .enhanceskilldescValue, this)
    }
    enhanceskilldescKey(t) {
        return this.enhanceskilldesc(t)
            ?.key()
    }
    enhanceskilldescValue(t) {
        return this.enhanceskilldesc(t)
            ?.value()
    }
    get EnhanceSkillDescParam() {
        return GameUtils_1.GameUtils.ConvertToMap(this.enhanceskilldescparamLength(), this.enhanceskilldescparamKey,
            this.enhanceskilldescparamValue, this)
    }
    enhanceskilldescparamKey(t) {
        return this.enhanceskilldescparam(t)
            ?.key()
    }
    enhanceskilldescparamValue(t) {
        return this.enhanceskilldescparam(t)
            ?.value()
    }
    get TemplateDesc() {
        return this.templatedesc()
    }
    __init(t, e) {
        return this.z7 = t, this.J7 = e, this
    }
    static getRootAsNewTowerRole(t, e) {
        return (e || new NewTowerRole)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetAddbuffsAt(t, e) {
        return this.addbuffs(t)
    }
    addbuffs(t, e) {
        var s = this.J7.__offset(this.z7, 6);
        return s ? (e || new LongArray_1.LongArray)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    addbuffsLength() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    templateroleid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetEnhanceskilldescAt(t, e) {
        return this.enhanceskilldesc(t)
    }
    enhanceskilldesc(t, e) {
        var s = this.J7.__offset(this.z7, 10);
        return s ? (e || new DicIntString_1.DicIntString)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    enhanceskilldescLength() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetEnhanceskilldescparamAt(t, e) {
        return this.enhanceskilldescparam(t)
    }
    enhanceskilldescparam(t, e) {
        var s = this.J7.__offset(this.z7, 12);
        return s ? (e || new DicIntStringArray_1.DicIntStringArray)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    enhanceskilldescparamLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    templatedesc(t) {
        var e = this.J7.__offset(this.z7, 14),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
}
exports.NewTowerRole = NewTowerRole;
//# sourceMappingURL=NewTowerRole.js.map
