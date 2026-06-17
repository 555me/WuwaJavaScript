"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleTrialRoleConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleTrialRoleConfig {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get RoleId() {
        return this.roleid()
    }
    get RoleStand() {
        return this.rolestand()
    }
    get RoleStand2() {
        return this.rolestand2()
    }
    get RoleIcon() {
        return this.roleicon()
    }
    get UiConfigId() {
        return this.uiconfigid()
    }
    get Introduction() {
        return this.introduction()
    }
    get FormationSpineSkeletonData() {
        return this.formationspineskeletondata()
    }
    get FormationSpineAtlas() {
        return this.formationspineatlas()
    }
    get SpineParam() {
        return GameUtils_1.GameUtils.ConvertToArray(this.spineparamLength(), this.spineparam, this)
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsRoleTrialRoleConfig(t, i) {
        return (i || new RoleTrialRoleConfig)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    roleid() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rolestand(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    rolestand2(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    roleicon(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    uiconfigid() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    introduction(t) {
        var i = this.J7.__offset(this.z7, 14),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    formationspineskeletondata(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    formationspineatlas(t) {
        var i = this.J7.__offset(this.z7, 18),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetSpineparamAt(t) {
        return this.spineparam(t)
    }
    spineparam(t) {
        var i = this.J7.__offset(this.z7, 20);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    spineparamLength() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    spineparamArray() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Float32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RoleTrialRoleConfig = RoleTrialRoleConfig;
//# sourceMappingURL=RoleTrialRoleConfig.js.map
