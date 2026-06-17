"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevProsProject = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleDevProsProject {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get ElementId() {
        return this.elementid()
    }
    get RoleName() {
        return this.rolename()
    }
    get RoleExperience() {
        return this.roleexperience()
    }
    get RoleGoalLevel() {
        return this.rolegoallevel()
    }
    get WeaponGoalLevel() {
        return this.weapongoallevel()
    }
    get WeaponExperience() {
        return this.weaponexperience()
    }
    get RoleItemGroup() {
        return GameUtils_1.GameUtils.ConvertToArray(this.roleitemgroupLength(), this.roleitemgroup, this)
    }
    get WeaponBreachItemGroup() {
        return GameUtils_1.GameUtils.ConvertToArray(this.weaponbreachitemgroupLength(), this.weaponbreachitemgroup,
            this)
    }
    get WeaponType() {
        return this.weapontype()
    }
    get SkillItemGroup() {
        return GameUtils_1.GameUtils.ConvertToArray(this.skillitemgroupLength(), this.skillitemgroup, this)
    }
    get PrefectSkillLevel() {
        return GameUtils_1.GameUtils.ConvertToArray(this.prefectskilllevelLength(), this.prefectskilllevel, this)
    }
    get RoleHeadIcon() {
        return this.roleheadicon()
    }
    get RoleHeadIconSmall() {
        return this.roleheadiconsmall()
    }
    __init(t, e) {
        return this.z7 = t, this.J7 = e, this
    }
    static getRootAsRoleDevProsProject(t, e) {
        return (e || new RoleDevProsProject)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    elementid() {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rolename(t) {
        var e = this.J7.__offset(this.z7, 8),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    roleexperience() {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    rolegoallevel() {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weapongoallevel() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weaponexperience() {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRoleitemgroupAt(t) {
        return this.roleitemgroup(t)
    }
    roleitemgroup(t) {
        var e = this.J7.__offset(this.z7, 18);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    roleitemgroupLength() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    roleitemgroupArray() {
        var t = this.J7.__offset(this.z7, 18);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetWeaponbreachitemgroupAt(t) {
        return this.weaponbreachitemgroup(t)
    }
    weaponbreachitemgroup(t) {
        var e = this.J7.__offset(this.z7, 20);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    weaponbreachitemgroupLength() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    weaponbreachitemgroupArray() {
        var t = this.J7.__offset(this.z7, 20);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    weapontype() {
        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetSkillitemgroupAt(t) {
        return this.skillitemgroup(t)
    }
    skillitemgroup(t) {
        var e = this.J7.__offset(this.z7, 24);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    skillitemgroupLength() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    skillitemgroupArray() {
        var t = this.J7.__offset(this.z7, 24);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    GetPrefectskilllevelAt(t) {
        return this.prefectskilllevel(t)
    }
    prefectskilllevel(t) {
        var e = this.J7.__offset(this.z7, 26);
        return e ? this.J7.readInt32(this.J7.__vector(this.z7 + e) + 4 * t) : 0
    }
    prefectskilllevelLength() {
        var t = this.J7.__offset(this.z7, 26);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    prefectskilllevelArray() {
        var t = this.J7.__offset(this.z7, 26);
        return t ? new Int32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    roleheadicon(t) {
        var e = this.J7.__offset(this.z7, 28),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
    roleheadiconsmall(t) {
        var e = this.J7.__offset(this.z7, 30),
            e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(e), e
    }
}
exports.RoleDevProsProject = RoleDevProsProject;
//# sourceMappingURL=RoleDevProsProject.js.map
