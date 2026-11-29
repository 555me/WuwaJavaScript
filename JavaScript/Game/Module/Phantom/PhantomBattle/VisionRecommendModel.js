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
        this.Oty = [];
        this.oiS = []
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
        return this.Oty
    }
    GetMainPhantomList()
    {
        return this.oiS
    }
    Phrase(t)
    {
        this.Kwu(t);
        this.bo_ = t.PGs;
        this.Wwu = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.HHa).FetterType;
        this.Fty(t);
        this.niS(t)
    }
    niS(t)
    {
        this.oiS.length = 0;
        t = t.fam;
        if (t && 0 !== t.length)
        {
            for (const r of t)
            {
                var e = new MainPhantomRecommendInfo;
                e.Phrase(r);
                this.oiS.push(e)
            }
            this.oiS.sort((t, e) => e.GetUsage() - t.GetUsage())
        }
    }
    Fty(t)
    {
        this.Oty = [];
        t = t.eYv;
        if (t && 0 !== t.length)
            for (const r of t)
            {
                var e = Number(r.tYv);
                this.Oty.push(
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
        this.yGy = new Array;
        this.SGy = new Array;
        this.MGy = new Array;
        this.EGy = new Array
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
        return this.yGy
    }
    GetOfficialSubAttrRecommendInfo()
    {
        return this.SGy
    }
    GetUsageMainAttrRecommendInfo()
    {
        return this.MGy
    }
    GetUsageSubAttrRecommendInfo()
    {
        return this.EGy
    }
    BuildPlanLists()
    {
        this.yGy.length = 0;
        this.SGy.length = 0;
        this.MGy.length = 0;
        this.EGy.length = 0;
        for (const t of this.Lo_)(0 === t.GetUsage() ? this.yGy : this.MGy).push(t);
        for (const e of this.Ao_)(0 === e.GetUsage() ? this.SGy : this.EGy).push(e)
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
        this.Nty = new Map;
        this.Vty = new Map;
        this.Po_ = new Map;
        this.zPy = new Map;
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
            t = this.zPy.get(t.GetUniqueId()).HasRecommendMainProp;
            e = this.zPy.get(e.GetUniqueId()).HasRecommendMainProp;
            return t && !e ? -1 : e && !t ? 1 : 0
        };
        this.Jwu = (t, e, r) =>
        {
            t = this.zPy.get(t.GetUniqueId()).HasRecommendSubProp;
            e = this.zPy.get(e.GetUniqueId()).HasRecommendSubProp;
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
            })(this.zPy.get(t.GetUniqueId()).SubPropConfigs), r(this.zPy.get(e.GetUniqueId()).SubPropConfigs) - t) : 0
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
            t = this.zPy.get(t.GetUniqueId()).MainPropUsage;
            e = this.zPy.get(e.GetUniqueId()).MainPropUsage;
            return 0 === t && 0 === e ? 0 : e - t
        };
        this.J2p = (t, e, r) =>
        {
            t = this.zPy.get(t.GetUniqueId()).SubPropUsage;
            e = this.zPy.get(e.GetUniqueId()).SubPropUsage;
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
            this.Hty(t, r)
        }
    }
    Hty(t, e)
    {
        this.Nty.set(t, e.filter(t => 0 === t.GetUsage()).sort((t, e) =>
        {
            t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(t.GetRecommendFetterGroupId());
            e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(e.GetRecommendFetterGroupId());
            return (t?.SortId ?? 0) - (e?.SortId ?? 0)
        }));
        this.Vty.set(t, e.filter(t => 0 !== t.GetUsage()).sort((t, e) => e.GetUsage() - t.GetUsage()))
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
        return this.Nty.get(t)
    }
    GetRoleUsageFetterRecommendList(t)
    {
        return this.Vty.get(t)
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
        if (3 === h.length) this.jty(e, h, a);
        else
        {
            h = this.Bo_(e);
            if (h)
            {
                var f = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
                _ = (this.TLu(h, [this.Xwu, (t, e) =>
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
this.Q2p], e, o), Math.min(f, FIRST_VISION_COST_LIMIT));
                _ = this.qo_(a, _, h, !1, []);
                let t = 0;
                0 !== _ && (t += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(_).GetCost(), a[0] = _), t >= f || 0 === t || (1 === n ? this.GetNewRecommendEquipUniqueIdList(e, o, s, _, t, h, a, i) : this.$ty(e, o, _, t, i, h, a))
            }
        }
        return a
    }
    wGy(t, e)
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
        return 3 === e.length ? this.jty(t, e, n) : 1 === s ? this.MLu(t, i, r, o, n) : this.ELu(t, i, o, n), n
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
                var f = o[t];
                _ = this.bLu(s) ? [r] : [];
                0 !== (f = this.qo_(s, f, n, !1, _)) && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(f).GetCost(), s[t] = f)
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
        a = new Map;
        e.forEach(e =>
        {
            e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(e);
            if (e)
            {
                var r = e.GetMonsterId();
                n.push(r);
                let t = a.get(r);
                t || (t = new Set, a.set(r, t)), t.add(e.GetFetterGroupId())
            }
        });
        var h = i.length;
        let f = 0;
        var _ = new Array;
        for (let t = 0; t < h; t++)
        {
            var c = i[t];
            if (!e.includes(c?.GetUniqueId()) && (!(o ? c.GetCost() !== r : c.GetCost() > r) && !s.includes(c.GetFetterGroupId())))
            {
                var d = c.GetMonsterId();
                m = a.get(d);
                if (0 !== c.GetPhantomLevel() || !m?.has(c.GetFetterGroupId()))
                {
                    if (!n.includes(d))
                    {
                        f = c.GetUniqueId();
                        break
                    }
                    _.push(c.GetUniqueId())
                }
            }
        }
        return f = 0 === f && 0 < _.length ? _[0] : f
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
        this.JPy(t, s), t.sort((t, e) =>
        {
            for (const i of o)
            {
                var r = i(t, e, s, n, h, a);
                if (0 !== r) return r
            }
            return 0
        });
        this.zPy.clear()
    }
    JPy(t, e)
    {
        this.zPy.clear();
        for (const h of t)
        {
            var r = this.GetRoleCostAttrRecommendInfo(e; h.GetCost());
            i = r?.GetMainAttrRecommendInfo() ?? [];
            const f = r?.GetSubAttrRecommendInfo() ?? [];
            var o = [];
            for (const _ of h.GetPhantomSubProp())
            {
                var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(_.Yws);
                o.push(
                {
                    AddType: s.AddType,
                    PropId: s.PropId
                })
            }
            let t = !1;
            for (const c of h.GetPhantomMainProp())
            {
                const d = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(c.Yws);
                if (i.some(t => d.AddType === t.GetAddType() && d.PropId === t.GetAttrId()))
                {
                    t = !0;
                    break
                }
            }
            var r = o.some(e => f.some(t => e.AddType === t.GetAddType() && e.PropId === t.GetAttrId()));
            n = this.Y2p(this.z2p(h), i);
            a = this.Y2p(this.Z2p(h), f);
            this.zPy.set(h.GetUniqueId(),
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
    jty(t, e, r)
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
            f = (this.TLu(a, [this.Xwu;
this.zwu;
this.Ywu;
this.Zwu;
this.K2p;
this.jRt;
this.Q2p], r, i); this.qo_(n, 4, a, !0, []));
            if (0 !== f && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(f).GetCost(), n[0] = f), !(e >= h))
            {
                var _, c;
                i = this.G$p();
                d = this.O$p(r, o, s, a);
                let t = void 0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] 开始枚举套装方案，fetterCostPlanList 长度：" + i.length);
                for ([_, c] of i)
                {
                    var m = this.F$p(_, c, d, f, e, h);
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 方案组处理完成，当前分数：${m.Score}, 历史最高分：${t?.Score}, 选中声骸列表：` + JSON.stringify(m.SelectedList));
                    this.LGy(m, t, r) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] >>> 发现更优方案！更新 bestResult 从 ${t?.Score} 到 ` + m.Score); t = m) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] 当前方案未优于历史最优方案，跳过")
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
        var a, h, f;
        _ = [i];
        let c = o;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 处理新方案组，当前 cost: ${c}, 最大 cost: ` + s);
        for ([a, h, f] of [[t, r.HighGroupA, r.MidGroupA], [e, r.HighGroupB, r.MidGroupB]])
            for (var [d, m] of a)
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 处理 Cost 档位，cost: ${d}, 数量：` + m);
                for (let t = 0; t < m; t++)
                {
                    if (c >= s)
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] 已达到最大 Cost 限制，跳出循环，当前 cost: ${c}, 最大 cost: ` + s);
                        break
                    }
                    var u = this.qo_(_, d, h, !0, []);
                    0 !== u ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] ✓ 从高级池子选中声骸，uniqueId: ${u}, cost: ${d}, 当前分数：` + (n + 1)), n += 1, c += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(u).GetCost(), _.push(u)) : 0 !== (u = this.qo_(_, d, f, !0, [])) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] ✓ 从中级池子选中声骸，uniqueId: ${u}, cost: ${d}, 当前分数：` + n), c += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(u).GetCost(), _.push(u)) : 0 !== (u = this.qo_(_, d, r.GroupC, !0, [])) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, `[VisionRecommendModel] ✓ 从低级池子选中声骸，uniqueId: ${u}, cost: ${d}, 当前分数：` + (n - 10)), n -= 10, c += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(u).GetCost(), _.push(u)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 91, "[VisionRecommendModel] ✗ 所有池子都未找到合适的声骸，cost: " + d)
                }
            }
        return {
            Score: n,
            SelectedList: _
        }
    }
    LGy(t, e, r)
    {
        return void 0 === e || (t.Score !== e.Score ? t.Score > e.Score : (t = this.bGy(t.SelectedList, r); e = this.bGy(e.SelectedList, r), t.FiveStarCount !== e.FiveStarCount ? t.FiveStarCount > e.FiveStarCount : t.TotalLevel !== e.TotalLevel ? t.TotalLevel > e.TotalLevel : t.SubPropHitCount !== e.SubPropHitCount && t.SubPropHitCount > e.SubPropHitCount))
    }
    bGy(t, e)
    {
        let r = 0;
        i = 0;
        o = 0;
        for (const n of t)
        {
            var s;
            n <= 0 || (s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(n)) && (s.GetQuality() === CalabashDefine_1.VISION_GOLD_QUALITY && r++, i += s.GetPhantomLevel(), o += this.PGy(s, e))
        }
        return {
            FiveStarCount: r,
            TotalLevel: i,
            SubPropHitCount: o
        }
    }
    PGy(t, e)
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
    $ty(t, r, i, o, s, n, a)
    {
        if (0 !== i)
        {
            var h = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            let e = o;
            o = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i).GetCost();
            i = this.wGy(o, s);
            if (0 !== i.length)
            {
                var f = i[0];
                _ = (this.TLu(n, [this.Xwu;
this.Ywu;
this.zwu;
this.Zwu;
this.K2p;
this.J2p;
this.Q2p], t, r), a.length);
                for (let t = 1; t < _ && !(e >= h); t++)
                {
                    var c = f[t - 1];
                    if (void 0 === c) break;
                    c = this.qo_(a, c, n, !0, []);
                    0 !== c && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(c).GetCost(), a[t] = c)
                }
            }
        }
        return a
    }
    GetNewRecommendEquipUniqueIdList(e, r, i, o, s, n, a, h)
    {
        if (0 !== o)
        {
            var f = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            let t = !1;
            0 !== o && (_ = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(o).GetFetterGroupId(); _ = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(_); t = 1 === _.FetterType);
            var _ = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(o).GetCost();
            _ = this.DGy(_, t, r, h);
            if (0 !== _.length)
            {
                var c, d;
                m = this.O$p(e, r, i, n);
                let t = void 0;
                for ([c, d] of _)
                {
                    var u = this.F$p(c, d, m, o, s, f);
                    this.LGy(u, t, e) && (t = u)
                }
                t && t.SelectedList.forEach((t, e) =>
                {
                    a[e] = t
                })
            }
        }
        return a
    }
    DGy(t, e, r, i)
    {
        var o = (i.GetFetterCountList().find(t => t.GroupId === r)?.Count ?? 0) - (e ? 1 : 0);
        if (o < 0) return [];
        var e = this.wGy(t, i);
        s = [];
        n = new Set;
        for (const _ of e)
            if (!(o > _.length))
                for (var [a, h] of this.AGy(_, o))
                {
                    var f = a.join(",") + "|" + h.join(",");
                    n.has(f) || (n.add(f), s.push([this.UGy(a);
this.UGy(h)]))
                }
        return s
    }
    AGy(n, a)
    {
        const h = n.length;
        f = [];
        _ = new Set;
        c = (e, r) =>
        {
            if (r.length === a)
            {
                var i = new Set(r);
                o = [];
                s = [];
                for (let t = 0; t < h; t++)(i.has(t) ? o : s).push(n[t]);
                o.sort((t, e) => e - t), s.sort((t, e) => e - t);
                var t = o.join(",") + "|" + s.join(",");
                _.has(t) || (_.add(t), f.push([o, s]))
            }
            else
                for (let t = e; t < h; t++) r.push(t), c(t + 1, r), r.pop()
        };
        return c(0, []), f
    }
    UGy(t)
    {
        var e = new Map;
        for (const r of t) e.set(r, (e.get(r) ?? 0) + 1);
        return e
    }
}
exports.VisionRecommendModel = VisionRecommendModel;
//# sourceMappingURL=VisionRecommendModel.js.map
