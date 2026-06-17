"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleDataBase = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class PinballRoleDataBase {
    constructor(t) {
        this.Id = 0, this.Level = 0, this.WeaponData = void 0, this.Attributes = new Map, this.Id = t
    }
    GetId() {
        return this.Id
    }
    SetLevel(t) {
        this.Level = t, this.UpdateAttribute()
    }
    GetLevel() {
        return this.Level
    }
    SetWeaponData(t) {
        this.WeaponData = t, this.UpdateAttribute()
    }
    GetWeaponData() {
        return this.WeaponData
    }
    GetAttributes() {
        return this.Attributes
    }
    GetAttribute(t) {
        return this.Attributes.get(t) ?? 0
    }
    GetConfig() {
        return ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(this.Id)
    }
    UpdateAttribute() {
        this.Attributes.clear();
        var t = this.GetConfig()
            .GradeUpGroup,
            t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleLevelConfigByGroupIdAndLevel(t, this
                .Level);
        t && (t = t.Prop, t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleAttrConfigById(t)) && (this
            .Attributes.set(2, t.LifeMax), this.Attributes.set(3, t.Atk), this.Attributes.set(4, t.Def), this
            .Attributes.set(5, t.EnergyEfficiency), this.Attributes.set(6, t.Crit), this.Attributes.set(7, t
                .CritDamage), this.Attributes.set(8, t.DamageChange), this.Attributes.set(9, t
            .DamageChangeAuto), this.Attributes.set(10, t.DamageChangeStrong), this.Attributes.set(11, t
                .DamageChangeSkill), this.Attributes.set(12, t.DamageChangeSprint), this.Attributes.set(13, t
                .DamageChangeSummon), this.Attributes.set(14, t.HealEfficiency), this.Attributes.set(15, t
                .ProtectEfficiency), this.Attributes.set(16, t.EnergyRecoverSpeed), this.AddWeaponAttribute())
    }
    AddWeaponAttribute() {
        var t = this.GetWeaponData();
        if (t)
            for (const e of t.PropList) {
                var i, s = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWeaponAttrConfigById(e);
                s && (i = this.Attributes.get(s.ProperKey) ?? 0, this.Attributes.set(s.ProperKey, i + s.ProperVal))
            }
    }
}
exports.PinballRoleDataBase = PinballRoleDataBase;
//# sourceMappingURL=PinballRoleDataBase.js.map
