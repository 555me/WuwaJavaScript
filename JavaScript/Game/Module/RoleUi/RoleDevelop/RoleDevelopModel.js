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
        this.lGp = new Map;
        this._Gp = void 0;
        this.C_0 = void 0;
        this.z8p = void 0;
        this.tJp = void 0;
        this.p_0 = void 0;
        this.e7p = [];
        this.t7p = new Set;
        this.i7p = void 0;
        this.r7p = !1;
        this.uGp = e =>
        {

            e === this.G7d && this.InvalidateNeedItemCache()
        };
        this.x2e = () =>
        {

            this.InvalidateNeedItemCache()
        };
        this.To_ = e =>
        {

            0 !== this.lGp.size && (!this.lGp.has(e) && ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e) && this.gGp(e); this.InvalidateNeedItemCache())
        };
        this.yKp = e =>
        {

            if (ModelManager_1.ModelManager.RoleModel.IsMainRole(e) && 0 !== this.lGp.size)
            {

                for (var [t] of this.lGp)
                    if (ModelManager_1.ModelManager.RoleModel.IsMainRole(t) && t !== e)
                    {

                        this.lGp.delete(t);
                        break
                    }! this.lGp.has(e) && ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(e) && this.gGp(e), 0 !== this.G7d && ModelManager_1.ModelManager.RoleModel.IsMainRole(this.G7d) && this.G7d !== e && this.cGp(e);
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
            this.G7d && (this.IsDevelopRoleNeedItem(e) || this.GetNeedItemChainItemSet().has(e)) && (this.z8p = void 0);
            this.t7p.has(e) && this.G7d && this.IsDevelopRoleNeedItem(e) && (t < this.GetDevelopRoleNeedItemCount(e) || (t = this.aJp(e)) && 0 !== (t = this.GetItemGroupRequirementState(t)) && 1 !== t) && this.t7p.delete(e)
        };
        this.b0i = t =>
        {

            if (t && this.G7d)
            {

                t = this.iJp(t);
                if (!(t.size <= 0))
                {

                    var i = ConfigManager_1.ConfigManager.RoleDevConfig;
                    if (i)
                    {

                        var o, r, n;
                        a = new Map;
                        let e = void 0;
                        for ([o, r] of t) this.IsDevelopRoleNeedItem(o) && (6 !== (n = i.GetItemJumpGroupConfig(o)?.ItemType) && 7 !== n || (a.set(o, r), void 0 === e && (e = o)));
                        void 0 !== e && this.oJp(e, a)
                    }
                }
            }
        }
    }
    OnInit()
    {

        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleLevelUp; this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleBreakUp; this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSkillLevelUp; this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleEquipChanged; this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleLevelUp; this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleBreakUp; this.uGp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerLevelChanged; this.x2e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemRewardNotify; this.b0i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveRole; this.To_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSystemChangeRole; this.yKp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), !0
    }
    OnClear()
    {

        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleLevelUp; this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleBreakUp; this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSkillLevelUp; this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleEquipChanged; this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleLevelUp; this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleBreakUp; this.uGp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerLevelChanged; this.x2e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemRewardNotify; this.b0i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveRole; this.To_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSystemChangeRole; this.yKp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.RQe), !0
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
        t = (t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevProsListConfig(t), e.RFd && this.cGp(e.RFd), e.TIg);
        t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevPropsProjectConfig(t), e.K7n && (this.STg = e.K7n)
    }
    UpdateDevTargetRoleId(e)
    {

        this.cGp(e);
        this.InvalidateNeedItemCache()
    }
    cGp(t)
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
    dGp()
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

        return this.mGp();
        this.lGp.get(e)
    }
    mGp()
    {

        if (!(0 < this.lGp.size))
        {

            for (const i of ConfigManager_1.ConfigManager.RoleDevConfig.GetAllRoleDevProsListConfig())
            {

                var e;
                t = i.Id;
                this.lGp.has(t) || 4 !== (e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsListConfig(t)).TypeId && 0 !== e.TypeId && (RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t) && !ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97, "跨版本前瞻角色未配置RoleDevProsProject", ["id", t]) : 2 === e.TypeId && RoleDevelopUtil_1.RoleDevelopUtil.IsRoleInProspectTime(t) && !ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(t) ? Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97, "在前瞻时间内的当前版本前瞻角色未配置RoleDevProsProject", ["id", t]) : RoleDevelopUtil_1.RoleDevelopUtil.IsProspectRole(t) || ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(t) ? this.gGp(i.Id) : Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97, "非前瞻的热门角色未配置RoleDevProject", ["id", t]))
            }
            for (const o of this.dGp()) this.lGp.has(o) || (ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(o) ? this.gGp(o) : Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97, "角色未配置RoleDevProject", ["id", o]))
        }
    }
    gGp(e)
    {

        var t = new RoleDevelopData_1.RoleDevelopData(e);
        return this.lGp.set(e, t), t
    }
    GetAllRoleDevelopData()
    {

        return this.mGp(), Array.from(this.lGp.values())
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
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "---------\x3e 计算道具组状态", ["Type", e.Type], ["Items", i.map(e => e.ItemId + ":" + e.Count)]), !i || 0 === i.length) return 0;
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
            s.push(g), l.set(u.ItemId, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "计算道具可用点数/所需点数", ["ItemId", u.ItemId], ["HaveCount", h], ["GiftCount", _], ["AvailablePoints", g.AvailablePoints], ["NeededPoints", g.NeededPoints])
        }
        if (v) return 0;
        s.sort((e, t) => e.QualityId - t.QualityId);
        for (const D of s)
            if (!(D.Deficit <= 0))
            {

                if (D.NeededPoints <= 0) return 2;
                if (D.AvailablePoints >= D.NeededPoints) D.AvailablePoints -= D.NeededPoints;
                else if (!this.SKp(D, l, t)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "---------\x3e 无法从材料中补齐，返回不满足状态", ["ItemId", D.ItemId]), 2
            } return Log_1.Log.CheckDebug() && Log_1.Log.Debug("RoleDev", 97, "---------\x3e 从材料中补齐，返回可补齐状态"), 1
    }
    SKp(e, t, i)
    {

        var o;
        r = e.NeededPoints - e.AvailablePoints;
        return r <= 0 || (o = new Set([e.ItemId]); this.BXp(r, e.ItemId, t, o, i) <= (e.AvailablePoints = 0))
    }
    BXp(e, t, i, o, r)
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
                e.AvailablePoints -= f, 0 < (v -= f) && (v = this.BXp(v, p.ItemId, i, o, r))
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
        return RoleDevelopUtil_1.RoleDevelopUtil.IsUnknownItem(e) || (i = ModelManager_1.ModelManager.InventoryModel; o = ModelManager_1.ModelManager.ComposePopupModel; r = ConfigManager_1.ConfigManager.RoleDevConfig, t <= (i = i.GetItemCountByConfigId(e))) ? 0 : t <= i + (o = o.GetMaxGiftExchangeCount(e)) || (r = r.GetItemJumpGroupConfig(e)) && !(r.SynthesisValue <= 0) && (r = r.SynthesisValue * (t - i - o); t = new Set([e]); this.du0(e, r, t) <= 0) ? 1 : 2
    }
    du0(e, t, i)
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
            i.has(_.ItemId) || (i.add(_.ItemId), !(o = v.GetItemJumpGroupConfig(_.ItemId))) || o.SynthesisValue <= 0 || (n = l.GetItemCountByConfigId(_.ItemId); a = s.GetMaxGiftExchangeCount(_.ItemId); r = this.GetDevelopRoleNeedItemCount(_.ItemId); n = Math.max(0, n + a - r) * o.SynthesisValue; a = Math.min(n, h), 0 < (h -= a) && (h = this.du0(_.ItemId, h, i)))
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

        return this.fGp().has(e)
    }
    IsDevelopRoleNeedItemCanBeSupplemented(e)
    {

        return !!this.IsDevelopRoleNeedItem(e) && this.IsItemCanBeSupplemented(e; this.GetDevelopRoleNeedItemCount(e))
    }
    GetItemBelongingGroupRequirementState(e)
    {

        e = this.aJp(e);
        return e ? this.GetItemGroupRequirementState(e) : 0
    }
    IsItemBelongingGroupCanBeSupplemented(e)
    {

        return 1 === this.GetItemBelongingGroupRequirementState(e)
    }
    aJp(e)
    {

        e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e);
        if (e)
        {

            var t = e.ItemType;
            i = this.hJp().get(t);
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
    hJp()
    {

        return this.tJp || (this.tJp = this.lJp());
        this.tJp
    }
    lJp()
    {

        var t, i;
        o = new Map;
        for ([t, i] of this.fGp())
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

        return this.fGp().get(e) ?? 0
    }
    GetAllDevelopRoleNeedItems()
    {

        return Array.from(this.fGp(), ([e, t]) => (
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

        var i = this.a7p(t);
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
                                if (!this.IsItemCanBeSupplemented(a.ItemId, n)) return this.a7p(t)
                            }
                        }
                    } i.CanShow = 0 < i.MatchedItemIds.length
            }
        }
        return i
    }
    GetDevelopRoleDeficitDetectionIdSet()
    {

        this.z8p || (this.z8p = this.h7p());
        var e = new Set(this.z8p);
        for (const t of this.l7p()) e.add(t);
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

        this._Gp = void 0;
        this.C_0 = void 0;
        this.tJp = void 0;
        this.z8p = void 0;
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
    iJp(e)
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
    oJp(e, t)
    {

        var i;
        o = this.aJp(e);
        o && (i = e => 0 === e || 1 === e; t = this.GetItemGroupRequirementState(o, t); o = this.GetItemGroupRequirementState(o), !i(t)) && i(o) && this.u7p(e)
    }
    u7p(e)
    {

        var t = this.c7p(e);
        void 0 !== t && RoleDevelopWorldDropEnoughTipsController_1.RoleDevelopWorldDropEnoughTipsController.TryShow(e, t)
    }
    c7p(e)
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

        return !this.t7p.has(e) && (this.t7p.add(e); this.e7p.push(
        {

            ItemId: e,
            DisplayItemId: t
        }), !0)
    }
    AdvanceWorldDropTipToNext()
    {

        var e = this.e7p.shift();
        return e ? (this.i7p = e; this.r7p = !0) : (this.i7p = void 0; this.r7p = !1)
    }
    GetWorldDropTipCurrentEntry()
    {

        return this.i7p
    }
    get IsWorldDropTipShowing()
    {

        return this.r7p
    }
    set IsWorldDropTipShowing(e)
    {

        this.r7p = e
    }
    HasPendingWorldDropTip()
    {

        return 0 < this.e7p.length
    }
    ClearWorldDropTip()
    {

        this.e7p.length = 0;
        this.t7p.clear();
        this.i7p = void 0;
        this.r7p = !1
    }
    fGp()
    {

        return this._Gp || this.y_0();
        this._Gp
    }
    GetNeedItemChainItemSet()
    {

        return this.C_0 || this.y_0();
        this.C_0
    }
    S_0()
    {

        if (this.p_0) return this.p_0;
        var t = new Map;
        e = ConfigManager_1.ConfigManager.RoleDevConfig.GetAllItemJumpGroupConfigs();
        if (e)
            for (const o of e)
            {

                var i = o.ItemType;
                let e = t.get(i);
                e || (e = [], t.set(i, e)), e.push(o.ItemId)
            }
        return this.p_0 = t
    }
    y_0()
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

                var h = this.S_0();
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
        this._Gp = e;
        this.C_0 = t
    }
    h7p()
    {

        var e = new Set;
        if (this.G7d)
        {

            var t = ConfigManager_1.ConfigManager.RoleDevConfig;
            if (t)
                for (var [i, o] of this.fGp())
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
    l7p()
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
    a7p(e)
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
