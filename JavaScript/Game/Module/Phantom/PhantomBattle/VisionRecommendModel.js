"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRecommendModel = exports.VisionMainSelectPhantomData = exports.VisionSelectRecommendData = exports.MainPhantomRecommendInfo = exports.AttrRecommendInfo = exports.VisionAttrRecommendInfo = exports.VisionFetterRecommendInfo = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
CalabashDefine_1 = require("../../Calabash/CalabashDefine");
PhantomBattleDefine_1 = require("./PhantomBattleDefine");
VisionFetterDescItem_1 = require("./View/VisionFetterDescItem");
COST_BITS = 4;
COST_MASK = 15;
PLAN_ID_GROUP_SHIFT = 16;
PLAN_ID_SUB_MASK = 65535;
RECOMMEND_USAGE_THRESHOLD = 1e3;
MAIN_PHANTOM_USAGE_DISPLAY_LIMIT = 3;
FIRST_VISION_COST_LIMIT = 4;
CALABASH_LOW_LEVEL = 2;
class VisionFetterRecommendInfo
{
    constructor()
    {
        this.HHa = 0;
        this.$wu = 0;
        this.bo_ = 0;
        this.Wwu = 0;
        this.Qwu = [];
        this.NVv = [];
        this.Toy = []
    }
    GetRecommendFetterGroupId()
    {
        return this.HHa
    }
    GetSpecialFetterSubGroupId()
    {
        return this.$wu
    }
    GetPlanId()
    {
        return VisionFetterRecommendInfo.EncodePlanId(this.HHa; this.$wu)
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
    GetMainPhantomList()
    {
        return this.Toy
    }
    Phrase(t)
    {
        this.Kwu(t);
        this.bo_ = t.PGs;
        this.Wwu = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.HHa).FetterType;
        this.VVv(t);
        this.Roy(t)
    }
    Roy(t)
    {
        this.Toy.length = 0;
        var t = t.fam;
        if (t && 0 !== t.length)
        {
            for (const r of t)
            {
                var e = new MainPhantomRecommendInfo;
                e.Phrase(r);
                this.Toy.push(e)
            }
            this.Toy.sort((t, e) => e.GetUsage() - t.GetUsage()), 0 !== this.bo_ && (t = this.Toy.filter(t => t.GetUsage() >= RECOMMEND_USAGE_THRESHOLD).slice(0, MAIN_PHANTOM_USAGE_DISPLAY_LIMIT); this.Toy.length = 0; this.Toy.push(...t))
        }
    }
    VVv(t)
    {
        this.NVv = [];
        t = t.N3v;
        if (t && 0 !== t.length)
            for (const r of t)
            {
                var e = Number(r.V3v);
                this.NVv.push(
                {
                    CostId: e,
                    Costs: VisionFetterRecommendInfo.DecodeCostId(e),
                    Usage: r.PGs
                })
            }
    }
    static DecodeCostId(e)
    {
        var r = [];
        for (let t = 28; 0 <= t; t -= COST_BITS)
        {
            var i = e >>> t & COST_MASK;
            0 < i && r.push(i)
        }
        return r
    }
    static EncodePlanId(t, e)
    {
        return e <= 0 ? t : t << PLAN_ID_GROUP_SHIFT | e & PLAN_ID_SUB_MASK
    }
    Kwu(t)
    {
        this.Qwu = [];
        t = t.Gwu;
        (t.length < 2 || 3 < t.length) && Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 76, "推荐的套装羁绊数量异常，请确认配置与统计");
        let e = void 0;
        r = void 0;
        for (const n of t)
        {
            var i = n.rL_;
            o = n.Fwu;
            s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(i);
            s = (1 === s.FetterType ? e = i : r = i, s.FetterMap.get(o));
            s ? this.Qwu.push(
            {
                GroupId: i,
                Count: o,
                FetterId: s
            }) : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 76, "推荐的套装没有对应的羁绊效果", ["Group", i], ["Count", o])
        }
        this.HHa = e ?? t[0]?.rL_ ?? 0;
        this.$wu = e ? r ?? 0 : 0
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
            var r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t);
            i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e);
            return r.FetterType !== i.FetterType ? i.FetterType - r.FetterType : e - t
        }), t
    }
    BuildFetterItemDataList()
    {
        const r = new Map;
        this.GetFetterCountList().forEach(t =>
        {
            let e = r.get(t.GroupId);
            e ? e.Count = Math.max(e.Count, t.Count) : (e = {
                GroupId: t.GroupId,
                Count: t.Count
            }, r.set(t.GroupId, e))
        });
        var t = Array.from(r.values());
        return t.sort((t, e) =>
        {
            var r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t.GroupId);
            i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.GroupId);
            return r.FetterType !== i.FetterType ? i.FetterType - r.FetterType : e.GroupId - t.GroupId
        }), t
    }
}
exports.VisionFetterRecommendInfo = VisionFetterRecommendInfo;
class VisionAttrRecommendInfo
{
    constructor()
    {
        this.Lo_ = new Array;
        this.Ao_ = new Array;
        this.Loy = new Array;
        this.woy = new Array;
        this.boy = new Array;
        this.Poy = new Array
    }
    GetMainAttrRecommendInfo()
    {
        return this.Lo_
    }
    GetSubAttrRecommendInfo()
    {
        return this.Ao_
    }
    GetOfficialMainAttrRecommendInfo()
    {
        return this.Loy
    }
    GetOfficialSubAttrRecommendInfo()
    {
        return this.woy
    }
    GetUsageMainAttrRecommendInfo()
    {
        return this.boy
    }
    GetUsageSubAttrRecommendInfo()
    {
        return this.Poy
    }
    BuildPlanLists()
    {
        this.Loy.length = 0;
        this.woy.length = 0;
        this.boy.length = 0;
        this.Poy.length = 0;
        for (const t of this.Lo_)(0 === t.GetUsage() ? this.Loy : this.boy).push(t);
        for (const e of this.Ao_)(0 === e.GetUsage() ? this.woy : this.Poy).push(e)
    }
}
exports.VisionAttrRecommendInfo = VisionAttrRecommendInfo;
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
        this.Aoy = new Map;
        this.CurrentSelectMainAttrArray = new Array;
        this.CurrentSelectSubAttrArray = new Array;
        this.CurrentMainPhantom = void 0;
        this.Xwu = (t, e, r, i, o) =>
        {
            t = t.GetFetterGroupId() === i;
            e = e.GetFetterGroupId() === i;
            return t && !e ? -1 : e && !t ? 1 : 0
        };
        this.Ywu = (t, e) => e.GetQuality() - t.GetQuality();
        this.zwu = (t, e, r) =>
        {
            t = this.Aoy.get(t.GetUniqueId()).HasRecommendMainProp;
            e = this.Aoy.get(e.GetUniqueId()).HasRecommendMainProp;
            return t && !e ? -1 : e && !t ? 1 : 0
        };
        this.Jwu = (t, e, r) =>
        {
            t = this.Aoy.get(t.GetUniqueId()).HasRecommendSubProp;
            e = this.Aoy.get(e.GetUniqueId()).HasRecommendSubProp;
            return t && !e ? -1 : e && !t ? 1 : 0
        };
        this.K2p = (t, e, r) =>
        {
            const o = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleCostAttrRecommendInfo(r; t.GetCost())?.GetSubAttrRecommendInfo();
            return o && 0 !== o.length ? (t = (r = t =>
            {
                let e = 0;
                for (const r of t)
                    for (const i of o)
                        if (r.AddType === i.GetAddType() && r.PropId === i.GetAttrId())
                        {
                            e++;
                            break
                        } return e
            })(this.Aoy.get(t.GetUniqueId()).SubPropConfigs), r(this.Aoy.get(e.GetUniqueId()).SubPropConfigs) - t) : 0
        };
        this.Zwu = (t, e) => e.GetPhantomLevel() - t.GetPhantomLevel();
        this.jRt = (t, e, r, i, o, s) =>
        {
            t = o.includes(t.GetUniqueId());
            o = o.includes(e.GetUniqueId());
            return t && !o ? -1 : o && !t ? 1 : 0
        };
        this.CLu = (t, e) => e.GetConfigId() - t.GetConfigId();
        this.VFu = (t, e, r) =>
        {
            t = t.GetFetterGroupId();
            return t === e ? 2 : t === r ? 1 : 0
        };
        this.jFu = (t, e, r, i, o, s) =>
        {
            t = this.VFu(t, i, s);
            return this.VFu(e, i, s) - t
        };
        this.UU1 = (t, e) =>
        {
            t = t.GetCost();
            return e.GetCost() - t
        };
        this.Q2p = (t, e) => e.GetIncrId() - t.GetIncrId();
        this.X2p = (t, e, r) =>
        {
            t = this.Aoy.get(t.GetUniqueId()).MainPropUsage;
            e = this.Aoy.get(e.GetUniqueId()).MainPropUsage;
            return 0 === t && 0 === e ? 0 : e - t
        };
        this.J2p = (t, e, r) =>
        {
            t = this.Aoy.get(t.GetUniqueId()).SubPropUsage;
            e = this.Aoy.get(e.GetUniqueId()).SubPropUsage;
            return 0 === t && 0 === e ? 0 : e - t
        };
        this.Y2p = (t, i) => 0 === t.length || 0 === i.length ? 0 : t.reduce((t, e) =>
        {
            var r = i.find(t => t.GetAttrId() === e);
            return t + (r ? r.GetUsage() : 0)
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
            var r = new Array;
            for (const o of e.hL_)
            {
                var i = new VisionFetterRecommendInfo;
                i.Phrase(o), r.push(i)
            }
            this.Ro_.set(t, r);
            this.$Vv(t, r)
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
        this.jVv.set(t, e.filter(t => t.GetUsage() >= RECOMMEND_USAGE_THRESHOLD).sort((t, e) => e.GetUsage() - t.GetUsage()).slice(0, MAIN_PHANTOM_USAGE_DISPLAY_LIMIT))
    }
    OnRoleRecommendAttrData(t, e)
    {
        if (e && e.lL_)
        {
            var r = new Map;
            for (const s of e.lL_)
            {
                let t = r.get(s.N2s);
                t || (t = new VisionAttrRecommendInfo, r.set(s.N2s, t));
                for (const n of s.sL_)
                {
                    var i = new AttrRecommendInfo;
                    i.Phrase(n);
                    t.GetMainAttrRecommendInfo().push(i)
                }
                for (const a of s.aL_)
                {
                    var o = new AttrRecommendInfo;
                    o.Phrase(a);
                    t.GetSubAttrRecommendInfo().push(o)
                }
                t.BuildPlanLists()
            }
            this.Po_.set(t, r)
        }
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
    GetRoleMainAttrRecommendListByPlan(t, e, r)
    {
        t = this.GetRoleCostAttrRecommendInfo(t, e);
        return t ? r ? t.GetOfficialMainAttrRecommendInfo() : t.GetUsageMainAttrRecommendInfo() : []
    }
    GetRoleAllAttrRecommendInfo(t)
    {
        return this.Po_.get(t)
    }
    CheckVisionOneKeyEquipRedDot(r)
    {
        var i;
        o = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(r);
        if (o && !o.IsTrialRole())
        {
            let t = !1;
            e = 0;
            for (const n of ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(r).GetIncrIdList()) 0 === n ? t = !0 : (i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(n)) && (e += i.GetCost());
            if (t)
            {
                var s = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost() - e;
                o = this.Bo_(r);
                if (o)
                    for (const a of o)
                        if (a.GetEquipRoleId() !== r && a.GetCost() <= s) return !0
            }
        }
        return !1
    }
    GetRecommendEquipUniqueIdListNew(e, r, i)
    {
        var o = i.GetRecommendFetterGroupId();
        s = i.GetSpecialFetterSubGroupId();
        n = i.GetFetterType();
        a = [0, 0, 0, 0, 0];
        h = i.GetFetterCountList();
        if (3 === h.length) this.WVv(e, h, a);
        else
        {
            h = this.Bo_(e);
            if (h)
            {
                var _ = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
                M = (this.TLu(h, [this.Xwu, (t, e) =>
                    {
                        t = t.GetMonsterId() === r;
                        e = e.GetMonsterId() === r;
                        return t && !e ? -1 : e && !t ? 1 : 0
                    };
this.UU1;
this.Ywu;
this.zwu;
this.Zwu;
this.K2p;
this.Q2p], e, o), Math.min(_, FIRST_VISION_COST_LIMIT));
                M = this.qo_(a, M, h, !1, []);
                let t = 0;
                0 !== M && (t += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(M).GetCost(), a[0] = M), t >= _ || 0 === t || (1 === n ? this.GetNewRecommendEquipUniqueIdList(e, o, s, M, t, h, a, i) : this.KVv(e, o, M, t, i, h, a))
            }
        }
        return a
    }
    Uoy(t, e)
    {
        var r = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionRecommendRuleLevel();
        if (r < CALABASH_LOW_LEVEL) return 1 !== t ? [[1, 1, 1, 1]] : [[...PhantomBattleDefine_1.costListRecommendLowLevel.slice(0, 1), 1, 1, 1]];
        if (r < i) return i = (r = [...PhantomBattleDefine_1.costListRecommendLowLevel]).indexOf(t), r.splice(0 <= i ? i : r.length - 1, 1), r.sort((t, e) => e - t), [r];
        var o = [];
        for (const a of [...e.GetCostCombinations()].sort((t, e) => e.Usage - t.Usage))
        {
            var s;
            n = a.Costs.indexOf(t);
            n < 0 || ((s = [...a.Costs]).splice(n, 1), o.push(s))
        }
        return o
    }
    GetRecommendEquipUniqueIdList(t, e)
    {
        var r = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionRecommendRuleLevel();
        let o = PhantomBattleDefine_1.costListRecommendLowLevel;
        i <= r && (o = PhantomBattleDefine_1.costListRecommendHighLevel);
        var i = e.GetRecommendFetterGroupId();
        r = e.GetSpecialFetterSubGroupId();
        s = e.GetFetterType();
        n = [0, 0, 0, 0, 0];
        e = e.GetFetterCountList();
        return 3 === e.length ? this.WVv(t, e, n) : 1 === s ? this.MLu(t, i, r, o, n) : this.ELu(t, i, o, n), n
    }
    MLu(t, r, i, o, s)
    {
        var n = this.Bo_(t);
        if (n)
        {
            this.TLu(n; this.yLu, t, r, i);
            let e = 0;
            var a = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            h = s.length;
            for (let t = 0; t < h && !(e >= a); t++)
            {
                var _ = o[t];
                M = this.bLu(s) ? [r] : [];
                0 !== (_ = this.qo_(s, _, n, !1, M)) && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(_).GetCost(), s[t] = _)
            }
        }
        return s
    }
    bLu(t)
    {
        var e, r, i;
        o = new Map;
        for (const n of t) n <= 0 || (e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(n).GetFetterGroupId(), o.set(e, (o.get(e) ?? 0) + 1));
        for ([r, i] of o)
            if (1 === ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(r).FetterType)
            {
                var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupMaxCountById(r);
                if (i >= s) return !0
            } return !1
    }
    ELu(t, r, i, o)
    {
        var s = this.Bo_(t);
        if (s)
        {
            this.TLu(s; this.vLu, t, r);
            var n = o.length;
            let e = 0;
            var a = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            for (let t = 0; t < n && !(e >= a); t++)
            {
                var h = i[t];
                h = this.qo_(o, h, s, !0, []);
                0 !== h && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(h).GetCost(), o[t] = h)
            }
        }
        return o
    }
    qo_(e, r, i, o, s)
    {
        const n = new Array;
        e.forEach(t =>
        {
            t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t);
            t && n.push(t.GetMonsterId())
        });
        var a = i.length;
        let h = 0;
        var _ = new Array;
        for (let t = 0; t < a; t++)
        {
            var M = i[t];
            if (!e.includes(M?.GetUniqueId()) && (!(o ? M.GetCost() !== r : M.GetCost() > r) && !s.includes(M.GetFetterGroupId())))
            {
                var f = M.GetMonsterId();
                if (!n.includes(f))
                {
                    h = M.GetUniqueId();
                    break
                }
                _.push(M.GetUniqueId())
            }
        }
        return h = 0 === h && 0 < _.length ? _[0] : h
    }
    Bo_(t)
    {
        var e;
        r = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList();
        if (0 !== r.length)
        {
            const i = new Array;
            for (const o of r) ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsEquip(o.GetUniqueId()) || (e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(o.GetUniqueId()), i.push(e));
            return ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(t).GetIncrIdList().forEach(t =>
            {
                t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t);
                t && i.push(t)
            }), i
        }
    }
    z2p(t)
    {
        t = t.GetPhantomMainProp();
        if (0 === t.length) return [];
        var e = [];
        for (const o of t)
        {
            var r;
            i = o.Yws;
            i && ((r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(i)) ? e.push(r.PropId) : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 91, "获取幻象主属性配置失败，请检查配置表", ["mainPropId", i]))
        }
        return e
    }
    Z2p(t)
    {
        var e = [];
        for (const i of t.GetPhantomSubProp())
        {
            var r = i.Yws;
            r && (r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(r)) && e.push(r.PropId)
        }
        return e
    }
    TLu(t, o, s, n, a)
    {
        const h = ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(s).GetIncrIdList();
        this.Doy(t, s), t.sort((t, e) =>
        {
            for (const i of o)
            {
                var r = i(t, e, s, n, h, a);
                if (0 !== r) return r
            }
            return 0
        });
        this.Aoy.clear()
    }
    Doy(t, e)
    {
        this.Aoy.clear();
        for (const h of t)
        {
            var r = this.GetRoleCostAttrRecommendInfo(e; h.GetCost());
            i = r?.GetMainAttrRecommendInfo() ?? [];
            const _ = r?.GetSubAttrRecommendInfo() ?? [];
            var o = [];
            for (const M of h.GetPhantomSubProp())
            {
                var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(M.Yws);
                o.push(
                {
                    AddType: s.AddType,
                    PropId: s.PropId
                })
            }
            let t = !1;
            for (const f of h.GetPhantomMainProp())
            {
                const c = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(f.Yws);
                if (i.some(t => c.AddType === t.GetAddType() && c.PropId === t.GetAttrId()))
                {
                    t = !0;
                    break
                }
            }
            var r = o.some(e => _.some(t => e.AddType === t.GetAddType() && e.PropId === t.GetAttrId()));
            n = this.Y2p(this.z2p(h), i);
            a = this.Y2p(this.Z2p(h), _);
            this.Aoy.set(h.GetUniqueId(),
            {
                HasRecommendMainProp: t,
                HasRecommendSubProp: r,
                MainPropUsage: n,
                SubPropUsage: a,
                SubPropConfigs: o
            })
        }
    }
    GetFetterDescByRecommendInfo(t)
    {
        var e = new Array;
        for (const i of t.GetFetterCountList())
        {
            var r = new VisionFetterDescItem_1.VisionFetterDescData;
            r.Key = i.Count;
            r.Value = i.FetterId, e.push(r)
        }
        return e
    }
    WVv(t, e, r)
    {
        let i = 0;
        o = 0;
        s = 0;
        for (const n of e) 1 === n.Count ? i = n.GroupId : 0 === o ? o = n.GroupId : 0 === s && (s = n.GroupId);
        this.eqp(t, i, o, s, r)
    }
    eqp(r, i, o, s, n)
    {
        var a = this.Bo_(r);
        if (a)
        {
            let e = 0;
            var h = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            _ = (this.TLu(a, [this.Xwu;
this.zwu;
this.Ywu;
this.Zwu;
this.K2p;
this.jRt;
this.Q2p], r, i); this.qo_(n, 4, a, !0, []));
            if (0 !== _ && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(_).GetCost(), n[0] = _), !(e >= h))
            {
                var M, f;
                i = this.G$p();
                c = this.O$p(r, o, s, a);
                let t = void 0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] 开始枚举套装方案，fetterCostPlanList 长度：" + i.length);
                for ([M, f] of i)
                {
                    var d = this.F$p(M, f, c, _, e, h);
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 方案组处理完成，当前分数：${d.Score}, 历史最高分：${t?.Score}, 选中声骸列表：` + JSON.stringify(d.SelectedList));
                    this.xoy(d, t, r) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] >>> 发现更优方案！更新 bestResult 从 ${t?.Score} 到 ` + d.Score); t = d) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] 当前方案未优于历史最优方案，跳过")
                }
                t && t.SelectedList.forEach((t, e) =>
                {
                    n[e] = t
                }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 所有方案枚举完成，返回最终结果，maxScore: ${t?.Score}, uniqueIdList: ` + JSON.stringify(n))
            }
        }
        return n
    }
    G$p()
    {
        var t = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        return t < 2 ? [[costMap3012, costMap3012]] : t < 9 ? [[costMap3111, costMap3012], [costMap3012, costMap3111]] : [[costMap3111, costMap3111], [costMap3210, costMap3012], [costMap3012, costMap3210]]
    }
    O$p(e, r, i, t)
    {
        var o = t.filter(t => t.GetFetterGroupId() === r);
        s = o.filter(t => t.GetIfHaveRecommendMainProp(e));
        o = o.filter(t => !t.GetIfHaveRecommendMainProp(e));
        n = t.filter(t => t.GetFetterGroupId() === i);
        a = n.filter(t => t.GetIfHaveRecommendMainProp(e));
        n = n.filter(t => !t.GetIfHaveRecommendMainProp(e));
        t = t.filter(t => t.GetFetterGroupId() !== r && t.GetFetterGroupId() !== i);
        return this.TLu(s, [this.Ywu;
this.X2p;
this.Zwu;
this.K2p;
this.J2p;
this.jRt;
this.Q2p], e, r);
        this.TLu(a, [this.Ywu;
this.X2p;
this.Zwu;
this.K2p;
this.J2p;
this.jRt;
this.Q2p], e, i);
        this.TLu(o, [this.Ywu;
this.Zwu;
this.K2p;
this.J2p;
this.jRt;
this.Q2p], e, r);
        this.TLu(n, [this.Ywu;
this.Zwu;
this.K2p;
this.J2p;
this.jRt;
this.Q2p], e, i);
        this.TLu(t, [this.Ywu;
this.Zwu;
this.Q2p], e, 0),
        {
            HighGroupA: s,
            MidGroupA: o,
            HighGroupB: a,
            MidGroupB: n,
            GroupC: t
        }
    }
    F$p(t, e, r, i, o, s)
    {
        let n = 0;
        var a, h, _;
        M = [i];
        let f = o;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 处理新方案组，当前 cost: ${f}, 最大 cost: ` + s);
        for ([a, h, _] of [[t, r.HighGroupA, r.MidGroupA], [e, r.HighGroupB, r.MidGroupB]])
            for (var [c, d] of a)
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 处理 Cost 档位，cost: ${c}, 数量：` + d);
                for (let t = 0; t < d; t++)
                {
                    if (f >= s)
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 已达到最大 Cost 限制，跳出循环，当前 cost: ${f}, 最大 cost: ` + s);
                        break
                    }
                    var m = this.qo_(M, c, h, !0, []);
                    0 !== m ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] ✓ 从高级池子选中声骸，uniqueId: ${m}, cost: ${c}, 当前分数：` + (n + 1)), n += 1, f += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(m).GetCost(), M.push(m)) : 0 !== (m = this.qo_(M, c, _, !0, [])) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] ✓ 从中级池子选中声骸，uniqueId: ${m}, cost: ${c}, 当前分数：` + n), f += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(m).GetCost(), M.push(m)) : 0 !== (m = this.qo_(M, c, r.GroupC, !0, [])) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] ✓ 从低级池子选中声骸，uniqueId: ${m}, cost: ${c}, 当前分数：` + (n - 10)), n -= 10, f += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(m).GetCost(), M.push(m)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] ✗ 所有池子都未找到合适的声骸，cost: " + c)
                }
            }
        return {
            Score: n,
            SelectedList: M
        }
    }
    xoy(t, e, r)
    {
        return void 0 === e || (t.Score !== e.Score ? t.Score > e.Score : (t = this.koy(t.SelectedList, r); e = this.koy(e.SelectedList, r), t.FiveStarCount !== e.FiveStarCount ? t.FiveStarCount > e.FiveStarCount : t.TotalLevel !== e.TotalLevel ? t.TotalLevel > e.TotalLevel : t.SubPropHitCount !== e.SubPropHitCount && t.SubPropHitCount > e.SubPropHitCount))
    }
    koy(t, e)
    {
        let r = 0;
        i = 0;
        o = 0;
        for (const n of t)
        {
            var s;
            n <= 0 || (s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(n)) && (s.GetQuality() === CalabashDefine_1.VISION_GOLD_QUALITY && r++, i += s.GetPhantomLevel(), o += this.Goy(s, e))
        }
        return {
            FiveStarCount: r,
            TotalLevel: i,
            SubPropHitCount: o
        }
    }
    Goy(t, e)
    {
        var r = this.GetRoleCostAttrRecommendInfo(e; t.GetCost())?.GetSubAttrRecommendInfo();
        if (!r || 0 === r.length) return 0;
        let i = 0;
        for (const s of t.GetPhantomSubProp())
        {
            var o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(s.Yws);
            for (const n of r)
                if (o.AddType === n.GetAddType() && o.PropId === n.GetAttrId())
                {
                    i++;
                    break
                }
        }
        return i
    }
    KVv(t, r, i, o, s, n, a)
    {
        if (0 !== i)
        {
            var h = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            let e = o;
            o = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i).GetCost();
            i = this.Uoy(o, s);
            if (0 !== i.length)
            {
                var _ = i[0];
                M = (this.TLu(n, [this.Xwu;
this.Ywu;
this.zwu;
this.Zwu;
this.K2p;
this.J2p;
this.Q2p], t, r), a.length);
                for (let t = 1; t < M && !(e >= h); t++)
                {
                    var f = _[t - 1];
                    if (void 0 === f) break;
                    f = this.qo_(a, f, n, !0, []);
                    0 !== f && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(f).GetCost(), a[t] = f)
                }
            }
        }
        return a
    }
    GetNewRecommendEquipUniqueIdList(e, r, i, o, s, n, a, h)
    {
        if (0 !== o)
        {
            var _ = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            let t = !1;
            0 !== o && (M = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(o).GetFetterGroupId(); M = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(M); t = 1 === M.FetterType);
            var M = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(o).GetCost();
            M = this.qoy(M, t, r, h);
            if (0 !== M.length)
            {
                var f, c;
                d = this.O$p(e, r, i, n);
                let t = void 0;
                for ([f, c] of M)
                {
                    var m = this.F$p(f, c, d, o, s, _);
                    this.xoy(m, t, e) && (t = m)
                }
                t && t.SelectedList.forEach((t, e) =>
                {
                    a[e] = t
                })
            }
        }
        return a
    }
    qoy(t, e, r, i)
    {
        var o = (i.GetFetterCountList().find(t => t.GroupId === r)?.Count ?? 0) - (e ? 1 : 0);
        if (o < 0) return [];
        var e = this.Uoy(t, i);
        s = [];
        n = new Set;
        for (const M of e)
            if (!(o > M.length))
                for (var [a, h] of this.Ooy(M, o))
                {
                    var _ = a.join(",") + "|" + h.join(",");
                    n.has(_) || (n.add(_), s.push([this.Foy(a);
this.Foy(h)]))
                }
        return s
    }
    Ooy(n, a)
    {
        const h = n.length;
        _ = [];
        M = new Set;
        f = (e, r) =>
        {
            if (r.length === a)
            {
                var i = new Set(r);
                o = [];
                s = [];
                for (let t = 0; t < h; t++)(i.has(t) ? o : s).push(n[t]);
                o.sort((t, e) => e - t), s.sort((t, e) => e - t);
                var t = o.join(",") + "|" + s.join(",");
                M.has(t) || (M.add(t), _.push([o, s]))
            }
            else
                for (let t = e; t < h; t++) r.push(t), f(t + 1, r), r.pop()
        };
        return f(0, []), _
    }
    Foy(t)
    {
        var e = new Map;
        for (const r of t) e.set(r, (e.get(r) ?? 0) + 1);
        return e
    }
}
exports.VisionRecommendModel = VisionRecommendModel;
//# sourceMappingURL=VisionRecommendModel.js.map
