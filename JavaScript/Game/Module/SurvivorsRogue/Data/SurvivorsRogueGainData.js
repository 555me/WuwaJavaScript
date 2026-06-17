"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.SurvivorsRogueGainData = exports.SurvivorsItemGainData = exports.SurvivorsWeaponGainData = exports
    .SurvivorsRoleGainData = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager");
class SurvivorsGainData {
    constructor(t, e) {
        this.IncId = t, this.ConfigId = e, this.Type = 0
    }
}
class SurvivorsRoleGainData extends SurvivorsGainData {
    constructor(t, e, o, r = 2) {
        super(t, e), this.IncId = t, this.ConfigId = e, this.Data = o, this.Type = r
    }
    GetCurrentEvolveId() {
        return this.Data.FTd.at(-1) ?? 0
    }
}
exports.SurvivorsRoleGainData = SurvivorsRoleGainData;
class SurvivorsWeaponGainData extends SurvivorsGainData {
    constructor(t, e, o, r = 1) {
        super(t, e), this.IncId = t, this.ConfigId = e, this.Data = o, this.Type = r
    }
    GetCurrentEvolveId() {
        return this.Data.FTd.at(-1) ?? 0
    }
    SetWeaponKillCount(t) {
        this.Data.vDd = t
    }
    GetWeaponSpecialAttributeList() {
        var t = [];
        for (const o of this.Data.GTd) {
            var e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeaponLv(o),
                e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetPropertyConfig(e.PropertyId);
            e.IsSpecial && (e = {
                WeaponLvId: o,
                AttrId: e.Id,
                SortId: e.Priority
            }, t.push(e))
        }
        return t.sort((t, e) => t.SortId - e.SortId), t
    }
}
exports.SurvivorsWeaponGainData = SurvivorsWeaponGainData;
class SurvivorsItemGainData extends SurvivorsGainData {
    constructor(t, e, o, r = 0) {
        super(t, e), this.IncId = t, this.ConfigId = e, this.Data = o, this.Type = r
    }
}
exports.SurvivorsItemGainData = SurvivorsItemGainData;
const PERMYRIAD_RATIO = 1e4;
class SurvivorsRogueGainData {
    constructor() {
        this.MAd = new Map, this.EAd = new Map, this.WeaponGainMap = new Map, this.TAd = new Map, this
            .WeaponMaxCount = 0, this.WeaponUiMaxShowCount = CommonParamById_1.configCommonParamById.GetIntConfig(
                "SurvivorsRogueWeaponUiMaxCount"), this.WeaponUnlockWaves = []
    }
    static Create() {
        return new SurvivorsRogueGainData
    }
    InitGain(t, e, o) {
        this.Clear();
        for (const r of t) this.AddGain(r);
        this.WeaponMaxCount = e, this.WeaponUnlockWaves = o
    }
    Clear() {
        this.EAd.clear(), this.WeaponGainMap.clear(), this.TAd.clear(), this.MAd.clear(), this.WeaponMaxCount = 0,
            this.WeaponUnlockWaves.length = 0
    }
    AddGain(t) {
        var e = t;
        switch (e.R5n) {
            case "DTd":
                var o = new SurvivorsRoleGainData(t.w5n, t.v9n, e.DTd);
                this.EAd.set(t.w5n, o), this.MAd.set(t.w5n, o), o && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "SurvivorsRogue", 37, "[SurvivorsRogue] 新增角色增益", ["Type", o.Type], ["Id", o.ConfigId], [
                        "IncId", o.IncId
                    ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsRogueRoleGainUpdate, e
                    .v9n);
                break;
            case "xTd":
                o = new SurvivorsWeaponGainData(t.w5n, t.v9n, e.xTd);
                this.WeaponGainMap.set(t.w5n, o), this.MAd.set(t.w5n, o), o && Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("SurvivorsRogue", 37, "[SurvivorsRogue] 新增武器增益", ["Type", o.Type], ["Id", o.ConfigId], [
                        "IncId", o.IncId
                    ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsRogueWeaponGainUpdate, e
                        .v9n, !0);
                break;
            case "UTd":
                o = new SurvivorsItemGainData(t.w5n, t.v9n, e.UTd);
                this.TAd.set(t.w5n, o), this.MAd.set(t.w5n, o), o && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "SurvivorsRogue", 37, "[SurvivorsRogue] 新增道具增益", ["Type", o.Type], ["Id", o.ConfigId], [
                        "IncId", o.IncId
                    ]);
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 37, "[SurvivorsRogue] 增益信息类型未实现", [
                    "Type", e.R5n
                ])
        }
    }
    UpdateGain(t) {
        if (this.MAd.get(t.w5n)) {
            var e = t;
            switch (e.R5n) {
                case "DTd":
                    this.EAd.get(t.w5n)
                        .Data = e.DTd, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .SurvivorsRogueRoleGainUpdate, e.v9n);
                    break;
                case "xTd":
                    var o = this.WeaponGainMap.get(t.w5n),
                        r = o.Data.F6n < e.xTd.F6n;
                    o.Data = e.xTd, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .SurvivorsRogueWeaponGainUpdate, e.v9n, r);
                    break;
                case "UTd":
                    this.TAd.get(t.w5n)
                        .Data = e.UTd;
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 37, "[SurvivorsRogue] 增益信息更新类型未实现",
                        ["Type", e.R5n])
            }
        }
    }
    RemoveGain(t) {
        this.MAd.get(t) && (this.EAd.delete(t), this.WeaponGainMap.delete(t), this.TAd.delete(t), this.MAd.delete(
            t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SurvivorsRogue", 37, "[SurvivorsRogue] 删除增益", [
            "IncId", t
        ])
    }
    GetRoleGainData() {
        return this.EAd.values()
            .next()
            .value
    }
    GetItemGainList() {
        return Array.from(this.TAd.values())
    }
    GetWeaponGainList() {
        return Array.from(this.WeaponGainMap.values())
    }
    GetWeaponDataByWeaponId(t) {
        for (const e of this.WeaponGainMap.values())
            if (e.ConfigId === t) return e
    }
    GetWeaponBondOwnedWeaponId(t) {
        var e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(t);
        if (e) {
            var o = e.BindWeaponsId;
            for (const r of this.WeaponGainMap.values())
                if (0 === r.Data.NTd) {
                    if (o.includes(r.ConfigId)) return r.ConfigId;
                    if (ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(r.ConfigId)
                        ?.BindWeaponsId.includes(t)) return r.ConfigId
                }
        }
        return 0
    }
    GetWeaponGainListWithBondInfo(t = this.GetWeaponGainList()) {
        const e = new Map;
        t.forEach(t => e.set(t.ConfigId, t));
        var o, r, i, s = [],
            a = new Set;
        for (const n of t) a.has(n.IncId) || (r = void 0 !== (o = 0 < (o = n.Data.NTd) ? e.get(o) : void 0) && !a
            .has(o.IncId), i = {
                WeaponData: n,
                BondPosition: r ? 1 : 0
            }, s.push(i), a.add(n.IncId), r && (s.push({
                WeaponData: o,
                BondPosition: -1
            }), a.add(o.IncId)));
        return s
    }
    GetWeaponGridDataList(e = this.GetWeaponGainListWithBondInfo(), o = this.WeaponMaxCount) {
        var r, i, s = [],
            a = Math.max(this.WeaponUiMaxShowCount, o);
        for (let t = 0; t < a; t++) e.length <= t ? o <= t ? s.push({
            IsLock: !1,
            IsDisable: !0
        }) : (r = this.WeaponUnlockWaves.at(t), s.push({
            IsLock: !0,
            IsDisable: !1,
            UnlockBatch: r
        })) : (i = {
            WeaponData: (r = e[t])
                .WeaponData,
            IsLock: !1,
            IsDisable: !1,
            BondPosition: r.BondPosition
        }, s.push(i));
        return s
    }
    GetRoleSpecialPropertyValue(e) {
        var t = this.GetRoleGainData();
        if (!t) return 0;
        let o = 0;
        return t.Data.GTd.forEach(t => {
            var t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRoleLv(t);
            t.PropertyId === e && 1 === t.BuffCategoryType && (t = t.PropertyValue / PERMYRIAD_RATIO, o +=
                t)
        }), o
    }
}
exports.SurvivorsRogueGainData = SurvivorsRogueGainData;
//# sourceMappingURL=SurvivorsRogueGainData.js.map
