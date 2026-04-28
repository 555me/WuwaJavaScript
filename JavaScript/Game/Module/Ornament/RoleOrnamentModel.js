"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleOrnamentModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RoleUtils_1 = require("../RoleUi/RoleUtils"),
    RoleOrnamentData_1 = require("./RoleOrnamentData");
class RoleOrnamentModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.VBC = new Map, this.HBC = new Map, this.jBC = new Map, this.$BC = new Set, this.WBC = new Map, this.Jip = new Map, this.erp = new Map, this.trp = new Set, this.irp = new Set, this.KBC = (e, t) => {
            e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e), t = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(t);
            return e.SortIndex - t.SortIndex
        }, this.QBC = (e, t) => {
            var n = this.IsOwnOrnament(e);
            return n !== this.IsOwnOrnament(t) ? n ? -1 : 1 : (n = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e), e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(t), n.SortIndex - e.SortIndex)
        }
    }
    OnInit() {
        for (const t of ConfigManager_1.ConfigManager.RoleConfig.GetAllOrnamentConfig())
            for (const n of t.RoleSkinIds) {
                (this.jBC.get(n) ?? this.jBC.set(n, []).get(n)).push(t.Id);
                var e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(n),
                    e = e.RoleId;
                (this.Jip.get(e) ?? this.Jip.set(e, new Set).get(e)).add(t.Id), t.DefaultOrnament && ((this.erp.get(n) ?? this.erp.set(n, new Set).get(n)).add(t.Id), this.trp.add(t.Id))
            }
        return !0
    }
    UpdateOwnOrnament(e) {
        e.forEach(e => {
            this.$BC.add(e)
        })
    }
    UpdateWearOrnament(e) {
        for (const r of e) {
            var t = r.eI_,
                n = r.pbC;
            this.HBC.set(t, n)
        }
    }
    UpdateNewlyAddedOrnament(e) {
        e.forEach(e => {
            this.irp.add(e)
        })
    }
    GetNormalizedOrnamentSkinId(e) {
        var t, n, r, a = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(e),
            i = a.GetRoleId();
        return ModelManager_1.ModelManager.RoleModel.IsMainRole(i) ? (a = a.GetRoleSkinConfig().GroupId, (r = this.WBC.get(a)) || (t = ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(i), n = CommonParamById_1.configCommonParamById.GetIntArrayConfig("LightMainRoleIdList"), i = 1 === t.Gender ? n[0] : n[1], r = ConfigManager_1.ConfigManager.SkinConfig.GetSkinConfigByRoleIdAndGroupId(i, a).Id, this.WBC.set(a, r)), r) : e
    }
    GetRoleOrnamentData(t) {
        if (28 === ConfigManager_1.ConfigManager.InventoryConfig?.GetItemDataTypeByConfigId(t)) {
            let e = this.VBC.get(t);
            return e || (e = new RoleOrnamentData_1.RoleOrnamentData(t), this.VBC.set(t, e)), e
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("RoleOrnament", 97, "无效的饰品道具id", ["id", t])
    }
    GetSkinAllOrnaments(e, t) {
        e = (this.jBC.get(e) ?? []).filter(e => !this.trp.has(e));
        return t ? e.sort(this.QBC) : e.sort(this.KBC), e
    }
    GetSkinAllWearingOrnaments(e, t = !0) {
        var n = this.GetNormalizedOrnamentSkinId(e),
            n = this.HBC.get(n) ?? [];
        return t ? this.MergeDefaultOrnaments(n, e) : n
    }
    MergeDefaultOrnaments(e, t) {
        t = this.erp.get(t);
        if (!t || 0 === t.size) return e;
        var n = new Set;
        for (const o of e) {
            var r = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(o);
            r?.OrGroupId && n.add(r.OrGroupId)
        }
        var a = [...e];
        for (const s of t) {
            var i = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(s);
            i?.OrGroupId && n.has(i.OrGroupId) || a.push(s)
        }
        return a
    }
    GetRoleSkinAllWearingOrnaments(e, t) {
        return RoleUtils_1.RoleUtils.IsTrialRole(e) ? (e = this.erp.get(t)) ? Array.from(e) : [] : this.GetSkinAllWearingOrnaments(t)
    }
    GetOrnamentCountById(e) {
        return this.IsOwnOrnament(e) ? 1 : 0
    }
    IsOwnOrnament(e) {
        return this.$BC.has(e) || this.trp.has(e)
    }
    IsDefaultOrnament(e) {
        return this.trp.has(e)
    }
    IsOrnamentConflictOnSkin(e, t, n = !0) {
        e = this.GetRoleOrnamentData(e);
        if (e) {
            var r = e.GetGroupId();
            if (r)
                for (const i of this.GetSkinAllWearingOrnaments(t, n)) {
                    var a = this.GetRoleOrnamentData(i);
                    if (a && a.GetGroupId() === r) return !0
                }
        }
        return !1
    }
    GetConflictOrnamentsOnSkin(e, t, n = !0) {
        e = this.GetRoleOrnamentData(e);
        if (!e) return [];
        var r = e.GetGroupId();
        if (!r) return [];
        var a = [];
        for (const o of this.GetSkinAllWearingOrnaments(t, n)) {
            var i = this.GetRoleOrnamentData(o);
            i && i.GetGroupId() === r && a.push(o)
        }
        return a
    }
    IsSkinWearingOrnament(e, t, n = !0) {
        return this.GetSkinAllWearingOrnaments(t, n).includes(e)
    }
    GetWearPreviewOrnamentResult(e, t) {
        var n = this.GetSkinAllWearingOrnaments(t);
        if (this.IsSkinWearingOrnament(e, t)) return n;
        const r = new Set(this.GetConflictOrnamentsOnSkin(e, t));
        t = n.filter(e => !r.has(e));
        return t.push(e), t
    }
    orp() {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_Ornament)
    }
    IsOrnamentNewlyAdded(e) {
        return !!this.irp.has(e) && !this.orp().Has(e)
    }
    CheckNewlyAddedOrnamentHasRedDotByRoleId(e) {
        if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e)) {
            e = this.Jip.get(e);
            if (e && 0 !== e.size)
                for (const t of e)
                    if (this.IsOrnamentNewlyAdded(t)) return !0
        }
        return !1
    }
    SetOrnamentNewlyViewed(e) {
        var t = this.orp(),
            n = new Set(t.GetContainer());
        n.add(e);
        for (const r of n) this.irp.has(r) || n.delete(r);
        t.Overwrite(n), this.nrp(e)
    }
    srp() {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GetOrnament)
    }
    IsOrnamentNewlyAcquired(e) {
        return this.srp().Has(e)
    }
    SetOrnamentNewlyAcquired(e, t) {
        var n = this.srp();
        t ? n.Add(e) : n.Remove(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MainViewRoleButtonRefreshByRoleOrnament), this.nrp(e)
    }
    CheckNewlyAcquiredOrnamentHasRedDotByRoleId(e) {
        if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e)) {
            e = this.Jip.get(e);
            if (e && 0 !== e.size)
                for (const t of e)
                    if (this.IsOrnamentNewlyAcquired(t)) return !0
        }
        return !1
    }
    CheckNewlyAcquiredOrnamentInMainView() {
        var e = this.srp();
        if (0 !== e.Size())
            for (const n of e.GetContainer())
                for (const r of ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(n).RoleSkinIds) {
                    var t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(r);
                    if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(t.RoleId)) return !0
                }
        return !1
    }
    nrp(e) {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OrnamentRedDotRefresh, e);
        var t = new Set;
        for (const r of ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e).RoleSkinIds) {
            var n = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(r);
            t.add(n.RoleId)
        }
        for (const a of t) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleOrnamentRedDotRefresh, a)
    }
}
exports.RoleOrnamentModel = RoleOrnamentModel;
//# sourceMappingURL=RoleOrnamentModel.js.map