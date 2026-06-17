"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.VisionRecommendModel = exports.VisionMainSelectPhantomData = exports.VisionSelectRecommendData = exports
    .MainPhantomRecommendInfo = exports.AttrRecommendInfo = exports.VisionMainPhantomInfo = exports
    .VisionAttrRecommendInfo = exports.VisionFetterRecommendInfo = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    PhantomBattleDefine_1 = require("./PhantomBattleDefine"),
    VisionFetterDescItem_1 = require("./View/VisionFetterDescItem");
class VisionFetterRecommendInfo {
    constructor() {
        this.HHa = 0, this.$wu = 0, this.bo_ = 0, this.Wwu = 0, this.Qwu = []
    }
    GetRecommendFetterGroupId() {
        return this.HHa
    }
    GetSpecialFetterSubGroupId() {
        return this.$wu
    }
    GetUsage() {
        return this.bo_
    }
    GetUsageText() {
        var t = (this.bo_ - this.bo_ % 10) / 100;
        return 0 === this.bo_ ? "" : t.toFixed(1) + "%"
    }
    GetFetterCountList() {
        return this.Qwu
    }
    GetFetterType() {
        return this.Wwu
    }
    Phrase(t) {
        this.Kwu(t), this.bo_ = t.PGs, this.Wwu = ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetFetterGroupById(this.HHa)
            .FetterType
    }
    Kwu(t) {
        this.Qwu = [];
        t = t.Gwu;
        (t.length < 2 || 3 < t.length) && Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 75,
            "推荐的套装羁绊数量异常，请确认配置与统计");
        let e = void 0,
            o = void 0;
        for (const n of t) {
            var r = n.rL_,
                i = n.Fwu,
                s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(r),
                s = (1 === s.FetterType ? e = r : o = r, s.FetterMap.get(i));
            s ? this.Qwu.push({
                GroupId: r,
                Count: i,
                FetterId: s
            }) : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 75, "推荐的套装没有对应的羁绊效果", ["Group", r], [
                "Count", i
            ])
        }
        this.HHa = e ?? t[0]?.rL_ ?? 0, this.$wu = e ? o ?? 0 : 0
    }
}
exports.VisionFetterRecommendInfo = VisionFetterRecommendInfo;
class VisionAttrRecommendInfo {
    constructor() {
        this.Lo_ = new Array, this.Ao_ = new Array
    }
    GetMainAttrRecommendInfo() {
        return this.Lo_
    }
    GetSubAttrRecommendInfo() {
        return this.Ao_
    }
}
exports.VisionAttrRecommendInfo = VisionAttrRecommendInfo;
class VisionMainPhantomInfo {
    constructor() {
        this.Mam = new Array
    }
    GetMainPhantomInfo() {
        return this.Mam
    }
}
exports.VisionMainPhantomInfo = VisionMainPhantomInfo;
class AttrRecommendInfo {
    constructor() {
        this.gXo = 0, this.bo_ = 0, this.xo_ = 0
    }
    GetAttrId() {
        return this.gXo
    }
    GetUsage() {
        return this.bo_
    }
    GetUsageText() {
        var t = (this.bo_ - this.bo_ % 10) / 100;
        return 0 === this.bo_ ? "" : t.toFixed(1) + "%"
    }
    GetAddType() {
        return this.xo_
    }
    Phrase(t) {
        this.gXo = t.oL_, this.bo_ = t.PGs, this.xo_ = t.nL_
    }
}
exports.AttrRecommendInfo = AttrRecommendInfo;
class MainPhantomRecommendInfo {
    constructor() {
        this.bo_ = 0, this.u8i = 0, this.HHa = 0
    }
    GetUsage() {
        return this.bo_
    }
    GetUsageText() {
        var t = (this.bo_ - this.bo_ % 10) / 100;
        return 0 === this.bo_ ? "" : t.toFixed(1) + "%"
    }
    GetMonsterId() {
        return this.u8i
    }
    GetFetterGroupId() {
        return this.HHa
    }
    Phrase(t) {
        this.bo_ = t.PGs, this.u8i = t.TIs, this.HHa = t.Kws
    }
}
exports.MainPhantomRecommendInfo = MainPhantomRecommendInfo;
class VisionSelectRecommendData {
    constructor() {
        this.AttrId = 0, this.AddType = 0
    }
}
exports.VisionSelectRecommendData = VisionSelectRecommendData;
class VisionMainSelectPhantomData {
    constructor() {
        this.MonsterId = 0, this.FetterGroupId = 0
    }
}
exports.VisionMainSelectPhantomData = VisionMainSelectPhantomData;
const costMap3012 = new Map([
        [3, 0],
        [1, 2]
    ]),
    costMap3111 = new Map([
        [3, 1],
        [1, 1]
    ]),
    costMap3210 = new Map([
        [3, 2],
        [1, 0]
    ]);
class VisionRecommendModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.Ro_ = new Map, this.Po_ = new Map, this.Eam = new Map, this
            .CurrentSelectMainAttrArray = new Array, this.CurrentSelectSubAttrArray = new Array, this
            .CurrentMainPhantom = void 0, this.Xwu = (t, e, o, r, i) => {
                t = t.GetFetterGroupId() === r, e = e.GetFetterGroupId() === r;
                return t && !e ? -1 : e && !t ? 1 : 0
            }, this.Ywu = (t, e) => e.GetQuality() - t.GetQuality(), this.zwu = (t, e, o) => {
                t = t.GetIfHaveRecommendMainProp(o), e = e.GetIfHaveRecommendMainProp(o);
                return t && !e ? -1 : e && !t ? 1 : 0
            }, this.Jwu = (t, e, o) => {
                t = t.GetIfHaveRecommendSubProp(o), e = e.GetIfHaveRecommendSubProp(o);
                return t && !e ? -1 : e && !t ? 1 : 0
            }, this.K2p = (t, e, o) => {
                var r = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleCostAttrRecommendInfo(o, t
                        .GetCost())
                    ?.GetSubAttrRecommendInfo();
                if (!r || 0 === r.length) return 0;
                let i = 0;
                for (const h of t.GetPhantomSubProp()) {
                    var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(h.Yws);
                    for (const m of r)
                        if (s.AddType === m.GetAddType() && s.PropId === m.GetAttrId()) {
                            i++;
                            break
                        }
                }
                let n = 0;
                for (const c of e.GetPhantomSubProp()) {
                    var a = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(c.Yws);
                    for (const d of r)
                        if (a.AddType === d.GetAddType() && a.PropId === d.GetAttrId()) {
                            n++;
                            break
                        }
                }
                return n - i
            }, this.Zwu = (t, e) => e.GetPhantomLevel() - t.GetPhantomLevel(), this.jRt = (t, e, o, r, i,
            s) => {
                t = i.includes(t.GetUniqueId()), i = i.includes(e.GetUniqueId());
                return t && !i ? -1 : i && !t ? 1 : 0
            }, this.CLu = (t, e) => e.GetConfigId() - t.GetConfigId(), this.VFu = (t, e, o) => {
                t = t.GetFetterGroupId();
                return t === e ? 2 : t === o ? 1 : 0
            }, this.jFu = (t, e, o, r, i, s) => {
                t = this.VFu(t, r, s);
                return this.VFu(e, r, s) - t
            }, this.UU1 = (t, e) => {
                t = t.GetCost();
                return e.GetCost() - t
            }, this.Q2p = (t, e) => e.GetIncrId() - t.GetIncrId(), this.X2p = (t, e, o) => {
                t = this.Y2p(this.z2p(t), this.GetRoleCostAttrRecommendInfo(o, t.GetCost())
                    ?.GetMainAttrRecommendInfo() ?? []), o = this.Y2p(this.z2p(e), this
                    .GetRoleCostAttrRecommendInfo(o, e.GetCost())
                    ?.GetMainAttrRecommendInfo() ?? []);
                return 0 === t && 0 === o ? 0 : o - t
            }, this.J2p = (t, e, o) => {
                t = this.Y2p(this.Z2p(t), this.GetRoleCostAttrRecommendInfo(o, t.GetCost())
                    ?.GetSubAttrRecommendInfo() ?? []), o = this.Y2p(this.Z2p(e), this
                    .GetRoleCostAttrRecommendInfo(o, e.GetCost())
                    ?.GetSubAttrRecommendInfo() ?? []);
                return 0 === t && 0 === o ? 0 : o - t
            }, this.Y2p = (t, r) => 0 === t.length || 0 === r.length ? 0 : t.reduce((t, e) => {
                var o = r.find(t => t.GetAttrId() === e);
                return t + (o ? o.GetUsage() : 0)
            }, 0), this.vLu = [this.Xwu, this.Ywu, this.zwu, this.Jwu, this.Zwu, this.jRt, this.CLu], this
            .yLu = [this.jFu, this.UU1, this.Ywu, this.zwu, this.Jwu, this.Zwu, this.jRt, this.CLu]
    }
    OnRoleRecommendData(t, e) {
        if (e && e.hL_) {
            var o = new Array;
            for (const i of e.hL_) {
                var r = new VisionFetterRecommendInfo;
                r.Phrase(i), o.push(r)
            }
            this.Ro_.set(t, o)
        }
    }
    OnRoleRecommendAttrData(t, e) {
        if (e && e.lL_) {
            if (!this.Po_.get(t)) {
                const s = new Map;
                this.Po_.set(t, s)
            }
            const s = this.Po_.get(t);
            if (s)
                for (const n of e.lL_) {
                    var o = new VisionAttrRecommendInfo;
                    for (const a of n.sL_) {
                        var r = new AttrRecommendInfo;
                        r.Phrase(a), o.GetMainAttrRecommendInfo()
                            .push(r)
                    }
                    for (const h of n.aL_) {
                        var i = new AttrRecommendInfo;
                        i.Phrase(h), o.GetSubAttrRecommendInfo()
                            .push(i)
                    }
                    s.set(n.N2s, o)
                }
        }
    }
    OnRoleMainPhantomRecommendData(t, e) {
        if (e && e.fam) {
            var o = new VisionMainPhantomInfo;
            for (const i of e.fam) {
                var r = new MainPhantomRecommendInfo;
                r.Phrase(i), o.GetMainPhantomInfo()
                    .push(r)
            }
            this.Eam.set(t, o), this.SortRoleMainPhantomRecommendByUsage(t)
        }
    }
    SortRoleMainPhantomRecommendByUsage(t) {
        t = this.Eam.get(t);
        t && t.GetMainPhantomInfo()
            .sort((t, e) => e.GetUsage() - t.GetUsage())
    }
    GetRoleFetterRecommendInfo(t) {
        return this.Ro_.get(t)
    }
    GetRoleCostAttrRecommendInfo(t, e) {
        t = this.Po_.get(t);
        if (t) return t.get(e)
    }
    GetRoleMainPhantomRecommendInfo(t) {
        return this.Eam.get(t)
    }
    CheckVisionOneKeyEquipRedDot(o) {
        var r, i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o);
        if (i && !i.IsTrialRole()) {
            let t = !1,
                e = 0;
            for (const n of ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(o)
                    .GetIncrIdList()) 0 === n ? t = !0 : (r = ModelManager_1.ModelManager.PhantomBattleModel
                .GetPhantomBattleData(n)) && (e += r.GetCost());
            if (t) {
                var s = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost() - e,
                    i = this.Bo_(o);
                if (i)
                    for (const a of i)
                        if (a.GetEquipRoleId() !== o && a.GetCost() <= s) return !0
            }
        }
        return !1
    }
    GetRecommendEquipUniqueIdList(r, i) {
        var t = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel(),
            e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetVisionRecommendRuleLevel();
        let o = PhantomBattleDefine_1.costListRecommendLowLevel;
        e <= t && (o = PhantomBattleDefine_1.costListRecommendHighLevel);
        var e = i.GetRecommendFetterGroupId(),
            t = i.GetSpecialFetterSubGroupId(),
            s = i.GetFetterType(),
            n = [0, 0, 0, 0, 0],
            i = i.GetFetterCountList();
        if (3 === i.length) {
            let t = 0,
                e = 0,
                o = 0;
            for (const a of i) 1 === a.Count ? t = a.GroupId : 0 === e ? e = a.GroupId : 0 === o && (o = a
                .GroupId);
            this.eqp(r, t, e, o, n)
        } else 1 === s ? this.MLu(r, e, t, o, n) : this.ELu(r, e, o, n);
        return n
    }
    MLu(t, o, r, i, s) {
        var n = this.Bo_(t);
        if (n) {
            this.TLu(n, this.yLu, t, o, r);
            let e = 0;
            var a = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost(),
                h = s.length;
            for (let t = 0; t < h && !(e >= a); t++) {
                var m = i[t],
                    c = this.bLu(s) ? [o] : [];
                0 !== (m = this.qo_(s, m, n, !1, c)) && (e += ModelManager_1.ModelManager.PhantomBattleModel
                    .GetPhantomBattleData(m)
                    .GetCost(), s[t] = m)
            }
        }
        return s
    }
    bLu(t) {
        var e, o, r, i = new Map;
        for (const n of t) n <= 0 || (e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(n)
            .GetFetterGroupId(), i.set(e, (i.get(e) ?? 0) + 1));
        for ([o, r] of i)
            if (1 === ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(o)
                .FetterType) {
                var s = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupMaxCountById(o);
                if (r >= s) return !0
            } return !1
    }
    ELu(t, o, r, i) {
        var s = this.Bo_(t);
        if (s) {
            this.TLu(s, this.vLu, t, o);
            var n = i.length;
            let e = 0;
            var a = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
            for (let t = 0; t < n && !(e >= a); t++) {
                var h = r[t],
                    h = this.qo_(i, h, s, !0, []);
                0 !== h && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(h)
                    .GetCost(), i[t] = h)
            }
        }
        return i
    }
    qo_(e, o, r, i, s) {
        const n = new Array;
        e.forEach(t => {
            t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t);
            t && n.push(t.GetMonsterId())
        });
        var a = r.length;
        let h = 0;
        var m = new Array;
        for (let t = 0; t < a; t++) {
            var c = r[t];
            if (!e.includes(c?.GetUniqueId()) && (!(i ? c.GetCost() !== o : c.GetCost() > o) && !s.includes(c
                    .GetFetterGroupId()))) {
                var d = c.GetMonsterId();
                if (!n.includes(d)) {
                    h = c.GetUniqueId();
                    break
                }
                m.push(c.GetUniqueId())
            }
        }
        return h = 0 === h && 0 < m.length ? m[0] : h
    }
    Bo_(t) {
        var e, o = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList();
        if (0 !== o.length) {
            const r = new Array;
            for (const i of o) ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsEquip(i
            .GetUniqueId()) || (e = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(i
                .GetUniqueId()), r.push(e));
            return ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(t)
                .GetIncrIdList()
                .forEach(t => {
                    t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t);
                    t && r.push(t)
                }), r
        }
    }
    z2p(t) {
        t = t.GetPhantomMainProp();
        if (0 === t.length) return [];
        var e = [];
        for (const i of t) {
            var o, r = i.Yws;
            r && ((o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(r)) ? e
                .push(o.PropId) : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 90,
                    "获取幻象主属性配置失败，请检查配置表", ["mainPropId", r]))
        }
        return e
    }
    Z2p(t) {
        var e = [];
        for (const r of t.GetPhantomSubProp()) {
            var o = r.Yws;
            o && (o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(o)) && e.push(
                o.PropId)
        }
        return e
    }
    TLu(t, i, s, n, a) {
        const h = ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(s)
            .GetIncrIdList();
        t.sort((t, e) => {
            for (const r of i) {
                var o = r(t, e, s, n, h, a);
                if (0 !== o) return o
            }
            return 0
        })
    }
    GetFetterDescByRecommendInfo(t) {
        var e = new Array;
        for (const r of t.GetFetterCountList()) {
            var o = new VisionFetterDescItem_1.VisionFetterDescData;
            o.Key = r.Count, o.Value = r.FetterId, e.push(o)
        }
        return e
    }
    eqp(o, r, i, s, n) {
        var a = this.Bo_(o);
        if (a) {
            let e = 0;
            var h = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost(),
                m = (this.TLu(a, [this.Xwu, this.zwu, this.Ywu, this.Zwu, this.K2p, this.jRt, this.Q2p], o, r),
                    this.qo_(n, 4, a, !0, []));
            if (0 !== m && (e += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(m)
                    .GetCost(), n[0] = m), !(e >= h)) {
                var c = this.D$p(i, s),
                    d = this.x$p(o, r, i, s, a);
                let t = void 0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                    "[VisionRecommendModel] 开始枚举套装方案，fetterCostPlanList 长度：" + c.length);
                for (const u of c) {
                    var M = this.B$p(u, o, r, i, s, d, m, e, h);
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                            `[VisionRecommendModel] 方案组处理完成，当前分数：${M.Score}, 历史最高分：${t}, 选中声骸列表：` + JSON
                            .stringify(M.SelectedList)), void 0 === t || M.Score > t) {
                        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                                `[VisionRecommendModel] >>> 发现更优方案！更新 maxScore 从 ${t} 到 ` + M.Score), M
                            .SelectedList.forEach((t, e) => {
                                n[e] = t
                            }), 4 <= M.Score) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                            "[VisionRecommendModel] >>> 分数达到阈值 (>=4)，提前返回，最终分数：" + M.Score), n;
                        t = M.Score
                    } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                        "[VisionRecommendModel] 当前方案分数未超过历史最高分，跳过")
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                    `[VisionRecommendModel] 所有方案枚举完成，返回最终结果，maxScore: ${t}, uniqueIdList: ` + JSON
                    .stringify(n))
            }
        }
        return n
    }
    D$p(t, e) {
        var o = [],
            r = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
        return r < 2 ? o.push([{
            FetterGroupId: t,
            CostMap: costMap3012
        }, {
            FetterGroupId: e,
            CostMap: costMap3012
        }]) : r < 9 ? (o.push([{
            FetterGroupId: t,
            CostMap: costMap3111
        }, {
            FetterGroupId: e,
            CostMap: costMap3012
        }]), o.push([{
            FetterGroupId: t,
            CostMap: costMap3012
        }, {
            FetterGroupId: e,
            CostMap: costMap3111
        }])) : (o.push([{
            FetterGroupId: t,
            CostMap: costMap3111
        }, {
            FetterGroupId: e,
            CostMap: costMap3111
        }]), o.push([{
            FetterGroupId: t,
            CostMap: costMap3210
        }, {
            FetterGroupId: e,
            CostMap: costMap3012
        }]), o.push([{
            FetterGroupId: t,
            CostMap: costMap3012
        }, {
            FetterGroupId: e,
            CostMap: costMap3210
        }])), o
    }
    x$p(e, t, o, r, i) {
        var s = i.filter(t => t.GetFetterGroupId() === o),
            n = s.filter(t => t.GetIfHaveRecommendMainProp(e)),
            s = s.filter(t => !t.GetIfHaveRecommendMainProp(e)),
            a = i.filter(t => t.GetFetterGroupId() === r),
            h = a.filter(t => t.GetIfHaveRecommendMainProp(e)),
            a = a.filter(t => !t.GetIfHaveRecommendMainProp(e)),
            i = i.filter(t => t.GetFetterGroupId() !== o && t.GetFetterGroupId() !== r);
        return this.TLu(n, [this.Ywu, this.X2p, this.Zwu, this.K2p, this.J2p, this.jRt, this.Q2p], e, t), this
            .TLu(h, [this.Ywu, this.X2p, this.Zwu, this.K2p, this.J2p, this.jRt, this.Q2p], e, t), this.TLu(s, [
                this.Ywu, this.Zwu, this.K2p, this.J2p, this.jRt, this.Q2p
            ], e, t), this.TLu(a, [this.Ywu, this.Zwu, this.K2p, this.jRt, this.Q2p], e, t), this.TLu(i, [this
                .Ywu, this.Zwu, this.Q2p
            ], e, t), {
                HighGroupA: n,
                MidGroupA: s,
                HighGroupB: h,
                MidGroupB: a,
                GroupC: i
            }
    }
    B$p(t, e, o, r, i, s, n, a, h) {
        let m = 0;
        var c = [n];
        let d = a;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
            `[VisionRecommendModel] 处理新方案组，当前 cost: ${d}, 最大 cost: ` + h);
        for (const p of t) {
            var M, u, f = p.FetterGroupId === r ? s.HighGroupA : s.HighGroupB,
                _ = p.FetterGroupId === r ? s.MidGroupA : s.MidGroupB;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                `[VisionRecommendModel] 处理羁绊方案，FetterGroupId: ${p.FetterGroupId}, 是否使用高优先级池子 A: ` + (p
                    .FetterGroupId === r));
            for ([M, u] of p.CostMap) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                    `[VisionRecommendModel] 处理 Cost 档位，cost: ${M}, 数量：` + u);
                for (let t = 0; t < u; t++) {
                    if (d >= h) {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                            `[VisionRecommendModel] 已达到最大 Cost 限制，跳出循环，当前 cost: ${d}, 最大 cost: ` + h);
                        break
                    }
                    var l = this.qo_(c, M, f, !0, []);
                    0 !== l ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                            `[VisionRecommendModel] ✓ 从高级池子选中声骸，uniqueId: ${l}, cost: ${M}, 当前分数：` + (m + 1)
                            ), m += 1, d += ModelManager_1.ModelManager.PhantomBattleModel
                        .GetPhantomBattleData(l)
                        .GetCost(), c.push(l)) : 0 !== (l = this.qo_(c, M, _, !0, [])) ? (Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                            `[VisionRecommendModel] ✓ 从中级池子选中声骸，uniqueId: ${l}, cost: ${M}, 当前分数：` + m),
                        d += ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(l)
                        .GetCost(), c.push(l)) : 0 !== (l = this.qo_(c, M, s.GroupC, !0, [])) ? (Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                            `[VisionRecommendModel] ✓ 从低级池子选中声骸，uniqueId: ${l}, cost: ${M}, 当前分数：` + (m -
                                10)), m -= 10, d += ModelManager_1.ModelManager.PhantomBattleModel
                        .GetPhantomBattleData(l)
                        .GetCost(), c.push(l)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 90,
                        "[VisionRecommendModel] ✗ 所有池子都未找到合适的声骸，cost: " + M)
                }
            }
        }
        return {
            Score: m,
            SelectedList: c
        }
    }
}
exports.VisionRecommendModel = VisionRecommendModel;
//# sourceMappingURL=VisionRecommendModel.js.map
