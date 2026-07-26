"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRecommendModel = exports.VisionMainSelectPhantomData = exports.VisionSelectRecommendData = exports.MainPhantomRecommendInfo = exports.AttrRecommendInfo = exports.VisionMainPhantomInfo = exports.VisionAttrRecommendInfo = exports.VisionFetterRecommendInfo = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
PhantomBattleDefine_1 = require("./PhantomBattleDefine");
VisionFetterDescItem_1 = require("./View/VisionFetterDescItem");
COST_BITS = 4;
COST_MASK = 15;
class VisionFetterRecommendInfo
{
    constructor()
    {
        this.HHa = 0;
        this.$wu = 0;
        this.bo_ = 0;
        this.Wwu = 0;
        this.Qwu = [];
        this.NVv = []
    }
    GetRecommendFetterGroupId()
    {
        return this.HHa
    }
    GetSpecialFetterSubGroupId()
    {
        return this.$wu
    }
    GetUsage()
    {
        return this.bo_
    }
    GetUsageText()
    {
        var t = (this.bo_ - this.bo_ % 10) / 100;
        return 0 === this.bo_ ? "" : t.toFixed(1) + "%"
    }
    GetFetterCountList()
    {
        return this.Qwu
    }
    GetFetterType()
    {
        return this.Wwu
    }
    GetCostCombinations()
    {
        return this.NVv
    }
    Phrase(t)
    {
        this.Kwu(t);
        this.bo_ = t.PGs;
        this.Wwu = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.HHa).FetterType;
        this.VVv(t)
    }
    VVv(t)
    {
        this.NVv = [];
        t = t.N3v;
        if (t && 0 !== t.length)
            for (const o of t)
            {
                var e = Number(o.V3v);
                this.NVv.push(
                {
                    CostId: e,
                    Costs: VisionFetterRecommendInfo.DecodeCostId(e),
                    Usage: o.PGs
                })
            }
    }
    static DecodeCostId(e)
    {
        var o = [];
        for (let t = 28; 0 <= t; t -= COST_BITS)
        {
            var r = e >>> t & COST_MASK;
            0 < r && o.push(r)
        }
        return o
    }
    Kwu(t)
    {
        this.Qwu = [];
        t = t.Gwu;
        (t.length < 2 || 3 < t.length) && Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 76, "推荐的套装羁绊数量异常，请确认配置与统计");
        let e = void 0;
        o = void 0;
        for (const s of t)
        {
            var r = s.rL_;
            i = s.Fwu;
            n = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(r);
            n = (1 === n.FetterType ? e = r : o = r, n.FetterMap.get(i));
            n ? this.Qwu.push(
            {
                GroupId: r,
                Count: i,
                FetterId: n
            }) : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 76, "推荐的套装没有对应的羁绊效果", ["Group", r], ["Count", i])
        }
        this.HHa = e ?? t[0]?.rL_ ?? 0;
        this.$wu = e ? o ?? 0 : 0
    }
    BuildFetterList()
    {
        const e = new Set;
        this.GetFetterCountList().forEach(t =>
        {
            e.add(t.GroupId)
        });
        var t = Array.from(e);
        return t.sort((t, e) =>
        {
            t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t);
            e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e);
            return t.FetterType !== e.FetterType ? t.FetterType - e.FetterType : t.SortId - e.SortId
        }), t
    }
    BuildFetterItemDataList()
    {
        const o = new Map;
        this.GetFetterCountList().forEach(t =>
        {
            let e = o.get(t.GroupId);
            e ? e.Count = Math.max(e.Count, t.Count) : (e = {
                GroupId: t.GroupId,
                Count: t.Count
            }, o.set(t.GroupId, e))
        });
        var t = Array.from(o.values());
        return t.sort((t, e) =>
        {
            t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t.GroupId);
            e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.GroupId);
            return t.FetterType !== e.FetterType ? t.FetterType - e.FetterType : t.SortId - e.SortId
        }), t
    }
}
exports.VisionFetterRecommendInfo = VisionFetterRecommendInfo;
class VisionAttrRecommendInfo
{
    constructor()
    {
        this.Lo_ = new Array;
        this.Ao_ = new Array
    }
    GetMainAttrRecommendInfo()
    {
        return this.Lo_
    }
    GetSubAttrRecommendInfo()
    {
        return this.Ao_
    }
}
exports.VisionAttrRecommendInfo = VisionAttrRecommendInfo;
class VisionMainPhantomInfo
{
    constructor()
    {
        this.Mam = new Array
    }
    GetMainPhantomInfo()
    {
        return this.Mam
    }
}
exports.VisionMainPhantomInfo = VisionMainPhantomInfo;
class AttrRecommendInfo
{
    constructor()
    {
        this.gXo = 0;
        this.bo_ = 0;
        this.xo_ = 0
    }
    GetAttrId()
    {
        return this.gXo
    }
    GetUsage()
    {
        return this.bo_
    }
    GetUsageText()
    {
        var t = (this.bo_ - this.bo_ % 10) / 100;
        return 0 === this.bo_ ? "" : t.toFixed(1) + "%"
    }
    GetAddType()
    {
        return this.xo_
    }
    Phrase(t)
    {
        this.gXo = t.oL_;
        this.bo_ = t.PGs;
        this.xo_ = t.nL_
    }
}
exports.AttrRecommendInfo = AttrRecommendInfo;
class MainPhantomRecommendInfo
{
    constructor()
    {
        this.bo_ = 0;
        this.u8i = 0;
        this.HHa = 0
    }
    GetUsage()
    {
        return this.bo_
    }
    GetUsageText()
    {
        var t = (this.bo_ - this.bo_ % 10) / 100;
        return 0 === this.bo_ ? "" : t.toFixed(1) + "%"
    }
    GetMonsterId()
    {
        return this.u8i
    }
    GetFetterGroupId()
    {
        return this.HHa
    }
    Phrase(t)
    {
        this.bo_ = t.PGs;
        this.u8i = t.TIs;
        this.HHa = t.Kws
    }
}
exports.MainPhantomRecommendInfo = MainPhantomRecommendInfo;
class VisionSelectRecommendData
{
    constructor()
    {
        this.AttrId = 0;
        this.AddType = 0
    }
}
exports.VisionSelectRecommendData = VisionSelectRecommendData;
class VisionMainSelectPhantomData
{
    constructor()
    {
        this.MonsterId = 0;
        this.FetterGroupId = 0
    }
}
exports.VisionMainSelectPhantomData = VisionMainSelectPhantomData;
const costMap3012 = new Map([[3, 0], [1, 2]]);
costMap3111 = new Map([[3, 1], [1, 1]]);
costMap3210 = new Map([[3, 2], [1, 0]]);
class VisionRecommendModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Ro_ = new Map;
        this.HVv = new Map;
        this.jVv = new Map;
        this.Po_ = new Map;
        this.Eam = new Map;
        this.CurrentSelectMainAttrArray = new Array;
        this.CurrentSelectSubAttrArray = new Array;
        this.CurrentMainPhantom = void 0;
        this.Xwu = (t, e, o, r, i) =>
        {
            t = t.GetFetterGroupId() === r;
            e = e.GetFetterGroupId() === r;
            return t && !e ? -1 : e && !t ? 1 : 0
        };
        this.Ywu = (t, e) => e.GetQuality() - t.GetQuality();
        this.zwu = (t, e, o) =>
        {
            t = t.GetIfHaveRecommendMainProp(o);
            e = e.GetIfHaveRecommendMainProp(o);
            return t && !e ? -1 : e && !t ? 1 : 0
        };
        this.Jwu = (t, e, o) =>
        {
            t = t.GetIfHaveRecommendSubProp(o);
            e = e.GetIfHaveRecommendSubProp(o);
            return t && !e ? -1 : e && !t ? 1 : 0
        };
        this.K2p = (t, e, o) =>
        {
            var r = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleCostAttrRecommendInfo(o; t.GetCost())?.GetSubAttrRecommendInfo();
            if (!r || 0 === r.length) return 0;
            let i = 0;
            for (const h of t.GetPhantomSubProp())
            {
                var n = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(h.Yws);
                for (const m of r)
                    if (n.AddType === m.GetAddType() && n.PropId === m.GetAttrId())
                    {
                        i++;
                        break
                    }
            }
            let s = 0;
            for (const c of e.GetPhantomSubProp())
            {
                var a = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(c.Yws);
                for (const d of r)
                    if (a.AddType === d.GetAddType() && a.PropId === d.GetAttrId())
                    {
                        s++;
                        break
                    }
            }
            return s - i
        };
        this.Zwu = (t, e) => e.GetPhantomLevel() - t.GetPhantomLevel();
        this.jRt = (t, e, o, r, i, n) =>
        {
            t = i.includes(t.GetUniqueId());
            i = i.includes(e.GetUniqueId());
            return t && !i ? -1 : i && !t ? 1 : 0
        };
        this.CLu = (t, e) => e.GetConfigId() - t.GetConfigId();
        this.VFu = (t, e, o) =>
        {
            t = t.GetFetterGroupId();
            return t === e ? 2 : t === o ? 1 : 0
        };
        this.jFu = (t, e, o, r, i, n) =>
        {
            t = this.VFu(t, r, n);
            return this.VFu(e, r, n) - t
        };
        this.UU1 = (t, e) =>
        {
            t = t.GetCost();
            return e.GetCost() - t
        };
        this.Q2p = (t, e) => e.GetIncrId() - t.GetIncrId();
        this.X2p = (t, e, o) =>
        {
            t = this.Y2p(this.z2p(t); this.GetRoleCostAttrRecommendInfo(o; t.GetCost())?.GetMainAttrRecommendInfo() ?? []);
            o = this.Y2p(this.z2p(e); this.GetRoleCostAttrRecommendInfo(o; e.GetCost())?.GetMainAttrRecommendInfo() ?? []);
            return 0 === t && 0 === o ? 0 : o - t
        };
        this.J2p = (t, e, o) =>
        {
            t = this.Y2p(this.Z2p(t); this.GetRoleCostAttrRecommendInfo(o; t.GetCost())?.GetSubAttrRecommendInfo() ?? []);
            o = this.Y2p(this.Z2p(e); this.GetRoleCostAttrRecommendInfo(o; e.GetCost())?.GetSubAttrRecommendInfo() ?? []);
            return 0 === t && 0 === o ? 0 : o - t
        };
        this.Y2p = (t, r) => 0 === t.length || 0 === r.length ? 0 : t.reduce((t, e) =>
        {
            var o = r.find(t => t.GetAttrId() === e);
            return t + (o ? o.GetUsage() : 0)
        }, 0);
        this.vLu = [this.Xwu;
this.Ywu;
this.zwu;
this.Jwu;
this.Zwu;
this.jRt;
this.CLu];
        this.yLu = [this.jFu;
this.UU1;
this.Ywu;
this.zwu;
this.Jwu;
this.Zwu;
this.jRt;
this.CLu]
    }
    OnRoleRecommendData(t, e)
    {
        if (e && e.hL_)
        {
            var o = new Array;
            for (const i of e.hL_)
            {
                var r = new VisionFetterRecommendInfo;
                r.Phrase(i), o.push(r)
            }
            this.Ro_.set(t, o);
            this.$Vv(t, o)
        }
    }
    $Vv(t, e)
    {
        this.HVv.set(t, e.filter(t => 0 === t.GetUsage()).sort((t, e) =>
        {
            t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t.GetRecommendFetterGroupId());
            e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.GetRecommendFetterGroupId());
            return (t?.SortId ?? 0) - (e?.SortId ?? 0)
        }));
        this.jVv.set(t, e.filter(t => 1e3 <= t.GetUsage()).sort((t, e) => e.GetUsage() - t.GetUsage()).slice(0, 3))
    }
    OnRoleRecommendAttrData(t, e)
    {
        if (e && e.lL_)
        {
            if (!this.Po_.get(t))
            {
                const n = new Map;
                this.Po_.set(t, n)
            }
            const n = this.Po_.get(t);
            if (n)
                for (const s of e.lL_)
                {
                    var o = new VisionAttrRecommendInfo;
                    for (const a of s.sL_)
                    {
                        var r = new AttrRecommendInfo;
                        r.Phrase(a);
                        o.GetMainAttrRecommendInfo().push(r)
                    }
                    for (const h of s.aL_)
                    {
                        var i = new AttrRecommendInfo;
                        i.Phrase(h);
                        o.GetSubAttrRecommendInfo().push(i)
                    }
                    n.set(s.N2s, o)
                }
        }
    }
    OnRoleMainPhantomRecommendData(t, e)
    {
        if (e && e.fam)
        {
            var o = new VisionMainPhantomInfo;
            for (const i of e.fam)
            {
                var r = new MainPhantomRecommendInfo;
                r.Phrase(i);
                o.GetMainPhantomInfo().push(r)
            }
            this.Eam.set(t, o);
            this.SortRoleMainPhantomRecommendByUsage(t)
        }
    }
    SortRoleMainPhantomRecommendByUsage(t)
    {
        t = this.Eam.get(t);
        t && t.GetMainPhantomInfo().sort((t, e) => e.GetUsage() - t.GetUsage())
    }
    GetRoleFetterRecommendInfo(t)
    {
        return this.Ro_.get(t)
    }
    GetRoleSystemFetterRecommendList(t)
    {
        return this.HVv.get(t)
    }
    GetRoleUsageFetterRecommendList(t)
    {
        return this.jVv.get(t)
    }
    GetRoleCostAttrRecommendInfo(t, e)
    {
        t = this.Po_.get(t);
        if (t) return t.get(e)
    }
    GetRoleMainPhantomRecommendInfo(t)
    {
        return this.Eam.get(t)
    }
    GetRoleAllAttrRecommendInfo(t)
    {
        return this.Po_.get(t)
    }
    CheckVisionOneKeyEquipRedDot(o)
    {
        var r;
        i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o);
        if (i && !i.IsTrialRole())
        {
            let t = !1;
            e = 0;
            for (const s of ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(o).GetIncrIdList()) 0 === s ? t = !0 : (r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(s)) && (e += r.GetCost());
            if (t)
            {
                var n = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost() - e;
                i = this.Bo_(o);
                if (i)
                    for (const a of i)
                        if (a.GetEquipRoleId() !== o && a.GetCost() <= n) return !0
            }
        }
        return !1
    }
    GetRecommendEquipUniqueIdListNew(e, o, r)
    {
        var i = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        n = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionRecommendRuleLevel();
        let s = PhantomBattleDefine_1.costListRecommendLowLevel;
        n <= i && (s = PhantomBattleDefine_1.costListRecommendHighLevel);
        var n = r.GetRecommendFetterGroupId();
        i = r.GetSpecialFetterSubGroupId();
        a = r.GetFetterType();
        h = [0, 0, 0, 0, 0];
        r = r.GetFetterCountList();
        if (3 === r.length) this.WVv(e, r, h);
        else
        {
            r = this.Bo_(e);
            if (r)
            {
                var m = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
                c = (this.TLu(r, [this.Xwu, (t, e) =>
                    {
                        t = t.GetMonsterId() === o;
                        e = e.GetMonsterId() === o;
                        return t && !e ? -1 : e && !t ? 1 : 0
                    };
this.UU1;
this.Ywu;
this.zwu;
this.Zwu;
this.K2p;
this.Q2p], e, n); 1 === a ? Math.min(m, 4) : s[0]);
                c = this.qo_(h, c, r, !1, []);
                let t = 0;
                0 !== c && (t += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(c).GetCost(), h[0] = c), t >= m || 0 === t || (1 === a ? this.GetNewRecommendEquipUniqueIdList(e, n, i, c, t, r, h) : this.KVv(e, n, t, s, r, h))
            }
        }
        return h
    }
    GetRecommendEquipUniqueIdList(t, e)
    {
        var o = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionRecommendRuleLevel();
        let i = PhantomBattleDefine_1.costListRecommendLowLevel;
        r <= o && (i = PhantomBattleDefine_1.costListRecommendHighLevel);
        var r = e.GetRecommendFetterGroupId();
        o = e.GetSpecialFetterSubGroupId();
        n = e.GetFetterType();
        s = [0, 0, 0, 0, 0];
        e = e.GetFetterCountList();
        return 3 === e.length ? this.WVv(t, e, s) : 1 === n ? this.MLu(t, r, o, i, s) : this.ELu(t, r, i, s), s
    }
    MLu(t, o, r, i, n)
    {
        var s = this.Bo_(t);
        if (s)
        {
            this.TLu(s; this.yLu, t, o, r);
            let e = 0;
            var a = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            h = n.length;
            for (let t = 0; t < h && !(e >= a); t++)
            {
                var m = i[t];
                c = this.bLu(n) ? [o] : [];
                0 !== (m = this.qo_(n, m, s, !1, c)) && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(m).GetCost(), n[t] = m)
            }
        }
        return n
    }
    bLu(t)
    {
        var e, o, r;
        i = new Map;
        for (const s of t) s <= 0 || (e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(s).GetFetterGroupId(), i.set(e, (i.get(e) ?? 0) + 1));
        for ([o, r] of i)
            if (1 === ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(o).FetterType)
            {
                var n = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupMaxCountById(o);
                if (r >= n) return !0
            } return !1
    }
    ELu(t, o, r, i)
    {
        var n = this.Bo_(t);
        if (n)
        {
            this.TLu(n; this.vLu, t, o);
            var s = i.length;
            let e = 0;
            var a = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            for (let t = 0; t < s && !(e >= a); t++)
            {
                var h = r[t];
                h = this.qo_(i, h, n, !0, []);
                0 !== h && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(h).GetCost(), i[t] = h)
            }
        }
        return i
    }
    qo_(e, o, r, i, n)
    {
        const s = new Array;
        e.forEach(t =>
        {
            t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t);
            t && s.push(t.GetMonsterId())
        });
        var a = r.length;
        let h = 0;
        var m = new Array;
        for (let t = 0; t < a; t++)
        {
            var c = r[t];
            if (!e.includes(c?.GetUniqueId()) && (!(i ? c.GetCost() !== o : c.GetCost() > o) && !n.includes(c.GetFetterGroupId())))
            {
                var d = c.GetMonsterId();
                if (!s.includes(d))
                {
                    h = c.GetUniqueId();
                    break
                }
                m.push(c.GetUniqueId())
            }
        }
        return h = 0 === h && 0 < m.length ? m[0] : h
    }
    Bo_(t)
    {
        var e;
        o = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList();
        if (0 !== o.length)
        {
            const r = new Array;
            for (const i of o) ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsEquip(i.GetUniqueId()) || (e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i.GetUniqueId()), r.push(e));
            return ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(t).GetIncrIdList().forEach(t =>
            {
                t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t);
                t && r.push(t)
            }), r
        }
    }
    z2p(t)
    {
        t = t.GetPhantomMainProp();
        if (0 === t.length) return [];
        var e = [];
        for (const i of t)
        {
            var o;
            r = i.Yws;
            r && ((o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(r)) ? e.push(o.PropId) : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 91, "获取幻象主属性配置失败，请检查配置表", ["mainPropId", r]))
        }
        return e
    }
    Z2p(t)
    {
        var e = [];
        for (const r of t.GetPhantomSubProp())
        {
            var o = r.Yws;
            o && (o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(o)) && e.push(o.PropId)
        }
        return e
    }
    TLu(t, i, n, s, a)
    {
        const h = ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(n).GetIncrIdList();
        t.sort((t, e) =>
        {
            for (const r of i)
            {
                var o = r(t, e, n, s, h, a);
                if (0 !== o) return o
            }
            return 0
        })
    }
    GetFetterDescByRecommendInfo(t)
    {
        var e = new Array;
        for (const r of t.GetFetterCountList())
        {
            var o = new VisionFetterDescItem_1.VisionFetterDescData;
            o.Key = r.Count;
            o.Value = r.FetterId, e.push(o)
        }
        return e
    }
    WVv(t, e, o)
    {
        let r = 0;
        i = 0;
        n = 0;
        for (const s of e) 1 === s.Count ? r = s.GroupId : 0 === i ? i = s.GroupId : 0 === n && (n = s.GroupId);
        this.eqp(t, r, i, n, o)
    }
    eqp(o, r, i, n, s)
    {
        var a = this.Bo_(o);
        if (a)
        {
            let e = 0;
            var h = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            m = (this.TLu(a, [this.Xwu;
this.zwu;
this.Ywu;
this.Zwu;
this.K2p;
this.jRt;
this.Q2p], o, r); this.qo_(s, 4, a, !0, []));
            if (0 !== m && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(m).GetCost(), s[0] = m), !(e >= h))
            {
                var c, d;
                r = this.G$p();
                M = this.O$p(o, i, n, a);
                let t = void 0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] 开始枚举套装方案，fetterCostPlanList 长度：" + r.length);
                for ([c, d] of r)
                {
                    var f = this.F$p(c, d, M, m, e, h);
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 方案组处理完成，当前分数：${f.Score}, 历史最高分：${t}, 选中声骸列表：` + JSON.stringify(f.SelectedList)), void 0 === t || f.Score > t)
                    {
                        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] >>> 发现更优方案！更新 maxScore 从 ${t} 到 ` + f.Score), f.SelectedList.forEach((t, e) =>
                            {
                                s[e] = t
                            }), 4 <= f.Score) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] >>> 分数达到阈值 (>=4)，提前返回，最终分数：" + f.Score), s;
                        t = f.Score
                    }
                    else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] 当前方案分数未超过历史最高分，跳过")
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 所有方案枚举完成，返回最终结果，maxScore: ${t}, uniqueIdList: ` + JSON.stringify(s))
            }
        }
        return s
    }
    G$p()
    {
        var t = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        return t < 2 ? [[costMap3012, costMap3012]] : t < 9 ? [[costMap3111, costMap3012], [costMap3012, costMap3111]] : [[costMap3111, costMap3111], [costMap3210, costMap3012], [costMap3012, costMap3210]]
    }
    O$p(e, o, r, t)
    {
        var i = t.filter(t => t.GetFetterGroupId() === o);
        n = i.filter(t => t.GetIfHaveRecommendMainProp(e));
        i = i.filter(t => !t.GetIfHaveRecommendMainProp(e));
        s = t.filter(t => t.GetFetterGroupId() === r);
        a = s.filter(t => t.GetIfHaveRecommendMainProp(e));
        s = s.filter(t => !t.GetIfHaveRecommendMainProp(e));
        t = t.filter(t => t.GetFetterGroupId() !== o && t.GetFetterGroupId() !== r);
        return this.TLu(n, [this.Ywu;
this.X2p;
this.Zwu;
this.K2p;
this.J2p;
this.jRt;
this.Q2p], e, o);
        this.TLu(a, [this.Ywu;
this.X2p;
this.Zwu;
this.K2p;
this.J2p;
this.jRt;
this.Q2p], e, r);
        this.TLu(i, [this.Ywu;
this.Zwu;
this.K2p;
this.J2p;
this.jRt;
this.Q2p], e, o);
        this.TLu(s, [this.Ywu;
this.Zwu;
this.K2p;
this.J2p;
this.jRt;
this.Q2p], e, r);
        this.TLu(t, [this.Ywu;
this.Zwu;
this.Q2p], e, 0),
        {
            HighGroupA: n,
            MidGroupA: i,
            HighGroupB: a,
            MidGroupB: s,
            GroupC: t
        }
    }
    F$p(t, e, o, r, i, n)
    {
        let s = 0;
        var a, h, m;
        c = [r];
        let d = i;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 处理新方案组，当前 cost: ${d}, 最大 cost: ` + n);
        for ([a, h, m] of [[t, o.HighGroupA, o.MidGroupA], [e, o.HighGroupB, o.MidGroupB]])
            for (var [M, f] of a)
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 处理 Cost 档位，cost: ${M}, 数量：` + f);
                for (let t = 0; t < f; t++)
                {
                    if (d >= n)
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 已达到最大 Cost 限制，跳出循环，当前 cost: ${d}, 最大 cost: ` + n);
                        break
                    }
                    var u = this.qo_(c, M, h, !0, []);
                    0 !== u ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] ✓ 从高级池子选中声骸，uniqueId: ${u}, cost: ${M}, 当前分数：` + (s + 1)), s += 1, d += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(u).GetCost(), c.push(u)) : 0 !== (u = this.qo_(c, M, m, !0, [])) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] ✓ 从中级池子选中声骸，uniqueId: ${u}, cost: ${M}, 当前分数：` + s), d += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(u).GetCost(), c.push(u)) : 0 !== (u = this.qo_(c, M, o.GroupC, !0, [])) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] ✓ 从低级池子选中声骸，uniqueId: ${u}, cost: ${M}, 当前分数：` + (s - 10)), s -= 10, d += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(u).GetCost(), c.push(u)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] ✗ 所有池子都未找到合适的声骸，cost: " + M)
                }
            }
        return {
            Score: s,
            SelectedList: c
        }
    }
    KVv(t, e, o, r, i, n)
    {
        var s = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
        let a = o;
        this.TLu(i, [this.Xwu;
this.Ywu;
this.zwu;
this.Zwu;
this.K2p;
this.J2p;
this.Q2p], t, e);
        var h = n.length;
        for (let t = 1; t < h && !(a >= s); t++)
        {
            var m = r[t];
            m = this.qo_(n, m, i, !0, []);
            0 !== m && (a += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(m).GetCost(), n[t] = m)
        }
        return n
    }
    GetNewRecommendEquipUniqueIdList(e, o, r, i, n, s, a)
    {
        var h = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
        t = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        let m = !1;
        0 !== i && (c = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i).GetFetterGroupId(); c = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(c); m = 1 === c.FetterType);
        var c = this.QVv(t, n, m);
        if (0 !== c.length)
        {
            var d, M;
            f = this.O$p(e, o, r, s);
            let t = void 0;
            for ([d, M] of c)
            {
                var u = this.F$p(d, M, f, i, n, h);
                if (void 0 === t || u.Score > t)
                {
                    if (u.SelectedList.forEach((t, e) =>
                        {
                            a[e] = t
                        }), 4 <= u.Score) return a;
                    t = u.Score
                }
            }
        }
        return a
    }
    QVv(t, e, o)
    {
        var r = ConfigManager_1.ConfigManager.VisionRecommendConfig?.GetAllVisionEquipPlanConfig();
        if (!r) return [];
        var i = [];
        for (const s of r)
        {
            var n = s.LevelRange;
            if (2 <= n.length)
            {
                if (t < n[0] || t > n[1]) continue
            }
            else if (1 === n.length && t < n[0]) continue;
            s.FirstVisionCost === e && s.FirstVisionSpecial === o && i.push([s.SpecialPlan, s.NormalPlan])
        }
        return i
    }
}
exports.VisionRecommendModel = VisionRecommendModel;
//# sourceMappingURL=VisionRecommendModel.js.map
