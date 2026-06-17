"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballWorldConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils"),
    DicIntFloat_1 = require("./SubType/DicIntFloat"),
    DicIntInt_1 = require("./SubType/DicIntInt"),
    DicIntString_1 = require("./SubType/DicIntString"),
    Vector_1 = require("./SubType/Vector");
class PinballWorldConfig {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get MapId() {
        return this.mapid()
    }
    get ShapeWorldDaPath() {
        return this.shapeworlddapath()
    }
    get ShapeWorldBoundsDaPath() {
        return this.shapeworldboundsdapath()
    }
    get ShapeMaterialDtPath() {
        return this.shapematerialdtpath()
    }
    get EntityDtPath() {
        return this.entitydtpath()
    }
    get BulletDtPath() {
        return this.bulletdtpath()
    }
    get SkillDtPath() {
        return this.skilldtpath()
    }
    get CameraLocation() {
        return this.cameralocation()
    }
    get CameraRotation() {
        return this.camerarotation()
    }
    get CameraFov() {
        return this.camerafov()
    }
    get LaunchSplineYOffset() {
        return this.launchsplineyoffset()
    }
    get FeverBarYOffset() {
        return this.feverbaryoffset()
    }
    get ForceLaunchTime() {
        return this.forcelaunchtime()
    }
    get CommonBuffIconMap() {
        return GameUtils_1.GameUtils.ConvertToMap(this.commonbufficonmapLength(), this.commonbufficonmapKey, this
            .commonbufficonmapValue, this)
    }
    commonbufficonmapKey(t) {
        return this.commonbufficonmap(t)
            ?.key()
    }
    commonbufficonmapValue(t) {
        return this.commonbufficonmap(t)
            ?.value()
    }
    get FeverBarDissolveRange() {
        return GameUtils_1.GameUtils.ConvertToArray(this.feverbardissolverangeLength(), this.feverbardissolverange,
            this)
    }
    get DamageResultAttrRatio() {
        return this.damageresultattrratio()
    }
    get DamageResultTeamRatios() {
        return GameUtils_1.GameUtils.ConvertToArray(this.damageresultteamratiosLength(), this
            .damageresultteamratios, this)
    }
    get DamageResultClassRatios() {
        return GameUtils_1.GameUtils.ConvertToArray(this.damageresultclassratiosLength(), this
            .damageresultclassratios, this)
    }
    get DamageResultSkillRatio() {
        return this.damageresultskillratio()
    }
    get TipsTime() {
        return GameUtils_1.GameUtils.ConvertToMap(this.tipstimeLength(), this.tipstimeKey, this.tipstimeValue, this)
    }
    tipstimeKey(t) {
        return this.tipstime(t)
            ?.key()
    }
    tipstimeValue(t) {
        return this.tipstime(t)
            ?.value()
    }
    get RoleChargeMaxBuffId() {
        return this.rolechargemaxbuffid()
    }
    get SettleDelay() {
        return this.settledelay()
    }
    get ComboEfficiencyBuffs() {
        return GameUtils_1.GameUtils.ConvertToMap(this.comboefficiencybuffsLength(), this.comboefficiencybuffsKey,
            this.comboefficiencybuffsValue, this)
    }
    comboefficiencybuffsKey(t) {
        return this.comboefficiencybuffs(t)
            ?.key()
    }
    comboefficiencybuffsValue(t) {
        return this.comboefficiencybuffs(t)
            ?.value()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsPinballWorldConfig(t, i) {
        return (i || new PinballWorldConfig)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mapid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    shapeworlddapath(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    shapeworldboundsdapath(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    shapematerialdtpath(t) {
        var i = this.J7.__offset(this.z7, 12),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    entitydtpath(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    bulletdtpath(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    skilldtpath(t) {
        var i = this.J7.__offset(this.z7, 18),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    cameralocation(t) {
        var i = this.J7.__offset(this.z7, 20);
        return i ? (t || new Vector_1.Vector)
            .__init(this.J7.__indirect(this.z7 + i), this.J7) : null
    }
    camerarotation(t) {
        var i = this.J7.__offset(this.z7, 22);
        return i ? (t || new Vector_1.Vector)
            .__init(this.J7.__indirect(this.z7 + i), this.J7) : null
    }
    camerafov() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    launchsplineyoffset() {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    feverbaryoffset() {
        var t = this.J7.__offset(this.z7, 28);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    forcelaunchtime() {
        var t = this.J7.__offset(this.z7, 30);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetCommonbufficonmapAt(t, i) {
        return this.commonbufficonmap(t)
    }
    commonbufficonmap(t, i) {
        var s = this.J7.__offset(this.z7, 32);
        return s ? (i || new DicIntString_1.DicIntString)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    commonbufficonmapLength() {
        var t = this.J7.__offset(this.z7, 32);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    GetFeverbardissolverangeAt(t) {
        return this.feverbardissolverange(t)
    }
    feverbardissolverange(t) {
        var i = this.J7.__offset(this.z7, 34);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    feverbardissolverangeLength() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    feverbardissolverangeArray() {
        var t = this.J7.__offset(this.z7, 34);
        return t ? new Float32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    damageresultattrratio() {
        var t = this.J7.__offset(this.z7, 36);
        return t ? this.J7.readInt32(this.z7 + t) : 1
    }
    GetDamageresultteamratiosAt(t) {
        return this.damageresultteamratios(t)
    }
    damageresultteamratios(t) {
        var i = this.J7.__offset(this.z7, 38);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    damageresultteamratiosLength() {
        var t = this.J7.__offset(this.z7, 38);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    damageresultteamratiosArray() {
        var t = this.J7.__offset(this.z7, 38);
        return t ? new Float32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetDamageresultclassratiosAt(t) {
        return this.damageresultclassratios(t)
    }
    damageresultclassratios(t) {
        var i = this.J7.__offset(this.z7, 40);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    damageresultclassratiosLength() {
        var t = this.J7.__offset(this.z7, 40);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    damageresultclassratiosArray() {
        var t = this.J7.__offset(this.z7, 40);
        return t ? new Float32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    damageresultskillratio() {
        var t = this.J7.__offset(this.z7, 42);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    GetTipstimeAt(t, i) {
        return this.tipstime(t)
    }
    tipstime(t, i) {
        var s = this.J7.__offset(this.z7, 44);
        return s ? (i || new DicIntInt_1.DicIntInt)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    tipstimeLength() {
        var t = this.J7.__offset(this.z7, 44);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rolechargemaxbuffid() {
        var t = this.J7.__offset(this.z7, 46);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    settledelay() {
        var t = this.J7.__offset(this.z7, 48);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetComboefficiencybuffsAt(t, i) {
        return this.comboefficiencybuffs(t)
    }
    comboefficiencybuffs(t, i) {
        var s = this.J7.__offset(this.z7, 50);
        return s ? (i || new DicIntFloat_1.DicIntFloat)
            .__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t), this.J7) : null
    }
    comboefficiencybuffsLength() {
        var t = this.J7.__offset(this.z7, 50);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.PinballWorldConfig = PinballWorldConfig;
//# sourceMappingURL=PinballWorldConfig.js.map
