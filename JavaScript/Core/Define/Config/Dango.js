"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Dango = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class Dango {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get Type() {
        return this.type()
    }
    get TemplateId() {
        return this.templateid()
    }
    get ModelId() {
        return this.modelid()
    }
    get ActivityId() {
        return GameUtils_1.GameUtils.ConvertToArray(this.activityidLength(), this.activityid, this)
    }
    get Name() {
        return this.name()
    }
    get DiceId() {
        return this.diceid()
    }
    get SkillId() {
        return this.skillid()
    }
    get Icon() {
        return this.icon()
    }
    get IconDamage() {
        return this.icondamage()
    }
    get IconAttack() {
        return this.iconattack()
    }
    get IconSmall() {
        return this.iconsmall()
    }
    get IconDamageSmall() {
        return this.icondamagesmall()
    }
    get IconAttackSmall() {
        return this.iconattacksmall()
    }
    get IconLarge() {
        return this.iconlarge()
    }
    get IconDamageLarge() {
        return this.icondamagelarge()
    }
    get IconAttackLarge() {
        return this.iconattacklarge()
    }
    get Dialog() {
        return this.dialog()
    }
    get CheerAudio() {
        return this.cheeraudio()
    }
    get DeathAudio() {
        return this.deathaudio()
    }
    get Audio() {
        return this.audio()
    }
    get ModelHeight() {
        return this.modelheight()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsDango(t, i) {
        return (i || new Dango)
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
    templateid() {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    modelid() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetActivityidAt(t) {
        return this.activityid(t)
    }
    activityid(t) {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    activityidLength() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    activityidArray() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    name(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    diceid() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    skillid() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    icon(t) {
        var i = this.J7.__offset(this.z7, 20),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    icondamage(t) {
        var i = this.J7.__offset(this.z7, 22),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    iconattack(t) {
        var i = this.J7.__offset(this.z7, 24),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    iconsmall(t) {
        var i = this.J7.__offset(this.z7, 26),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    icondamagesmall(t) {
        var i = this.J7.__offset(this.z7, 28),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    iconattacksmall(t) {
        var i = this.J7.__offset(this.z7, 30),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    iconlarge(t) {
        var i = this.J7.__offset(this.z7, 32),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    icondamagelarge(t) {
        var i = this.J7.__offset(this.z7, 34),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    iconattacklarge(t) {
        var i = this.J7.__offset(this.z7, 36),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    dialog(t) {
        var i = this.J7.__offset(this.z7, 38),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    cheeraudio(t) {
        var i = this.J7.__offset(this.z7, 40),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    deathaudio(t) {
        var i = this.J7.__offset(this.z7, 42),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    audio(t) {
        var i = this.J7.__offset(this.z7, 44),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    modelheight() {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 70
    }
}
exports.Dango = Dango;
//# sourceMappingURL=Dango.js.map
