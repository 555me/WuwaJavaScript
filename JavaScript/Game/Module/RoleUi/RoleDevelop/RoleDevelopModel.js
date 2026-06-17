"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RoleDevelopData_1 = require("./Data/RoleDevelopData"),
    RoleDevelopDefine_1 = require("./RoleDevelopDefine"),
    RoleDevelopUtil_1 = require("./RoleDevelopUtil"),
    RoleDevelopWorldDropEnoughTipsController_1 = require(
        "./RoleDevelopWorldDropEnoughTips/RoleDevelopWorldDropEnoughTipsController");
class RoleDevelopModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.G7d = 0, this.STg = "", this.iVp = new Map, this.rVp = void 0, this.SQp =
            void 0, this.ku0 = void 0, this.IQp = [], this.TQp = new Set, this.RQp = void 0, this.LQp = !1, this
            .oVp = e => {
                e === this.G7d && this.InvalidateNeedItemCache()
            }, this.x2e = () => {
                this.InvalidateNeedItemCache()
            }, this.To_ = e => {
                0 !== this.iVp.size && (!this.iVp.has(e) && ConfigManager_1.ConfigManager.RoleDevConfig
                    .GetRoleDevProjectConfig(e) && this.hVp(e), this.InvalidateNeedItemCache())
            }, this.Co0 = e => {
                if (ModelManager_1.ModelManager.RoleModel.IsMainRole(e) && 0 !== this.iVp.size) {
                    for (var [t] of this.iVp)
                        if (ModelManager_1.ModelManager.RoleModel.IsMainRole(t) && t !== e) {
                            this.iVp.delete(t);
                            break
                        }! this.iVp.has(e) && ConfigManager_1.ConfigManager.RoleDevConfig
                        .GetRoleDevProjectConfig(e) && this.hVp(e), 0 !== this.G7d && ModelManager_1
                        .ModelManager.RoleModel.IsMainRole(this.G7d) && this.G7d !== e && this.nVp(e), this
                        .InvalidateNeedItemCache()
                }
            }, this.RQe = (e, t) => {
                10097 === e && t && void 0 !== (e = ModelManager_1.ModelManager.RoleModel
                        .GetCurSelectMainRoleId()) && ControllerHolder_1.ControllerHolder.RoleController
                    .LogRoleDevelopSkillRecommendClick(e, !0)
            }, this.qdi = (e, t) => {
                this.TQp.has(e) && this.G7d && this.IsDevelopRoleNeedItem(e) && (t < this
                    .GetDevelopRoleNeedItemCount(e) || (t = this.Vu0(e)) && 0 !== (t = this
                        .GetItemGroupRequirementState(t)) && 1 !== t) && this.TQp.delete(e)
            }, this.b0i = t => {
                if (t && this.G7d) {
                    t = this.qu0(t);
                    if (!(t.size <= 0)) {
                        var i = ConfigManager_1.ConfigManager.RoleDevConfig;
                        if (i) {
                            var r, o, n, a = new Map;
                            let e = void 0;
                            for ([r, o] of t) this.IsDevelopRoleNeedItem(r) && (6 === (n = i
                                    .GetItemJumpGroupConfig(r)
                                    ?.ItemType) ? this.Gu0(r, o) : 7 === n && (a.set(r, o), void 0 === e) &&
                                (e = r));
                            void 0 !== e && this.Ou0(e, a)
                        }
                    }
                }
            }
    }
    OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleLevelUp, this.oVp), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RoleBreakUp, this.oVp), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.RoleSkillLevelUp, this.oVp), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WeaponRoleEquipChanged, this.oVp), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WeaponRoleLevelUp, this.oVp), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.WeaponRoleBreakUp, this.oVp), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnPlayerLevelChanged, this.x2e), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnItemRewardNotify, this.b0i), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.ActiveRole, this.To_), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.RoleSystemChangeRole, this.Co0), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnFunctionOpenUpdate, this.RQe), !0
    }
    OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleLevelUp, this.oVp), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RoleBreakUp, this.oVp), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.RoleSkillLevelUp, this.oVp), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WeaponRoleEquipChanged, this.oVp), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WeaponRoleLevelUp, this.oVp), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WeaponRoleBreakUp, this.oVp), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnPlayerLevelChanged, this.x2e), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnItemRewardNotify, this.b0i), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.ActiveRole, this.To_), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.RoleSystemChangeRole, this.Co0), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), !0
    }
    get Version() {
        return this.STg
    }
    get DevTargetRoleId() {
        return this.G7d
    }
    UpdateRoleDevConfig(e) {
        var t = e.omd,
            t = (t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevProsListConfig(t), e
                .RFd && this.nVp(e.RFd), e.TIg);
        t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevPropsProjectConfig(t), e
            .K7n && (this.STg = e.K7n)
    }
    UpdateDevTargetRoleId(e) {
        this.nVp(e), this.InvalidateNeedItemCache()
    }
    nVp(t) {
        if (!RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t)) {
            let e = !1;
            for (const i of ConfigManager_1.ConfigManager.RoleConfig.GetRoleList())
                if (1 === i.RoleType && i.Id === t) {
                    e = !0;
                    break
                } if (!e) return void(this.G7d = 0)
        }
        var e = ModelManager_1.ModelManager.RoleModel;
        if (e.IsMainRole(t)) {
            e = e.GetCurSelectMainRoleId();
            if (e && e !== t) return void(this.G7d = e)
        }
        this.G7d = t
    }
    IsShowInHotRoleList(e) {
        var t;
        return !!RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(e) && 4 !== (t = ConfigManager_1.ConfigManager
            .RoleDevConfig.GetRoleDevProsListConfig(e)
            .TypeId) && 0 !== t && (1 === t ? RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRoleValid(e) :
            2 === t ? RoleDevelopUtil_1.RoleDevelopUtil.IsCurrentVersionProspectRoleValid(e) : 3 === t ?
            RoleDevelopUtil_1.RoleDevelopUtil.IsReturningRoleValid(e) : !!RoleDevelopUtil_1.RoleDevelopUtil
            .GetHotRoleGachaId(e, !0))
    }
    sVp() {
        var e, t = [],
            i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleList(),
            r = ModelManager_1.ModelManager.RoleModel;
        for (const o of i) 1 !== o.RoleType || (e = o.Id, r.IsMainRole(e) && r.GetCurSelectMainRoleId() !==
            e) || !ModelManager_1.ModelManager.HandBookModel.GetRoleCanShowInHandBook(e) || RoleDevelopUtil_1
            .RoleDevelopUtil.IsRoleInProspectTime(e) || t.push(e);
        return t
    }
    GetRoleDevelopData(e) {
        return this.aVp(), this.iVp.get(e)
    }
    aVp() {
        if (!(0 < this.iVp.size)) {
            for (const i of ConfigManager_1.ConfigManager.RoleDevConfig.GetAllRoleDevProsListConfig()) {
                var e, t = i.Id;
                this.iVp.has(t) || 4 !== (e = ConfigManager_1.ConfigManager.RoleDevConfig
                        .GetRoleDevProsListConfig(t))
                    .TypeId && 0 !== e.TypeId && (RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t) && !
                        ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(t) ? Log_1.Log
                        .CheckError() && Log_1.Log.Error("RoleDev", 97, "跨版本前瞻角色未配置RoleDevProsProject", ["id",
                            t]) : 2 === e.TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(t) &&
                        !ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(t) ? Log_1.Log
                        .CheckError() && Log_1.Log.Error("RoleDev", 97, "在前瞻时间内的当前版本前瞻角色未配置RoleDevProsProject",
                            ["id", t]) : RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t) || ConfigManager_1
                        .ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(t) ? this.hVp(i.Id) : Log_1.Log
                        .CheckError() && Log_1.Log.Error("RoleDev", 97, "非前瞻的热门角色未配置RoleDevProject", ["id", t]))
            }
            for (const r of this.sVp()) this.iVp.has(r) || (ConfigManager_1.ConfigManager.RoleDevConfig
                .GetRoleDevProjectConfig(r) ? this.hVp(r) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "RoleDev", 97, "角色未配置RoleDevProject", ["id", r]))
        }
    }
    hVp(e) {
        var t = new RoleDevelopData_1.RoleDevelopData(e);
        return this.iVp.set(e, t), t
    }
    GetAllRoleDevelopData() {
        return this.aVp(), Array.from(this.iVp.values())
    }
    GetAllHotRoleDevelopData(e = !1) {
        var t = this.GetAllRoleDevelopData()
            .filter(e => RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(e.GetId()) && this.IsShowInHotRoleList(e
                .GetId()));
        return e && this.SortHotRoleDevelopData(t), t
    }
    SortHotRoleDevelopData(e) {
        e.sort((e, t) => {
            e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e.GetId()), t =
                ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(t.GetId());
            return (e?.SortId ?? Number.MAX_SAFE_INTEGER) - (t?.SortId ?? Number.MAX_SAFE_INTEGER)
        })
    }
    GetNormalRoleDevelopData() {
        return this.GetAllRoleDevelopData()
            .filter(e => !RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(e.GetId()) && !RoleDevelopUtil_1
                .RoleDevelopUtil.IsCurrentVersionProspectRoleInProspect(e.GetId()) && ModelManager_1
                .ModelManager.HandBookModel.GetRoleCanShowInHandBook(e.GetId()))
    }
    GetItemGroupRequirementState(e, t) {
        var i = e.Items?.filter(e => !RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e.ItemId));
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "---------> 计算道具组状态", ["Type", e.Type], [
                "Items", i.map(e => e.ItemId + ":" + e.Count)
            ]), !i || 0 === i.length) return 0;
        var r = ModelManager_1.ModelManager.InventoryModel,
            o = ModelManager_1.ModelManager.ComposePopupModel,
            n = ConfigManager_1.ConfigManager.RoleDevConfig,
            a = ConfigManager_1.ConfigManager.ItemConfig,
            s = [],
            l = new Map;
        let v = !0;
        for (const D of i) {
            var h = Math.max(0, r.GetItemCountByConfigId(D.ItemId) - (t?.get(D.ItemId) ?? 0)),
                _ = (h < D.Count && (v = !1), o.GetMaxGiftExchangeCount(D.ItemId)),
                f = h + _,
                p = n.GetItemJumpGroupConfig(D.ItemId)
                .SynthesisValue,
                d = a.GetConfig(D.ItemId)
                .QualityId,
                u = Math.max(0, D.Count - f),
                f = Math.max(0, f - D.Count),
                d = {
                    ItemId: D.ItemId,
                    QualityId: d,
                    Deficit: u,
                    NeededPoints: p * u,
                    AvailablePoints: p * f
                };
            s.push(d), l.set(D.ItemId, d), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97,
                "计算道具可用点数/所需点数", ["ItemId", D.ItemId], ["HaveCount", h], ["GiftCount", _], [
                    "AvailablePoints", d.AvailablePoints
                ], ["NeededPoints", d.NeededPoints])
        }
        if (v) return 0;
        s.sort((e, t) => e.QualityId - t.QualityId);
        for (const g of s)
            if (!(g.Deficit <= 0)) {
                if (g.NeededPoints <= 0) return 2;
                if (g.AvailablePoints >= g.NeededPoints) g.AvailablePoints -= g.NeededPoints;
                else if (!this.po0(g, l, t)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97,
                    "---------> 无法从材料中补齐，返回不满足状态", ["ItemId", g.ItemId]), 2
            } return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "---------> 从材料中补齐，返回可补齐状态"), 1
    }
    po0(e, t, i) {
        var r, o = e.NeededPoints - e.AvailablePoints;
        return o <= 0 || (r = new Set([e.ItemId]), this.gh0(o, e.ItemId, t, r, i) <= (e.AvailablePoints = 0))
    }
    gh0(e, t, i, r, o) {
        var n = ModelManager_1.ModelManager.ComposePopupModel,
            t = n.GetComposeMaterialList(t);
        if (!t || 0 === t.length) return e;
        var a = ModelManager_1.ModelManager.InventoryModel,
            s = ConfigManager_1.ConfigManager.RoleDevConfig,
            l = ConfigManager_1.ConfigManager.ItemConfig;
        let v = e;
        for (const p of t) {
            if (v <= 0) break;
            if (!r.has(p.ItemId)) {
                r.add(p.ItemId);
                let e = i.get(p.ItemId);
                if (!e) {
                    var h = s.GetItemJumpGroupConfig(p.ItemId);
                    if (!h) continue;
                    var _ = Math.max(0, a.GetItemCountByConfigId(p.ItemId) - (o?.get(p.ItemId) ?? 0)) + n
                        .GetMaxGiftExchangeCount(p.ItemId),
                        h = h.SynthesisValue,
                        f = l.GetConfig(p.ItemId)
                        ?.QualityId ?? 0;
                    e = {
                        ItemId: p.ItemId,
                        QualityId: f,
                        Deficit: 0,
                        NeededPoints: 0,
                        AvailablePoints: h * _
                    }, i.set(p.ItemId, e)
                }
                f = Math.min(e.AvailablePoints, v);
                e.AvailablePoints -= f, 0 < (v -= f) && (v = this.gh0(v, p.ItemId, i, r, o))
            }
        }
        return v
    }
    IsItemGroupCanBeSupplemented(e) {
        return 1 === this.GetItemGroupRequirementState(e)
    }
    GetItemRequirementState(e, t) {
        return RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e) || t <= ModelManager_1.ModelManager
            .InventoryModel.GetItemCountByConfigId(e) ? 0 : (t = this.Fu0(e, t), e = ConfigManager_1
                .ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e)
                ?.ItemType ?? 0, this.GetItemGroupRequirementState({
                    Type: e,
                    Items: t
                }))
    }
    IsItemCanBeSupplemented(e, t) {
        return 1 === this.GetItemRequirementState(e, t)
    }
    Fu0(e, t) {
        var t = [{
                ItemId: e,
                Count: t
            }],
            i = new Set([e]);
        return this.Nu0(e, i, t), t
    }
    Nu0(e, t, i) {
        var r, e = ModelManager_1.ModelManager.ComposePopupModel.GetComposeMaterialList(e);
        if (e)
            for (const o of e) t.has(o.ItemId) || (t.add(o.ItemId), 0 < (r = this.GetDevelopRoleNeedItemCount(o
                .ItemId)) && i.push({
                ItemId: o.ItemId,
                Count: r
            }), this.Nu0(o.ItemId, t, i))
    }
    IsDevelopRoleNeedItem(e) {
        return this.lVp()
            .has(e)
    }
    IsDevelopRoleNeedItemCanBeSupplemented(e) {
        return !!this.IsDevelopRoleNeedItem(e) && this.IsItemCanBeSupplemented(e, this
            .GetDevelopRoleNeedItemCount(e))
    }
    GetItemBelongingGroupRequirementState(e) {
        e = this.Vu0(e);
        return e ? this.GetItemGroupRequirementState(e) : 0
    }
    IsItemBelongingGroupCanBeSupplemented(e) {
        return 1 === this.GetItemBelongingGroupRequirementState(e)
    }
    Vu0(e) {
        e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e);
        if (e) {
            var t = e.ItemType,
                i = this.Hu0()
                .get(t);
            if (i) {
                const r = e.SubGroup;
                e = i.Items.filter(e => {
                    e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e.ItemId);
                    return void 0 !== e && e.SubGroup === r
                });
                if (0 !== e.length) return {
                    Type: t,
                    Items: e
                }
            }
        }
    }
    Hu0() {
        return this.ku0 || (this.ku0 = this.ju0()), this.ku0
    }
    ju0() {
        var t, i, r = new Map;
        for ([t, i] of this.lVp())
            if (!(i <= 0)) {
                var o = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(t);
                if (o) {
                    o = o.ItemType;
                    let e = r.get(o);
                    e || (e = {
                        Type: o,
                        Items: []
                    }, r.set(o, e)), e.Items.push({
                        ItemId: t,
                        Count: i
                    })
                }
            } return r
    }
    GetDevelopRoleNeedItemCount(e) {
        return this.lVp()
            .get(e) ?? 0
    }
    GetAllDevelopRoleNeedItems() {
        return Array.from(this.lVp(), ([e, t]) => ({
            ItemId: e,
            Count: t
        }))
    }
    GetAllDevelopRoleNeedItemGroups() {
        return RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(this
        .GetAllDevelopRoleNeedItems())
    }
    GetDevelopRoleItemMaterialType(e) {
        return ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e)
            ?.ItemType
    }
    CheckSettlementQuickJumpData(e, t) {
        var i = this.UQp(t);
        if (this.G7d && 0 !== t && !(e.length <= 0)) {
            var r = this.GetDevelopRoleIconPath();
            if (r) {
                i.RoleId = this.G7d, i.RoleIconPath = r;
                for (const a of e)
                    if (!(!a || a.ItemId <= 0 || a.Count <= 0) && this.IsDevelopRoleNeedItem(a.ItemId)) {
                        i.MatchedItemIds.push(a.ItemId);
                        var o = this.GetDevelopRoleItemMaterialType(a.ItemId);
                        if (void 0 !== o && 7 !== o && (1 !== o && 2 !== o || 1 === t)) {
                            i.NeedCheckItemIds.push(a.ItemId);
                            var o = this.GetDevelopRoleNeedItemCount(a.ItemId),
                                n = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(a.ItemId);
                            if (!(n + a.Count >= o)) {
                                n = Math.max(0, o - a.Count);
                                if (!this.IsItemCanBeSupplemented(a.ItemId, n)) return this.UQp(t)
                            }
                        }
                    } i.CanShow = 0 < i.MatchedItemIds.length
            }
        }
        return i
    }
    GetDevelopRoleDeficitDetectionIdSet() {
        this.SQp || (this.SQp = this.AQp());
        var e = new Set(this.SQp);
        for (const t of this.DQp()) e.add(t);
        return e
    }
    GetDevelopRoleNeedItemDeficitCount(e) {
        var t = this.GetDevelopRoleNeedItemCount(e),
            e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
        return Math.max(0, t - e)
    }
    GetDevelopRoleIconPath() {
        var e;
        return this.G7d && (e = this.GetRoleDevelopData(this.G7d)) ? e.GetDevelopRoleData()
            .GetRoleIconPath() : ""
    }
    GetDevelopRoleSmallIconPath() {
        var e;
        return this.G7d && (e = this.GetRoleDevelopData(this.G7d)) ? e.GetDevelopRoleData()
            .GetRoleSmallIconPath() : ""
    }
    GetDevelopRoleCircleIconPath() {
        var e;
        return this.G7d && (e = this.GetRoleDevelopData(this.G7d)) ? e.GetDevelopRoleData()
            .GetRoleCircleIconPath() : ""
    }
    GetRoleExpItemRequirementState() {
        var e = this.GetRoleDevelopData(this.G7d);
        if (!e) return 2;
        e = e.GetProjectData()
            .GetRoleUpgradeExp();
        if (e <= 0) return 0;
        var t = ModelManager_1.ModelManager.RoleModel,
            i = ModelManager_1.ModelManager.InventoryModel,
            r = ModelManager_1.ModelManager.ComposePopupModel;
        let o = 0,
            n = 0;
        for (const s of t.GetRoleCostExpList()) {
            var a = t.GetRoleExpItemExp(s.Id) ?? 0;
            o += a * i.GetCommonItemCount(s.Id), n += a * r.GetMaxGiftExchangeCount(s.Id)
        }
        return o >= e ? 0 : o + n >= e ? 1 : 2
    }
    GetWeaponExpItemRequirementState() {
        var e = this.GetRoleDevelopData(this.G7d);
        if (!e) return 2;
        e = e.GetProjectData()
            .GetWeaponUpgradeExp();
        if (e <= 0) return 0;
        var t = ModelManager_1.ModelManager.InventoryModel,
            i = ModelManager_1.ModelManager.ComposePopupModel,
            r = ModelManager_1.ModelManager.WeaponModel;
        let o = 0,
            n = 0;
        for (const s of r.GetWeaponExpItemConfigList()) {
            var a = r.GetWeaponItemExp(0, s.Id) ?? 0;
            o += a * t.GetCommonItemCount(s.Id), n += a * i.GetMaxGiftExchangeCount(s.Id)
        }
        return o >= e ? 0 : o + n >= e ? 1 : 2
    }
    GetExpItemRequirementState(t) {
        return ModelManager_1.ModelManager.RoleModel.GetRoleCostExpList()
            .some(e => e.Id === t) ? this.GetRoleExpItemRequirementState() : ModelManager_1.ModelManager
            .WeaponModel.GetWeaponExpItemConfigList()
            .some(e => e.Id === t) ? this.GetWeaponExpItemRequirementState() : 2
    }
    InvalidateNeedItemCache() {
        this.rVp = void 0, this.ku0 = void 0, this.SQp = void 0, this.ClearWorldDropTip(), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RoleDevelopNeedItemsChanged)
    }
    GetDevelopRoleHaveItemCount(e) {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e)
    }
    GetDevelopRoleHaveAndNeedCount(e) {
        return {
            HaveCount: this.GetDevelopRoleHaveItemCount(e),
            NeedCount: this.GetDevelopRoleNeedItemCount(e)
        }
    }
    qu0(e) {
        var t = new Map,
            i = e.gws;
        if (i)
            for (const a of Object.keys(i)) {
                var r = i[a]?.O9n;
                if (r)
                    for (const s of r) {
                        var o = s.L8n ?? 0,
                            n = s.m9n ?? 0;
                        o <= 0 || n <= 0 || t.set(o, (t.get(o) ?? 0) + n)
                    }
            }
        return t
    }
    Gu0(e, t) {
        var i = this.GetDevelopRoleNeedItemCount(e),
            r = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
        r - t < i && i <= r && RoleDevelopWorldDropEnoughTipsController_1
            .RoleDevelopWorldDropEnoughTipsController.TryShow(e, e)
    }
    Ou0(e, t) {
        var i, r = this.Vu0(e);
        r && (i = e => 0 === e || 1 === e, t = this.GetItemGroupRequirementState(r, t), r = this
            .GetItemGroupRequirementState(r), !i(t)) && i(r) && this.BQp(e)
    }
    BQp(e) {
        var t = this.kQp(e);
        void 0 !== t && RoleDevelopWorldDropEnoughTipsController_1.RoleDevelopWorldDropEnoughTipsController
            .TryShow(e, t)
    }
    kQp(e) {
        var t = ModelManager_1.ModelManager.ComposePopupModel,
            i = ConfigManager_1.ConfigManager.ItemConfig,
            r = new Set,
            o = [e];
        for (r.add(e); 0 < o.length;) {
            var n = o.shift(),
                n = t.GetComposeMaterialList(n);
            if (n && !(n.length <= 0))
                for (const l of n) {
                    var a = l.ItemId;
                    a && !r.has(a) && (r.add(a), o.push(a))
                }
        }
        if (!(r.size < 2)) {
            var s = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel > RoleDevelopDefine_1
                .ROLE_DEVELOP_WORLD_DROP_PROMPT_GOLD_SOAR_LEVEL_THRESHOLD ? 5 : 4;
            for (const v of r)
                if ((i.GetConfig(v)
                        ?.QualityId ?? 0) === s) return v
        }
        return e
    }
    EnqueueWorldDropTip(e, t) {
        return !this.TQp.has(e) && (this.TQp.add(e), this.IQp.push({
            ItemId: e,
            DisplayItemId: t
        }), !0)
    }
    AdvanceWorldDropTipToNext() {
        var e = this.IQp.shift();
        return e ? (this.RQp = e, this.LQp = !0) : (this.RQp = void 0, this.LQp = !1)
    }
    GetWorldDropTipCurrentEntry() {
        return this.RQp
    }
    get IsWorldDropTipShowing() {
        return this.LQp
    }
    set IsWorldDropTipShowing(e) {
        this.LQp = e
    }
    HasPendingWorldDropTip() {
        return 0 < this.IQp.length
    }
    ClearWorldDropTip() {
        this.IQp.length = 0, this.TQp.clear(), this.RQp = void 0, this.LQp = !1
    }
    lVp() {
        return this.rVp || (this.rVp = this._Vp()), this.rVp
    }
    _Vp() {
        var e = new Map,
            t = this.GetRoleDevelopData(this.G7d);
        if (t) {
            t = t.GetProjectData();
            for (const i of [t.GetRoleUpgradeNeedItems(), t.GetRoleBreachNeedItems(), t
                    .GetWeaponUpgradeNeedItems(), t.GetWeaponBreachNeedItems(), t.GetSkillPlanNeedItems()
                ])
                for (const r of i) e.set(r.ItemId, (e.get(r.ItemId) ?? 0) + r.Count)
        }
        return e
    }
    AQp() {
        var e = new Set;
        if (this.G7d) {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig;
            if (t)
                for (var [i, r] of this.lVp())
                    if (!RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(i)) {
                        var o = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i);
                        if (!(o >= r)) {
                            o = t.GetItemJumpGroupConfig(i);
                            if (o) {
                                r = o.ItemType;
                                if (!(r < 1 || 5 < r)) {
                                    i = o.DetectionType;
                                    if (1 === i || 2 === i) {
                                        r = o.DetectionID;
                                        if (r && !(r.length <= 0))
                                            for (const n of r) n && e.add(n)
                                    }
                                }
                            }
                        }
                    }
        }
        return e
    }
    DQp() {
        var e = new Set;
        if (this.G7d) {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig;
            if (t) {
                var i = RoleDevelopUtil_1.RoleDevelopUtil.GetDefaultRecommendFetterGroupId(this.G7d);
                if (i) {
                    t = t.GetPhantomJumpGroupConfig(i)
                        ?.PhantomJumpId;
                    if (t && !(t.length <= 0))
                        for (const r of t) r && e.add(r)
                }
            }
        }
        return e
    }
    UQp(e) {
        return {
            CanShow: !1,
            RoleId: 0,
            RoleIconPath: "",
            MatchedItemIds: [],
            NeedCheckItemIds: [],
            SourceDungeonType: e
        }
    }
}
exports.RoleDevelopModel = RoleDevelopModel;
//# sourceMappingURL=RoleDevelopModel.js.map
