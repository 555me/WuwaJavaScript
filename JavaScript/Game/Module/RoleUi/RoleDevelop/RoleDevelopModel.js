"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RoleDevelopData_1 = require("./Data/RoleDevelopData"),
    RoleDevelopDefine_1 = require("./RoleDevelopDefine"),
    RoleDevelopUtil_1 = require("./RoleDevelopUtil"),
    RoleDevelopWorldDropEnoughTipsController_1 = require("./RoleDevelopWorldDropEnoughTips/RoleDevelopWorldDropEnoughTipsController");
class RoleDevelopModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.G7d = 0, this.STg = "", this.lGp = new Map, this._Gp = void 0, this.z8p = void 0, this.J8p = void 0, this.Z8p = void 0, this.e7p = [], this.t7p = new Set, this.i7p = void 0, this.r7p = !1, this.uGp = e => {
            e === this.G7d && this.InvalidateNeedItemCache()
        }, this.x2e = () => {
            this.InvalidateNeedItemCache()
        }, this.To_ = e => {
            0 !== this.lGp.size && (!this.lGp.has(e) && ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e) && this.gGp(e), this.InvalidateNeedItemCache())
        }, this.yKp = e => {
            if (ModelManager_1.ModelManager.RoleModel.IsMainRole(e) && 0 !== this.lGp.size) {
                for (var [t] of this.lGp)
                    if (ModelManager_1.ModelManager.RoleModel.IsMainRole(t) && t !== e) {
                        this.lGp.delete(t);
                        break
                    }! this.lGp.has(e) && ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e) && this.gGp(e), 0 !== this.G7d && ModelManager_1.ModelManager.RoleModel.IsMainRole(this.G7d) && this.G7d !== e && this.cGp(e), this.InvalidateNeedItemCache()
            }
        }, this.qdi = (t, i) => {
            if (this.G7d && this.J8p && this.Z8p && !(t <= 0 || this.J8p.has(t))) {
                var r = this.GetDevelopRoleNeedItemCount(t);
                if (!(r <= 0 || r <= i)) {
                    i = ConfigManager_1.ConfigManager.RoleDevConfig;
                    if (i) {
                        i = i.GetItemJumpGroupConfig(t)?.ItemType;
                        if (6 === i || 7 === i) {
                            let e = void 0;
                            7 === i && (e = this.o7p(t, ModelManager_1.ModelManager.ComposePopupModel), this.Z8p.set(e, (this.Z8p.get(e) ?? 0) + 1)), this.J8p.set(t, {
                                ItemType: i,
                                ChainKey: e,
                                NeedCount: r
                            }), this.t7p.delete(t)
                        }
                    }
                }
            }
        }, this.b0i = e => {
            if (e && this.G7d) {
                var t = new Map,
                    i = e.gws;
                if (i) {
                    for (const s of Object.keys(i)) {
                        var r = i[s];
                        if (r) {
                            r = r.O9n;
                            if (r)
                                for (const l of r) {
                                    var o = l.L8n ?? 0,
                                        n = l.m9n ?? 0;
                                    o <= 0 || n <= 0 || t.set(o, (t.get(o) ?? 0) + n)
                                }
                        }
                    }
                    if (!(t.size <= 0) && (this.n7p(t), this.J8p) && !(this.J8p.size <= 0))
                        for (var [a] of t) this.s7p(a)
                }
            }
        }
    }
    OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleLevelUp, this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleBreakUp, this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSkillLevelUp, this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleEquipChanged, this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleLevelUp, this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleBreakUp, this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerLevelChanged, this.x2e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemRewardNotify, this.b0i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveRole, this.To_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSystemChangeRole, this.yKp), !0
    }
    OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleLevelUp, this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleBreakUp, this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSkillLevelUp, this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleEquipChanged, this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleLevelUp, this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleBreakUp, this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerLevelChanged, this.x2e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemRewardNotify, this.b0i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveRole, this.To_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSystemChangeRole, this.yKp), !0
    }
    get Version() {
        return this.STg
    }
    get DevTargetRoleId() {
        return this.G7d
    }
    UpdateRoleDevConfig(e) {
        var t = e.omd,
            t = (t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevProsListConfig(t), e.RFd && this.cGp(e.RFd), e.TIg);
        t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevPropsProjectConfig(t), e.K7n && (this.STg = e.K7n)
    }
    UpdateDevTargetRoleId(e) {
        this.cGp(e), this.InvalidateNeedItemCache()
    }
    cGp(t) {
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
        return !(!RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(e) || (t = RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaId(e, !0), !RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(e) && !t) || 4 === (t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId) || 0 === t || 1 === t && !RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(e))
    }
    dGp() {
        var e, t = [],
            i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleList(),
            r = ModelManager_1.ModelManager.RoleModel;
        for (const o of i) 1 !== o.RoleType || (e = o.Id, r.IsMainRole(e) && r.GetCurSelectMainRoleId() !== e) || !ModelManager_1.ModelManager.HandBookModel.GetRoleCanShowInHandBook(e) || RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(e) || t.push(e);
        return t
    }
    GetRoleDevelopData(e) {
        return this.mGp(), this.lGp.get(e)
    }
    mGp() {
        if (!(0 < this.lGp.size)) {
            for (const i of ConfigManager_1.ConfigManager.RoleDevConfig.GetAllRoleDevProsListConfig()) {
                var e, t = i.Id;
                this.lGp.has(t) || 4 !== (e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(t)).TypeId && 0 !== e.TypeId && (RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t) && !ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97, "跨版本前瞻角色未配置RoleDevProsProject", ["id", t]) : 2 === e.TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(t) && !ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97, "在前瞻时间内的当前版本前瞻角色未配置RoleDevProsProject", ["id", t]) : RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t) || ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(t) ? this.gGp(i.Id) : Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97, "非前瞻的热门角色未配置RoleDevProject", ["id", t]))
            }
            for (const r of this.dGp()) this.lGp.has(r) || (ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(r) ? this.gGp(r) : Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97, "角色未配置RoleDevProject", ["id", r]))
        }
    }
    gGp(e) {
        var t = new RoleDevelopData_1.RoleDevelopData(e);
        return this.lGp.set(e, t), t
    }
    GetAllRoleDevelopData() {
        return this.mGp(), Array.from(this.lGp.values())
    }
    GetAllHotRoleDevelopData() {
        return this.GetAllRoleDevelopData().filter(e => RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(e.GetId()) && this.IsShowInHotRoleList(e.GetId()))
    }
    GetNormalRoleDevelopData() {
        return this.GetAllRoleDevelopData().filter(e => !RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(e.GetId()) && !RoleDevelopUtil_1.RoleDevelopUtil.IsCurrentVersionProspectRole(e.GetId()))
    }
    GetItemGroupRequirementState(e) {
        e = e.Items?.filter(e => !RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e.ItemId));
        if (!e || 0 === e.length) return 0;
        var t = ModelManager_1.ModelManager.InventoryModel,
            i = ModelManager_1.ModelManager.ComposePopupModel,
            r = ConfigManager_1.ConfigManager.RoleDevConfig,
            o = ConfigManager_1.ConfigManager.ItemConfig,
            n = [],
            a = new Map;
        let s = !0;
        for (const _ of e) {
            var l = t.GetItemCountByConfigId(_.ItemId),
                v = (l < _.Count && (s = !1), i.GetMaxGiftExchangeCount(_.ItemId)),
                l = l + v,
                v = r.GetItemJumpGroupConfig(_.ItemId).SynthesisValue,
                h = o.GetConfig(_.ItemId).QualityId,
                f = Math.max(0, _.Count - l),
                l = Math.max(0, l - _.Count),
                h = {
                    ItemId: _.ItemId,
                    QualityId: h,
                    Deficit: f,
                    NeededPoints: v * f,
                    AvailablePoints: v * l
                };
            n.push(h), a.set(_.ItemId, h)
        }
        if (s) return 0;
        n.sort((e, t) => e.QualityId - t.QualityId);
        for (const p of n)
            if (!(p.Deficit <= 0)) {
                if (p.NeededPoints <= 0) return 2;
                if (p.AvailablePoints >= p.NeededPoints) p.AvailablePoints -= p.NeededPoints;
                else if (!this.SKp(p, a)) return 2
            } return 1
    }
    SKp(e, t) {
        var i = ModelManager_1.ModelManager.ComposePopupModel,
            r = i.GetComposeMaterialList(e.ItemId);
        if (!r || 0 === r.length) return !1;
        var o = ModelManager_1.ModelManager.InventoryModel,
            n = ConfigManager_1.ConfigManager.RoleDevConfig,
            a = ConfigManager_1.ConfigManager.ItemConfig;
        let s = e.NeededPoints - e.AvailablePoints;
        for (const f of r) {
            let e = t.get(f.ItemId);
            if (!e) {
                var l = o.GetItemCountByConfigId(f.ItemId) + i.GetMaxGiftExchangeCount(f.ItemId),
                    v = n.GetItemJumpGroupConfig(f.ItemId);
                if (!v || l <= 0) continue;
                var v = v.SynthesisValue,
                    h = a.GetConfig(f.ItemId)?.QualityId ?? 0;
                e = {
                    ItemId: f.ItemId,
                    QualityId: h,
                    Deficit: 0,
                    NeededPoints: 0,
                    AvailablePoints: v * l
                }, t.set(f.ItemId, e)
            }
            h = Math.min(e.AvailablePoints, s);
            if (e.AvailablePoints -= h, (s -= h) <= 0) break
        }
        return s <= 0
    }
    IsItemGroupCanBeSupplemented(e) {
        return 1 === this.GetItemGroupRequirementState(e)
    }
    GetItemRequirementState(e, r) {
        if (RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e)) return 0;
        var o = ModelManager_1.ModelManager.InventoryModel,
            n = ModelManager_1.ModelManager.ComposePopupModel,
            a = ConfigManager_1.ConfigManager.RoleDevConfig,
            s = o.GetItemCountByConfigId(e);
        if (r <= s) return 0;
        s += n.GetMaxGiftExchangeCount(e);
        if (!(r <= s)) {
            var l = a.GetItemJumpGroupConfig(e).SynthesisValue;
            if (l <= 0) return 2;
            let t = l * (r - s),
                i = e;
            for (var v = new Set([e]); 0 < t;) {
                var h = n.GetComposeMaterialList(i);
                if (!h || 0 === h.length) return 2;
                let e = void 0;
                for (const D of h) {
                    var f = a.GetItemJumpGroupConfig(D.ItemId)?.SynthesisValue ?? 0,
                        _ = o.GetItemCountByConfigId(D.ItemId),
                        p = n.GetMaxGiftExchangeCount(D.ItemId);
                    if ((t -= f * (_ + p)) <= 0) return 1;
                    e = D.ItemId
                }
                if (void 0 === e || v.has(e)) return 2;
                v.add(e), i = e
            }
        }
        return 1
    }
    IsItemCanBeSupplemented(e, t) {
        return 1 === this.GetItemRequirementState(e, t)
    }
    IsDevelopRoleNeedItem(e) {
        return this.fGp().has(e)
    }
    IsDevelopRoleNeedItemCanBeSupplemented(e) {
        return !!this.IsDevelopRoleNeedItem(e) && this.IsItemCanBeSupplemented(e, this.GetDevelopRoleNeedItemCount(e))
    }
    GetDevelopRoleNeedItemCount(e) {
        return this.fGp().get(e) ?? 0
    }
    GetAllDevelopRoleNeedItems() {
        return Array.from(this.fGp(), ([e, t]) => ({
            ItemId: e,
            Count: t
        }))
    }
    GetAllDevelopRoleNeedItemGroups() {
        return RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(this.GetAllDevelopRoleNeedItems())
    }
    GetDevelopRoleItemMaterialType(e) {
        return ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e)?.ItemType
    }
    CheckSettlementQuickJumpData(e, t) {
        var i = this.a7p(t);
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
                                if (!this.IsItemCanBeSupplemented(a.ItemId, n)) return this.a7p(t)
                            }
                        }
                    } i.CanShow = 0 < i.MatchedItemIds.length
            }
        }
        return i
    }
    GetDevelopRoleDeficitDetectionIdSet() {
        this.z8p || (this.z8p = this.h7p());
        var e = new Set(this.z8p);
        for (const t of this.l7p()) e.add(t);
        return e
    }
    GetDevelopRoleNeedItemDeficitCount(e) {
        var t = this.GetDevelopRoleNeedItemCount(e),
            e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
        return Math.max(0, t - e)
    }
    GetDevelopRoleIconPath() {
        var e;
        return this.G7d && (e = this.GetRoleDevelopData(this.G7d)) ? e.GetDevelopRoleData().GetRoleIconPath() : ""
    }
    GetDevelopRoleCircleIconPath() {
        var e;
        return this.G7d && (e = this.GetRoleDevelopData(this.G7d)) ? e.GetDevelopRoleData().GetRoleCircleIconPath() : ""
    }
    GetRoleExpItemRequirementState() {
        var e = this.GetRoleDevelopData(this.G7d);
        if (!e) return 2;
        e = e.GetProjectData().GetRoleUpgradeExp();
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
        e = e.GetProjectData().GetWeaponUpgradeExp();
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
        return ModelManager_1.ModelManager.RoleModel.GetRoleCostExpList().some(e => e.Id === t) ? this.GetRoleExpItemRequirementState() : ModelManager_1.ModelManager.WeaponModel.GetWeaponExpItemConfigList().some(e => e.Id === t) ? this.GetWeaponExpItemRequirementState() : 2
    }
    InvalidateNeedItemCache() {
        this._Gp = void 0, this.z8p = void 0, this.J8p = void 0, this.Z8p = void 0, this.ClearWorldDropTip(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleDevelopNeedItemsChanged)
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
    n7p(e) {
        this.J8p && this.Z8p || this._7p(e)
    }
    _7p(e) {
        var t = new Map,
            i = new Map;
        if (this.G7d) {
            var r = ConfigManager_1.ConfigManager.RoleDevConfig;
            if (r) {
                var o, n, a = ModelManager_1.ModelManager.InventoryModel,
                    s = ModelManager_1.ModelManager.ComposePopupModel;
                for ([o, n] of this.fGp())
                    if (!(n <= 0)) {
                        var l = a.GetItemCountByConfigId(o) - (e?.get(o) ?? 0);
                        if (!(l >= n)) {
                            l = r.GetItemJumpGroupConfig(o)?.ItemType;
                            if (6 === l || 7 === l) {
                                let e = void 0;
                                7 === l && (e = this.o7p(o, s), i.set(e, (i.get(e) ?? 0) + 1)), t.set(o, {
                                    ItemType: l,
                                    ChainKey: e,
                                    NeedCount: n
                                })
                            }
                        }
                    }
            }
        }
        this.J8p = t, this.Z8p = i
    }
    o7p(e, t) {
        var i = new Set,
            r = [e];
        for (i.add(e); 0 < r.length;) {
            var o = r.shift(),
                o = t.GetComposeMaterialList(o);
            if (o && !(o.length <= 0))
                for (const s of o) {
                    var n = s.ItemId;
                    n && !i.has(n) && (i.add(n), r.push(n))
                }
        }
        let a = e;
        for (const l of i) l < a && (a = l);
        return a
    }
    s7p(e) {
        var t, i = this.J8p?.get(e);
        !i || this.GetDevelopRoleHaveItemCount(e) < i.NeedCount || (this.J8p.delete(e), 6 === i.ItemType ? RoleDevelopWorldDropEnoughTipsController_1.RoleDevelopWorldDropEnoughTipsController.TryShow(e, e) : void 0 !== (i = i.ChainKey) && this.Z8p ? (t = (this.Z8p.get(i) ?? 1) - 1) <= 0 ? (this.Z8p.delete(i), this.u7p(e)) : this.Z8p.set(i, t) : this.u7p(e))
    }
    u7p(e) {
        var t = this.c7p(e);
        void 0 !== t && RoleDevelopWorldDropEnoughTipsController_1.RoleDevelopWorldDropEnoughTipsController.TryShow(e, t)
    }
    c7p(e) {
        var t = ModelManager_1.ModelManager.ComposePopupModel;
        const i = ConfigManager_1.ConfigManager.ItemConfig;
        var r = new Set,
            o = [e];
        for (r.add(e); 0 < o.length;) {
            var n = o.shift(),
                n = t.GetComposeMaterialList(n);
            if (n && !(n.length <= 0))
                for (const s of n) {
                    var a = s.ItemId;
                    a && !r.has(a) && (r.add(a), o.push(a))
                }
        }
        if (!(r.size < 2)) return e = Array.from(r).sort((e, t) => {
            e = i.GetConfig(e)?.QualityId ?? 0;
            return (i.GetConfig(t)?.QualityId ?? 0) - e
        }), ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel > RoleDevelopDefine_1.ROLE_DEVELOP_WORLD_DROP_PROMPT_GOLD_SOAR_LEVEL_THRESHOLD ? e[0] : e[1]
    }
    EnqueueWorldDropTip(e, t) {
        return !this.t7p.has(e) && (this.t7p.add(e), this.e7p.push({
            ItemId: e,
            DisplayItemId: t
        }), !0)
    }
    AdvanceWorldDropTipToNext() {
        var e = this.e7p.shift();
        return e ? (this.i7p = e, this.r7p = !0) : (this.i7p = void 0, this.r7p = !1)
    }
    GetWorldDropTipCurrentEntry() {
        return this.i7p
    }
    get IsWorldDropTipShowing() {
        return this.r7p
    }
    set IsWorldDropTipShowing(e) {
        this.r7p = e
    }
    HasPendingWorldDropTip() {
        return 0 < this.e7p.length
    }
    ClearWorldDropTip() {
        this.e7p.length = 0, this.t7p.clear(), this.i7p = void 0, this.r7p = !1
    }
    fGp() {
        return this._Gp || (this._Gp = this.CGp()), this._Gp
    }
    CGp() {
        var e = new Map,
            t = this.GetRoleDevelopData(this.G7d);
        if (t) {
            t = t.GetProjectData();
            for (const i of [t.GetRoleUpgradeNeedItems(), t.GetRoleBreachNeedItems(), t.GetWeaponUpgradeNeedItems(), t.GetWeaponBreachNeedItems(), t.GetSkillPlanNeedItems()])
                for (const r of i) e.set(r.ItemId, (e.get(r.ItemId) ?? 0) + r.Count)
        }
        return e
    }
    h7p() {
        var e = new Set;
        if (this.G7d) {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig;
            if (t)
                for (var [i, r] of this.fGp()) {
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
    l7p() {
        var e = new Set;
        if (this.G7d) {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig;
            if (t) {
                var i = RoleDevelopUtil_1.RoleDevelopUtil.GetDefaultRecommendFetterGroupId(this.G7d);
                if (i) {
                    t = t.GetPhantomJumpGroupConfig(i)?.PhantomJumpId;
                    if (t && !(t.length <= 0))
                        for (const r of t) r && e.add(r)
                }
            }
        }
        return e
    }
    a7p(e) {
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