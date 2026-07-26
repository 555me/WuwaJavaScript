"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleDevelopModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
RoleDevelopData_1 = require("./Data/RoleDevelopData");
RoleDevelopDefine_1 = require("./RoleDevelopDefine");
RoleDevelopUtil_1 = require("./RoleDevelopUtil");
RoleDevelopWorldDropEnoughTipsController_1 = require("./RoleDevelopWorldDropEnoughTips/RoleDevelopWorldDropEnoughTipsController");
class RoleDevelopModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.G7d = 0;
        this.STg = "";
        this.aVp = new Map;
        this.hVp = void 0;
        this.qsv = void 0;
        this.PQp = void 0;
        this.Hu0 = void 0;
        this.Osv = void 0;
        this.DQp = [];
        this.xQp = new Set;
        this.BQp = void 0;
        this.kQp = !1;
        this.SelectFetterGroupId = 0;
        this.SelectFirstVisionMonsterId = 0;
        this.lVp = e =>
        {
            e === this.G7d && this.InvalidateNeedItemCache()
        };
        this.x2e = () =>
        {
            this.InvalidateNeedItemCache()
        };
        this.To_ = e =>
        {
            0 !== this.aVp.size && (!this.aVp.has(e) && ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e) && this.dVp(e); this.InvalidateNeedItemCache())
        };
        this.So0 = e =>
        {
            if (ModelManager_1.ModelManager.RoleModel.IsMainRole(e) && 0 !== this.aVp.size)
            {
                for (var [t] of this.aVp)
                    if (ModelManager_1.ModelManager.RoleModel.IsMainRole(t) && t !== e)
                    {
                        this.aVp.delete(t);
                        break
                    }! this.aVp.has(e) && ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e) && this.dVp(e), 0 !== this.G7d && ModelManager_1.ModelManager.RoleModel.IsMainRole(this.G7d) && this.G7d !== e && this._Vp(e);
                this.InvalidateNeedItemCache()
            }
        };
        this.RQe = (e, t) =>
        {
            10097 === e && t && void 0 !== (e = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId()) && ControllerHolder_1.ControllerHolder.RoleController.LogRoleDevelopSkillRecommendClick(e, !0)
        };
        this.qdi = (e, t) =>
        {
            this.G7d && this.GetNeedItemChainItemSet().has(e) && this.InvalidateNeedItemCache();
            this.G7d && (this.IsDevelopRoleNeedItem(e) || this.GetNeedItemChainItemSet().has(e)) && (this.PQp = void 0);
            this.xQp.has(e) && this.G7d && this.IsDevelopRoleNeedItem(e) && (t < this.GetDevelopRoleNeedItemCount(e) || (t = this.Xu0(e)) && 0 !== (t = this.GetItemGroupRequirementState(t)) && 1 !== t) && this.xQp.delete(e)
        };
        this.b0i = t =>
        {
            if (t && this.G7d)
            {
                t = this.ju0(t);
                if (!(t.size <= 0))
                {
                    var i = ConfigManager_1.ConfigManager.RoleDevConfig;
                    if (i)
                    {
                        var o, r, n;
                        a = new Map;
                        let e = void 0;
                        for ([o, r] of t) this.IsDevelopRoleNeedItem(o) && (6 !== (n = i.GetItemJumpGroupConfig(o)?.ItemType) && 7 !== n || (a.set(o, r), void 0 === e && (e = o)));
                        void 0 !== e && this.Wu0(e, a)
                    }
                }
            }
        }
    }
    OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleLevelUp; this.lVp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleBreakUp; this.lVp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSkillLevelUp; this.lVp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleEquipChanged; this.lVp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleLevelUp; this.lVp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleBreakUp; this.lVp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerLevelChanged; this.x2e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemRewardNotify; this.b0i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveRole; this.To_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSystemChangeRole; this.So0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), !0
    }
    OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleLevelUp; this.lVp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleBreakUp; this.lVp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSkillLevelUp; this.lVp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleEquipChanged; this.lVp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleLevelUp; this.lVp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleBreakUp; this.lVp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerLevelChanged; this.x2e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemRewardNotify; this.b0i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveRole; this.To_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSystemChangeRole; this.So0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), !0
    }
    get Version()
    {
        return this.STg
    }
    get DevTargetRoleId()
    {
        return this.G7d
    }
    UpdateRoleDevConfig(e)
    {
        var t = e.omd;
        t = (t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevProsListConfig(t), e.RFd && this._Vp(e.RFd), e.TIg);
        t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevPropsProjectConfig(t), e.K7n && (this.STg = e.K7n)
    }
    UpdateDevTargetRoleId(e)
    {
        this._Vp(e);
        this.InvalidateNeedItemCache()
    }
    _Vp(t)
    {
        if (!RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t))
        {
            let e = !1;
            for (const i of ConfigManager_1.ConfigManager.RoleConfig.GetRoleList())
                if (1 === i.RoleType && i.Id === t)
                {
                    e = !0;
                    break
                } if (!e) return void(this.G7d = 0)
        }
        var e = ModelManager_1.ModelManager.RoleModel;
        if (e.IsMainRole(t))
        {
            e = e.GetCurSelectMainRoleId();
            if (e && e !== t) return void(this.G7d = e)
        }
        this.G7d = t
    }
    IsShowInHotRoleList(e)
    {
        var t;
        return !!RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(e) && 4 !== (t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e).TypeId) && 0 !== t && (1 === t ? RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRoleValid(e) : 2 === t ? RoleDevelopUtil_1.RoleDevelopUtil.IsCurrentVersionProspectRoleValid(e) : 3 === t ? RoleDevelopUtil_1.RoleDevelopUtil.IsReturningRoleValid(e) : !!RoleDevelopUtil_1.RoleDevelopUtil.GetHotRoleGachaId(e, !0))
    }
    uVp()
    {
        var e;
        t = [];
        i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleList();
        o = ModelManager_1.ModelManager.RoleModel;
        for (const r of i) 1 !== r.RoleType || (e = r.Id, o.IsMainRole(e) && o.GetCurSelectMainRoleId() !== e) || !ModelManager_1.ModelManager.HandBookModel.GetRoleCanShowInHandBook(e) || RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(e) || t.push(e);
        return t
    }
    GetRoleDevelopData(e)
    {
        return this.cVp();
        this.aVp.get(e)
    }
    cVp()
    {
        if (!(0 < this.aVp.size))
        {
            for (const i of ConfigManager_1.ConfigManager.RoleDevConfig.GetAllRoleDevProsListConfig())
            {
                var e;
                t = i.Id;
                this.aVp.has(t) || 4 !== (e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(t)).TypeId && 0 !== e.TypeId && (RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t) && !ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 98, "跨版本前瞻角色未配置RoleDevProsProject", ["id", t]) : 2 === e.TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(t) && !ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 98, "在前瞻时间内的当前版本前瞻角色未配置RoleDevProsProject", ["id", t]) : RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t) || ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(t) ? this.dVp(i.Id) : Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 98, "非前瞻的热门角色未配置RoleDevProject", ["id", t]))
            }
            for (const o of this.uVp()) this.aVp.has(o) || (ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(o) ? this.dVp(o) : Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 98, "角色未配置RoleDevProject", ["id", o]))
        }
    }
    dVp(e)
    {
        var t = new RoleDevelopData_1.RoleDevelopData(e);
        return this.aVp.set(e, t), t
    }
    GetAllRoleDevelopData()
    {
        return this.cVp(), Array.from(this.aVp.values())
    }
    GetAllHotRoleDevelopData(e = !1)
    {
        var t = this.GetAllRoleDevelopData().filter(e => RoleDevelopUtil_1.RoleDevelopUtil.IsHotRole(e.GetId()) && this.IsShowInHotRoleList(e.GetId()));
        return e && this.SortHotRoleDevelopData(t), t
    }
    SortHotRoleDevelopData(e)
    {
        e.sort((e, t) =>
        {
            e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(e.GetId());
            t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(t.GetId());
            return (e?.SortId ?? Number.MAX_SAFE_INTEGER) - (t?.SortId ?? Number.MAX_SAFE_INTEGER)
        })
    }
    GetNormalRoleDevelopData()
    {
        return this.GetAllRoleDevelopData().filter(e => !RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(e.GetId()) && !RoleDevelopUtil_1.RoleDevelopUtil.IsCurrentVersionProspectRoleInProspect(e.GetId()) && ModelManager_1.ModelManager.HandBookModel.GetRoleCanShowInHandBook(e.GetId()))
    }
    GetItemGroupRequirementState(e, t)
    {
        var i = e.Items?.filter(e => !RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e.ItemId));
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 98, "---------\x3e 计算道具组状态", ["Type", e.Type], ["Items", i.map(e => e.ItemId + ":" + e.Count)]), !i || 0 === i.length) return 0;
        var o = ModelManager_1.ModelManager.InventoryModel;
        r = ModelManager_1.ModelManager.ComposePopupModel;
        n = ConfigManager_1.ConfigManager.RoleDevConfig;
        a = ConfigManager_1.ConfigManager.ItemConfig;
        s = [];
        l = new Map;
        let v = !0;
        for (const u of i)
        {
            var h = Math.max(0; o.GetItemCountByConfigId(u.ItemId) - (t?.get(u.ItemId) ?? 0));
            _ = (h < u.Count && (v = !1); r.GetMaxGiftExchangeCount(u.ItemId));
            f = h + _;
            p = n.GetItemJumpGroupConfig(u.ItemId).SynthesisValue;
            g = a.GetConfig(u.ItemId).QualityId;
            d = Math.max(0, u.Count - f);
            f = Math.max(0, f - u.Count);
            g = {
                ItemId: u.ItemId,
                QualityId: g,
                Deficit: d,
                NeededPoints: p * d,
                AvailablePoints: p * f
            };
            s.push(g), l.set(u.ItemId, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 98, "计算道具可用点数/所需点数", ["ItemId", u.ItemId], ["HaveCount", h], ["GiftCount", _], ["AvailablePoints", g.AvailablePoints], ["NeededPoints", g.NeededPoints])
        }
        if (v) return 0;
        s.sort((e, t) => e.QualityId - t.QualityId);
        for (const D of s)
            if (!(D.Deficit <= 0))
            {
                if (D.NeededPoints <= 0) return 2;
                if (D.AvailablePoints >= D.NeededPoints) D.AvailablePoints -= D.NeededPoints;
                else if (!this.Mo0(D, l, t)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 98, "---------\x3e 无法从材料中补齐，返回不满足状态", ["ItemId", D.ItemId]), 2
            } return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 98, "---------\x3e 从材料中补齐，返回可补齐状态"), 1
    }
    Mo0(e, t, i)
    {
        var o;
        r = e.NeededPoints - e.AvailablePoints;
        return r <= 0 || (o = new Set([e.ItemId]); this.Eh0(r, e.ItemId, t, o, i) <= (e.AvailablePoints = 0))
    }
    Eh0(e, t, i, o, r)
    {
        var n = ModelManager_1.ModelManager.ComposePopupModel;
        t = n.GetComposeMaterialList(t);
        if (!t || 0 === t.length) return e;
        var a = ModelManager_1.ModelManager.InventoryModel;
        s = ConfigManager_1.ConfigManager.RoleDevConfig;
        l = ConfigManager_1.ConfigManager.ItemConfig;
        let v = e;
        for (const p of t)
        {
            if (v <= 0) break;
            if (!o.has(p.ItemId))
            {
                o.add(p.ItemId);
                let e = i.get(p.ItemId);
                if (!e)
                {
                    var h = s.GetItemJumpGroupConfig(p.ItemId);
                    if (!h) continue;
                    var _ = Math.max(0; a.GetItemCountByConfigId(p.ItemId) - (r?.get(p.ItemId) ?? 0)) + n.GetMaxGiftExchangeCount(p.ItemId);
                    h = h.SynthesisValue;
                    f = l.GetConfig(p.ItemId)?.QualityId ?? 0;
                    e = {
                        ItemId: p.ItemId,
                        QualityId: f,
                        Deficit: 0,
                        NeededPoints: 0,
                        AvailablePoints: h * _
                    }, i.set(p.ItemId, e)
                }
                f = Math.min(e.AvailablePoints, v);
                e.AvailablePoints -= f, 0 < (v -= f) && (v = this.Eh0(v, p.ItemId, i, o, r))
            }
        }
        return v
    }
    IsItemGroupCanBeSupplemented(e)
    {
        return 1 === this.GetItemGroupRequirementState(e)
    }
    GetItemRequirementState(e, t)
    {
        var i, o, r;
        return RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e) || (i = ModelManager_1.ModelManager.InventoryModel; o = ModelManager_1.ModelManager.ComposePopupModel; r = ConfigManager_1.ConfigManager.RoleDevConfig, t <= (i = i.GetItemCountByConfigId(e))) ? 0 : t <= i + (o = o.GetMaxGiftExchangeCount(e)) || (r = r.GetItemJumpGroupConfig(e)) && !(r.SynthesisValue <= 0) && (r = r.SynthesisValue * (t - i - o); t = new Set([e]); this.Lvv(e, r, t) <= 0) ? 1 : 2
    }
    Lvv(e, t, i)
    {
        var o, r, n, a;
        s = ModelManager_1.ModelManager.ComposePopupModel;
        l = ModelManager_1.ModelManager.InventoryModel;
        v = ConfigManager_1.ConfigManager.RoleDevConfig;
        e = s.GetComposeMaterialList(e);
        if (!e || 0 === e.length) return t;
        let h = t;
        for (const _ of e)
        {
            if (h <= 0) break;
            i.has(_.ItemId) || (i.add(_.ItemId), !(o = v.GetItemJumpGroupConfig(_.ItemId))) || o.SynthesisValue <= 0 || (n = l.GetItemCountByConfigId(_.ItemId); a = s.GetMaxGiftExchangeCount(_.ItemId); r = this.GetDevelopRoleNeedItemCount(_.ItemId); n = Math.max(0, n + a - r) * o.SynthesisValue; a = Math.min(n, h), 0 < (h -= a) && (h = this.Lvv(_.ItemId, h, i)))
        }
        return h
    }
    IsItemCanBeSupplemented(e, t)
    {
        return 1 === this.GetItemRequirementState(e, t)
    }
    GetItemComposeChainSupplyCount(e)
    {
        const n = ConfigManager_1.ConfigManager.RoleDevConfig;
        var t = n.GetItemJumpGroupConfig(e);
        if (!t || t.SynthesisValue <= 0) return 0;
        const a = ModelManager_1.ModelManager.ComposePopupModel;
        s = ModelManager_1.ModelManager.InventoryModel;
        l = new Set([e]);
        let v = 0;
        const h = e =>
        {
            var t, i, o;
            e = a.GetComposeMaterialList(e);
            if (e && 0 !== e.length)
                for (const r of e) l.has(r.ItemId) || (l.add(r.ItemId), (t = n.GetItemJumpGroupConfig(r.ItemId)) && (i = s.GetItemCountByConfigId(r.ItemId); o = a.GetMaxGiftExchangeCount(r.ItemId), v += t.SynthesisValue * (i + o), h(r.ItemId)))
        };
        return h(e), Math.floor(v / t.SynthesisValue)
    }
    IsDevelopRoleNeedItem(e)
    {
        return this.mVp().has(e)
    }
    IsDevelopRoleNeedItemCanBeSupplemented(e)
    {
        return !!this.IsDevelopRoleNeedItem(e) && this.IsItemCanBeSupplemented(e; this.GetDevelopRoleNeedItemCount(e))
    }
    GetItemBelongingGroupRequirementState(e)
    {
        e = this.Xu0(e);
        return e ? this.GetItemGroupRequirementState(e) : 0
    }
    IsItemBelongingGroupCanBeSupplemented(e)
    {
        return 1 === this.GetItemBelongingGroupRequirementState(e)
    }
    Xu0(e)
    {
        e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e);
        if (e)
        {
            var t = e.ItemType;
            i = this.Yu0().get(t);
            if (i)
            {
                const o = e.SubGroup;
                e = i.Items.filter(e =>
                {
                    e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e.ItemId);
                    return void 0 !== e && e.SubGroup === o
                });
                if (0 !== e.length) return {
                    Type: t,
                    Items: e
                }
            }
        }
    }
    Yu0()
    {
        return this.Hu0 || (this.Hu0 = this.zu0());
        this.Hu0
    }
    zu0()
    {
        var t, i;
        o = new Map;
        for ([t, i] of this.mVp())
            if (!(i <= 0))
            {
                var r = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(t);
                if (r)
                {
                    r = r.ItemType;
                    let e = o.get(r);
                    e || (e = {
                        Type: r,
                        Items: []
                    }, o.set(r, e)), e.Items.push(
                    {
                        ItemId: t,
                        Count: i
                    })
                }
            } return o
    }
    GetDevelopRoleNeedItemCount(e)
    {
        return this.mVp().get(e) ?? 0
    }
    GetAllDevelopRoleNeedItems()
    {
        return Array.from(this.mVp(), ([e, t]) => (
        {
            ItemId: e,
            Count: t
        }))
    }
    GetAllDevelopRoleNeedItemGroups()
    {
        return RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(this.GetAllDevelopRoleNeedItems())
    }
    GetDevelopRoleItemMaterialType(e)
    {
        return ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e)?.ItemType
    }
    CheckSettlementQuickJumpData(e, t)
    {
        var i = this.FQp(t);
        if (this.G7d && 0 !== t && !(e.length <= 0))
        {
            var o = this.GetDevelopRoleIconPath();
            if (o)
            {
                i.RoleId = this.G7d;
                i.RoleIconPath = o;
                for (const a of e)
                    if (!(!a || a.ItemId <= 0 || a.Count <= 0) && this.IsDevelopRoleNeedItem(a.ItemId))
                    {
                        i.MatchedItemIds.push(a.ItemId);
                        var r = this.GetDevelopRoleItemMaterialType(a.ItemId);
                        if (void 0 !== r && 7 !== r && (1 !== r && 2 !== r || 1 === t))
                        {
                            i.NeedCheckItemIds.push(a.ItemId);
                            var r = this.GetDevelopRoleNeedItemCount(a.ItemId);
                            n = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(a.ItemId);
                            if (!(n + a.Count >= r))
                            {
                                n = Math.max(0, r - a.Count);
                                if (!this.IsItemCanBeSupplemented(a.ItemId, n)) return this.FQp(t)
                            }
                        }
                    } i.CanShow = 0 < i.MatchedItemIds.length
            }
        }
        return i
    }
    GetDevelopRoleDeficitDetectionIdSet()
    {
        this.PQp || (this.PQp = this.NQp());
        var e = new Set(this.PQp);
        for (const t of this.VQp()) e.add(t);
        return e
    }
    GetDevelopRoleNeedItemDeficitCount(e)
    {
        var t = this.GetDevelopRoleNeedItemCount(e);
        e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
        return Math.max(0, t - e)
    }
    GetDevelopRoleIconPath()
    {
        var e;
        return this.G7d && (e = this.GetRoleDevelopData(this.G7d)) ? e.GetDevelopRoleData().GetRoleIconPath() : ""
    }
    GetDevelopRoleSmallIconPath()
    {
        var e;
        return this.G7d && (e = this.GetRoleDevelopData(this.G7d)) ? e.GetDevelopRoleData().GetRoleSmallIconPath() : ""
    }
    GetDevelopRoleCircleIconPath()
    {
        var e;
        return this.G7d && (e = this.GetRoleDevelopData(this.G7d)) ? e.GetDevelopRoleData().GetRoleCircleIconPath() : ""
    }
    GetRoleExpItemRequirementState()
    {
        var e = this.GetRoleDevelopData(this.G7d);
        if (!e) return 2;
        e = e.GetProjectData().GetRoleUpgradeExp();
        if (e <= 0) return 0;
        var t = ModelManager_1.ModelManager.RoleModel;
        i = ModelManager_1.ModelManager.InventoryModel;
        o = ModelManager_1.ModelManager.ComposePopupModel;
        let r = 0;
        n = 0;
        for (const s of t.GetRoleCostExpList())
        {
            var a = t.GetRoleExpItemExp(s.Id) ?? 0;
            r += a * i.GetCommonItemCount(s.Id), n += a * o.GetMaxGiftExchangeCount(s.Id)
        }
        return r >= e ? 0 : r + n >= e ? 1 : 2
    }
    GetWeaponExpItemRequirementState()
    {
        var e = this.GetRoleDevelopData(this.G7d);
        if (!e) return 2;
        e = e.GetProjectData().GetWeaponUpgradeExp();
        if (e <= 0) return 0;
        var t = ModelManager_1.ModelManager.InventoryModel;
        i = ModelManager_1.ModelManager.ComposePopupModel;
        o = ModelManager_1.ModelManager.WeaponModel;
        let r = 0;
        n = 0;
        for (const s of o.GetWeaponExpItemConfigList())
        {
            var a = o.GetWeaponItemExp(0, s.Id) ?? 0;
            r += a * t.GetCommonItemCount(s.Id), n += a * i.GetMaxGiftExchangeCount(s.Id)
        }
        return r >= e ? 0 : r + n >= e ? 1 : 2
    }
    GetExpItemRequirementState(t)
    {
        return ModelManager_1.ModelManager.RoleModel.GetRoleCostExpList().some(e => e.Id === t) ? this.GetRoleExpItemRequirementState() : ModelManager_1.ModelManager.WeaponModel.GetWeaponExpItemConfigList().some(e => e.Id === t) ? this.GetWeaponExpItemRequirementState() : 2
    }
    InvalidateNeedItemCache()
    {
        this.hVp = void 0;
        this.qsv = void 0;
        this.Hu0 = void 0;
        this.PQp = void 0;
        this.ClearWorldDropTip(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleDevelopNeedItemsChanged)
    }
    GetDevelopRoleHaveItemCount(e)
    {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e)
    }
    GetDevelopRoleHaveAndNeedCount(e)
    {
        return {
            HaveCount: this.GetDevelopRoleHaveItemCount(e),
            NeedCount: this.GetDevelopRoleNeedItemCount(e)
        }
    }
    ju0(e)
    {
        var t = new Map;
        i = e.gws;
        if (i)
            for (const a of Object.keys(i))
            {
                var o = i[a]?.O9n;
                if (o)
                    for (const s of o)
                    {
                        var r = s.L8n ?? 0;
                        n = s.m9n ?? 0;
                        r <= 0 || n <= 0 || t.set(r, (t.get(r) ?? 0) + n)
                    }
            }
        return t
    }
    Wu0(e, t)
    {
        var i;
        o = this.Xu0(e);
        o && (i = e => 0 === e || 1 === e; t = this.GetItemGroupRequirementState(o, t); o = this.GetItemGroupRequirementState(o), !i(t)) && i(o) && this.jQp(e)
    }
    jQp(e)
    {
        var t = this.$Qp(e);
        void 0 !== t && RoleDevelopWorldDropEnoughTipsController_1.RoleDevelopWorldDropEnoughTipsController.TryShow(e, t)
    }
    $Qp(e)
    {
        var t = ModelManager_1.ModelManager.ComposePopupModel;
        i = ConfigManager_1.ConfigManager.ItemConfig;
        o = new Set;
        r = [e];
        for (o.add(e); 0 < r.length;)
        {
            var n = r.shift();
            n = t.GetComposeMaterialList(n);
            if (n && !(n.length <= 0))
                for (const l of n)
                {
                    var a = l.ItemId;
                    a && !o.has(a) && (o.add(a), r.push(a))
                }
        }
        if (!(o.size < 2))
        {
            var s = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel > RoleDevelopDefine_1.ROLE_DEVELOP_WORLD_DROP_PROMPT_GOLD_SOAR_LEVEL_THRESHOLD ? 5 : 4;
            for (const v of o)
                if ((i.GetConfig(v)?.QualityId ?? 0) === s) return v
        }
        return e
    }
    EnqueueWorldDropTip(e, t)
    {
        return !this.xQp.has(e) && (this.xQp.add(e); this.DQp.push(
        {
            ItemId: e,
            DisplayItemId: t
        }), !0)
    }
    AdvanceWorldDropTipToNext()
    {
        var e = this.DQp.shift();
        return e ? (this.BQp = e; this.kQp = !0) : (this.BQp = void 0; this.kQp = !1)
    }
    GetWorldDropTipCurrentEntry()
    {
        return this.BQp
    }
    get IsWorldDropTipShowing()
    {
        return this.kQp
    }
    set IsWorldDropTipShowing(e)
    {
        this.kQp = e
    }
    HasPendingWorldDropTip()
    {
        return 0 < this.DQp.length
    }
    ClearWorldDropTip()
    {
        this.DQp.length = 0;
        this.xQp.clear();
        this.BQp = void 0;
        this.kQp = !1
    }
    mVp()
    {
        return this.hVp || this.Nsv();
        this.hVp
    }
    GetNeedItemChainItemSet()
    {
        return this.qsv || this.Nsv();
        this.qsv
    }
    Vsv()
    {
        if (this.Osv) return this.Osv;
        var t = new Map;
        e = ConfigManager_1.ConfigManager.RoleDevConfig.GetAllItemJumpGroupConfigs();
        if (e)
            for (const o of e)
            {
                var i = o.ItemType;
                let e = t.get(i);
                e || (e = [], t.set(i, e)), e.push(o.ItemId)
            }
        return this.Osv = t
    }
    Nsv()
    {
        var e = new Map;
        t = new Set;
        i = this.GetRoleDevelopData(this.G7d);
        if (i)
        {
            for (const g of [(i = i.GetProjectData()).GetRoleUpgradeNeedItems();
i.GetRoleBreachNeedItems();
i.GetWeaponUpgradeNeedItems();
i.GetWeaponBreachNeedItems();
i.GetSkillPlanNeedItems()])
                for (const d of g) RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(d.ItemId) || e.set(d.ItemId, (e.get(d.ItemId) ?? 0) + d.Count);
            var o = ModelManager_1.ModelManager.ComposePopupModel;
            r = ConfigManager_1.ConfigManager.ItemAccessedFromGiftPathConfig;
            n = ConfigManager_1.ConfigManager.RoleDevConfig;
            a = new Set(e.keys());
            s = [...e.keys()];
            l = new Set;
            for (const u of e.keys())
            {
                var v = n.GetItemJumpGroupConfig(u);
                v && (1 !== (v = v.ItemType) && 2 !== v || l.add(v))
            }
            if (0 < l.size)
            {
                var h = this.Vsv();
                for (const D of l)
                {
                    var _ = h.get(D);
                    if (_)
                        for (const M of _) t.add(M), a.has(M) || (a.add(M), s.push(M))
                }
            }
            for (; 0 < s.length;)
            {
                var f = s.shift();
                p = o.GetComposeMaterialList(f);
                if (p)
                    for (const m of p) a.has(m.ItemId) || (a.add(m.ItemId), t.add(m.ItemId), s.push(m.ItemId));
                for (const C of r.GetGiftItemGroupById(f, !0)) a.has(C) || (a.add(C), t.add(C), s.push(C))
            }
        }
        this.hVp = e;
        this.qsv = t
    }
    NQp()
    {
        var e = new Set;
        if (this.G7d)
        {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig;
            if (t)
                for (var [i, o] of this.mVp())
                    if (!RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(i))
                    {
                        var r = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i);
                        if (!(r >= o))
                        {
                            r = t.GetItemJumpGroupConfig(i);
                            if (r)
                            {
                                o = r.ItemType;
                                if (!(o < 1 || 5 < o))
                                {
                                    i = r.DetectionType;
                                    if (1 === i || 2 === i)
                                    {
                                        o = r.DetectionID;
                                        if (o && !(o.length <= 0))
                                            for (const n of o) n && e.add(n)
                                    }
                                }
                            }
                        }
                    }
        }
        return e
    }
    VQp()
    {
        var e = new Set;
        if (this.G7d)
        {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig;
            if (t)
                for (const o of RoleDevelopUtil_1.RoleDevelopUtil.GetDefaultRecommendFetterGroupIdList(this.G7d))
                {
                    var i = t.GetPhantomJumpGroupConfig(o)?.PhantomJumpId;
                    if (i && !(i.length <= 0))
                        for (const r of i) r && e.add(r)
                }
        }
        return e
    }
    FQp(e)
    {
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
