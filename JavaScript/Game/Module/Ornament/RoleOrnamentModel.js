"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleOrnamentModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RoleOrnamentData_1 = require("./RoleOrnamentData");
class RoleOrnamentModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.VBC = new Map, this.HBC = new Map, this.jBC = new Map, this.$BC = new Set, this.WBC = new Map, this.KBC = (e, n) => {
            e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e), n = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(n);
            return e.SortIndex - n.SortIndex
        }, this.QBC = (e, n) => {
            var r = this.IsOwnOrnament(e);
            return r !== this.IsOwnOrnament(n) ? r ? -1 : 1 : (r = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e), e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(n), r.SortIndex - e.SortIndex)
        }
    }
    OnInit() {
        for (const e of ConfigManager_1.ConfigManager.RoleConfig.GetAllOrnamentConfig())
            for (const n of e.RoleSkinIds)(this.jBC.get(n) ?? this.jBC.set(n, []).get(n)).push(e.Id);
        return !0
    }
    UpdateOwnOrnament(e) {
        e.forEach(e => {
            this.$BC.add(e)
        })
    }
    UpdateWearOrnament(e) {
        for (const t of e) {
            var n = t.eI_,
                r = t.pbC;
            this.HBC.set(n, r)
        }
    }
    GetNormalizedOrnamentSkinId(e) {
        var n, r, t, a = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(e),
            i = a.GetRoleId();
        return ModelManager_1.ModelManager.RoleModel.IsMainRole(i) ? (a = a.GetRoleSkinConfig().GroupId, (t = this.WBC.get(a)) || (n = ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(i), r = CommonParamById_1.configCommonParamById.GetIntArrayConfig("LightMainRoleIdList"), i = 1 === n.Gender ? r[0] : r[1], t = ConfigManager_1.ConfigManager.SkinConfig.GetSkinConfigByRoleIdAndGroupId(i, a).Id, this.WBC.set(a, t)), t) : e
    }
    GetRoleOrnamentData(n) {
        if (28 === ConfigManager_1.ConfigManager.InventoryConfig?.GetItemDataTypeByConfigId(n)) {
            let e = this.VBC.get(n);
            return e || (e = new RoleOrnamentData_1.RoleOrnamentData(n), this.VBC.set(n, e)), e
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("RoleOrnament", 97, "无效的饰品道具id", ["id", n])
    }
    GetSkinAllOrnaments(e, n) {
        e = this.jBC.get(e) ?? [];
        return n ? e.sort(this.QBC) : e.sort(this.KBC), e
    }
    GetSkinAllWearingOrnaments(e) {
        e = this.GetNormalizedOrnamentSkinId(e);
        return this.HBC.get(e) ?? []
    }
    GetOrnamentCountById(e) {
        return this.$BC.has(e) ? 1 : 0
    }
    IsOwnOrnament(e) {
        return this.$BC.has(e)
    }
    IsOrnamentConflictOnSkin(e, n) {
        e = this.GetRoleOrnamentData(e);
        if (e) {
            var r = e.GetGroupId();
            if (r) {
                e = this.GetNormalizedOrnamentSkinId(n), n = this.HBC.get(e);
                if (n)
                    for (const a of n) {
                        var t = this.GetRoleOrnamentData(a);
                        if (t && t.GetGroupId() === r) return !0
                    }
            }
        }
        return !1
    }
    GetConflictOrnamentsOnSkin(e, n) {
        e = this.GetRoleOrnamentData(e);
        if (!e) return [];
        var r = e.GetGroupId();
        if (!r) return [];
        e = this.GetNormalizedOrnamentSkinId(n), n = this.HBC.get(e);
        if (!n) return [];
        var t = [];
        for (const i of n) {
            var a = this.GetRoleOrnamentData(i);
            a && a.GetGroupId() === r && t.push(i)
        }
        return t
    }
    IsSkinWearingOrnament(e, n) {
        n = this.GetNormalizedOrnamentSkinId(n);
        return this.HBC.get(n)?.includes(e) ?? !1
    }
    GetWearPreviewOrnamentResult(e, n) {
        var r = this.GetSkinAllWearingOrnaments(n);
        if (this.IsSkinWearingOrnament(e, n)) return r;
        const t = new Set(this.GetConflictOrnamentsOnSkin(e, n));
        n = r.filter(e => !t.has(e));
        return n.push(e), n
    }
}
exports.RoleOrnamentModel = RoleOrnamentModel;
//# sourceMappingURL=RoleOrnamentModel.js.map