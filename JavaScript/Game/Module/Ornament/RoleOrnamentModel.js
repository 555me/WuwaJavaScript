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
        super(...arguments), this.uFC = new Map, this.cFC = new Map, this.dFC = new Map, this.mFC = new Set,
            this.gFC = new Map, this.gcp = new Map, this.fcp = new Map, this.Ccp = new Set, this.pcp = new Set,
            this.o30 = !1, this.n30 = void 0, this.s30 = [], this.fFC = (e, n) => {
                e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e), n = ConfigManager_1
                    .ConfigManager.RoleConfig.GetOrnamentConfig(n);
                return e.SortIndex - n.SortIndex
            }, this.CFC = (e, n) => {
                var t = this.IsOwnOrnament(e);
                return t !== this.IsOwnOrnament(n) ? t ? -1 : 1 : (t = ConfigManager_1.ConfigManager.RoleConfig
                    .GetOrnamentConfig(e), e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(
                    n), t.SortIndex - e.SortIndex)
            }
    }
    OnInit() {
        for (const n of ConfigManager_1.ConfigManager.RoleConfig.GetAllOrnamentConfig())
            for (const t of n.RoleSkinIds) {
                (this.dFC.get(t) ?? this.dFC.set(t, [])
                    .get(t))
                .push(n.Id);
                var e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t),
                    e = e.RoleId;
                (this.gcp.get(e) ?? this.gcp.set(e, new Set)
                    .get(e))
                .add(n.Id), n.DefaultOrnament && ((this.fcp.get(t) ?? this.fcp.set(t, new Set)
                        .get(t))
                    .add(n.Id), this.Ccp.add(n.Id))
            }
        return !0
    }
    OnClear() {
        return this.o30 = !1, this.n30 = void 0, !(this.s30.length = 0)
    }
    GetIsCommonItemFinished() {
        return this.o30
    }
    SetCommonItemFinished() {
        this.o30 = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament", 97, "普通道具初始化完成")
    }
    SetPendingOrnamentIdsForInit(e) {
        this.n30 = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament", 97, "暂存饰品初始化数据", ["ids", e])
    }
    TakePendingOrnamentIdsForInit() {
        var e = this.n30;
        return (this.n30 = void 0) !== e && Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament", 97,
            "消费暂存饰品初始化数据", ["ids", e]), e
    }
    AddPendingOrnamentUnlockBatch(e) {
        this.s30.push(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament", 97, "暂存饰品解锁批次", ["ids", e])
    }
    TakeAllPendingOrnamentUnlockBatches() {
        var e = this.s30.splice(0);
        return 0 < e.length && Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleOrnament", 97, "消费暂存饰品解锁批次", [
            "count", e.length
        ]), e
    }
    UpdateOwnOrnament(e) {
        e.forEach(e => {
            this.mFC.add(e)
        })
    }
    UpdateWearOrnament(e) {
        for (const r of e) {
            var n = r.eI_,
                t = r.mDC;
            this.cFC.set(n, t)
        }
    }
    UpdateNewlyAddedOrnament(e) {
        e.forEach(e => {
            this.pcp.add(e)
        })
    }
    GetNormalizedOrnamentSkinId(e) {
        var n, t, r, i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(e),
            a = i.GetRoleId();
        return ModelManager_1.ModelManager.RoleModel.IsMainRole(a) ? (i = i.GetRoleSkinConfig()
            .GroupId, (r = this.gFC.get(i)) || (n = ConfigManager_1.ConfigManager.RoleConfig
                .GetMainRoleById(a), t = CommonParamById_1.configCommonParamById.GetIntArrayConfig(
                    "LightMainRoleIdList"), a = 1 === n.Gender ? t[0] : t[1], r = ConfigManager_1
                .ConfigManager.SkinConfig.GetSkinConfigByRoleIdAndGroupId(a, i)
                .Id, this.gFC.set(i, r)), r) : e
    }
    GetRoleOrnamentData(n) {
        if (28 === ConfigManager_1.ConfigManager.InventoryConfig?.GetItemDataTypeByConfigId(n)) {
            let e = this.uFC.get(n);
            return e || (e = new RoleOrnamentData_1.RoleOrnamentData(n), this.uFC.set(n, e)), e
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("RoleOrnament", 97, "无效的饰品道具id", ["id", n])
    }
    GetSkinAllOrnaments(e, n) {
        e = (this.dFC.get(e) ?? [])
            .filter(e => !this.Ccp.has(e));
        return n ? e.sort(this.CFC) : e.sort(this.fFC), e
    }
    GetSkinAllWearingOrnaments(e, n = !0) {
        var t = this.GetNormalizedOrnamentSkinId(e),
            t = this.cFC.get(t) ?? [];
        return n ? this.MergeDefaultOrnaments(t, e) : t
    }
    MergeDefaultOrnaments(e, n) {
        n = this.fcp.get(n);
        if (!n || 0 === n.size) return e;
        var t = new Set;
        for (const o of e) {
            var r = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(o);
            r?.OrGroupId && t.add(r.OrGroupId)
        }
        var i = [...e];
        for (const s of n) {
            var a = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(s);
            a?.OrGroupId && t.has(a.OrGroupId) || i.push(s)
        }
        return i
    }
    GetRoleSkinAllWearingOrnaments(e, n) {
        return RoleUtils_1.RoleUtils.IsTrialRole(e) ? (e = this.fcp.get(n)) ? Array.from(e) : [] : this
            .GetSkinAllWearingOrnaments(n)
    }
    GetOrnamentCountById(e) {
        return this.IsOwnOrnament(e) ? 1 : 0
    }
    IsOwnOrnament(e) {
        return this.mFC.has(e) || this.Ccp.has(e)
    }
    IsDefaultOrnament(e) {
        return this.Ccp.has(e)
    }
    IsOrnamentConflictOnSkin(e, n, t = !0) {
        e = this.GetRoleOrnamentData(e);
        if (e) {
            var r = e.GetGroupId();
            if (r)
                for (const a of this.GetSkinAllWearingOrnaments(n, t)) {
                    var i = this.GetRoleOrnamentData(a);
                    if (i && i.GetGroupId() === r) return !0
                }
        }
        return !1
    }
    GetConflictOrnamentsOnSkin(e, n, t = !0) {
        e = this.GetRoleOrnamentData(e);
        if (!e) return [];
        var r = e.GetGroupId();
        if (!r) return [];
        var i = [];
        for (const o of this.GetSkinAllWearingOrnaments(n, t)) {
            var a = this.GetRoleOrnamentData(o);
            a && a.GetGroupId() === r && i.push(o)
        }
        return i
    }
    IsSkinWearingOrnament(e, n, t = !0) {
        return this.GetSkinAllWearingOrnaments(n, t)
            .includes(e)
    }
    GetWearPreviewOrnamentResult(e, n) {
        var t = this.GetSkinAllWearingOrnaments(n);
        if (this.IsSkinWearingOrnament(e, n)) return t;
        const r = new Set(this.GetConflictOrnamentsOnSkin(e, n));
        n = t.filter(e => !r.has(e));
        return n.push(e), n
    }
    ycp() {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_Ornament)
    }
    IsOrnamentNewlyAdded(e) {
        return !!this.pcp.has(e) && !this.ycp()
            .Has(e)
    }
    CheckNewlyAddedOrnamentHasRedDotByRoleId(e) {
        if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e)) {
            e = this.gcp.get(e);
            if (e && 0 !== e.size)
                for (const n of e)
                    if (this.IsOrnamentNewlyAdded(n)) return !0
        }
        return !1
    }
    SetOrnamentNewlyViewed(e) {
        var n = this.ycp(),
            t = new Set(n.GetContainer());
        t.add(e);
        for (const r of t) this.pcp.has(r) || t.delete(r);
        n.Overwrite(t), this.Scp(e)
    }
    Mcp() {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GetOrnament)
    }
    IsOrnamentNewlyAcquired(e) {
        return this.Mcp()
            .Has(e)
    }
    SetOrnamentNewlyAcquired(e, n) {
        var t = this.Mcp();
        n ? t.Add(e) : t.Remove(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .MainViewRoleButtonRefreshByRoleOrnament), this.Scp(e)
    }
    CheckNewlyAcquiredOrnamentHasRedDotByRoleId(e) {
        if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e)) {
            e = this.gcp.get(e);
            if (e && 0 !== e.size)
                for (const n of e)
                    if (this.IsOrnamentNewlyAcquired(n)) return !0
        }
        return !1
    }
    CheckNewlyAcquiredOrnamentInMainView() {
        var e = this.Mcp();
        if (0 !== e.Size())
            for (const t of e.GetContainer())
                for (const r of ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(t)
                        .RoleSkinIds) {
                    var n = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(r);
                    if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(n.RoleId)) return !0
                }
        return !1
    }
    Scp(e) {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OrnamentRedDotRefresh, e);
        var n = new Set;
        for (const r of ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e)
                .RoleSkinIds) {
            var t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(r);
            n.add(t.RoleId)
        }
        for (const i of n) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleOrnamentRedDotRefresh, i)
    }
}
exports.RoleOrnamentModel = RoleOrnamentModel;
//# sourceMappingURL=RoleOrnamentModel.js.map
