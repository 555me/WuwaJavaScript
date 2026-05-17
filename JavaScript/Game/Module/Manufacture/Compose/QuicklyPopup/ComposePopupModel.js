"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComposePopupModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Queue_1 = require("../../../../../Core/Container/Queue"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ItemDefines_1 = require("../../../Item/Data/ItemDefines"),
    ComposeDefine_1 = require("../ComposeDefine");
class ComposePopupModel extends ModelBase_1.ModelBase {
    GetComposeMaterialList(e) {
        e = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        if (e) {
            var t = new Array;
            for (const r of e.ConsumeItems) t.push({
                ItemId: r.ItemId,
                RequiredNum: r.Count
            });
            return t
        }
    }
    GetMaxCreateCountNormal(e, t, r) {
        var a = this.GetComposeMaterialList(e),
            e = t ? this.GetMaxGiftExchangeCount(e) : 0;
        if (!a) return e;
        let o = Number.MAX_VALUE;
        for (const n of a) {
            let e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(n.ItemId) - (r?.get(n.ItemId) ?? 0);
            t && (e += this.GetMaxGiftExchangeCount(n.ItemId));
            var i = Math.floor(e / n.RequiredNum);
            o = Math.min(o, i)
        }
        return o === Number.MAX_VALUE ? e : o + e
    }
    CalcMaterialListNormal(e, t, r, a) {
        var o = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        if (o) {
            if (t <= 0) return [];
            var i = [],
                n = this.GetMaxCreateCountNormal(e, !1, a),
                [s, f] = this.qTf(e, r = t <= n ? !1 : r, t, n);
            if (s <= 0) return this.ugm(f);
            for (const M of o.ConsumeItems) {
                let e = M.Count * s;
                var u = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(M.ItemId) - (a?.get(M.ItemId) ?? 0);
                if (0 < u && (u = Math.min(u, e), i.push({
                        ItemId: M.ItemId,
                        RequiredNum: u
                    }), e -= u), r && 0 < e && (u = this.CalcGiftExchangeList(M.ItemId, e)) && (f.push(...u), e = 0), 0 < e) return
            }
            return this.ugm([...i, ...f])
        }
    }
    GetComposeMaterialListPurification(e) {
        e = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        if (e) {
            var t = new Array;
            const o = new Queue_1.Queue,
                i = new Set;
            for (e?.ConsumeItems.forEach(e => {
                    o.Push({
                        ItemId: e.ItemId,
                        RequiredNum: e.Count
                    }), i.add(e.ItemId)
                }); 0 < o.Size;) {
                var r = o.Pop(),
                    a = (t.push(r), ConfigManager_1.ConfigManager.ComposeConfig?.GetSynthesisFormulaByItemId(r.ItemId));
                if (a)
                    for (const n of a.ConsumeItems) {
                        const e = n.ItemId;
                        if (i.has(e)) {
                            Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 90, "[ComposePopupModel] 检测到配方合成链条上存在重复的itemId: " + e);
                            break
                        }
                        i.add(e), o.Push({
                            ItemId: e,
                            RequiredNum: n.Count * r.RequiredNum
                        })
                    }
            }
            return t
        }
    }
    GetLowestLevelExchangeMap(t) {
        var r = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(t);
        if (r) {
            var a = new Map;
            let e = void 0;
            var o = new Queue_1.Queue;
            const u = r.ConsumeItems[0];
            if (u) {
                for (o.Push(u.ItemId), a.set(u.ItemId, [t, u.Count]), e = u.ItemId; 0 < o.Size;) {
                    var i = o.Pop(),
                        n = ConfigManager_1.ConfigManager.ComposeConfig?.GetSynthesisFormulaByItemId(i);
                    if (n) {
                        const u = n.ConsumeItems[0];
                        u && (a.has(u.ItemId) ? Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 90, "[ComposePopupModel] 检测到配方合成链条上存在重复的itemId: " + u.ItemId) : (o.Push(u.ItemId), a.set(u.ItemId, [i, u.Count]), e = u.ItemId))
                    }
                }
                var s = new Map;
                for (s.set(e, 1); a.has(e);) {
                    var f = a.get(e);
                    s.set(f[0], s.get(e) * f[1]), e = f[0]
                }
                return s
            }
        }
    }
    GetMaxCreateCountPurification(e, t, r) {
        var a = this.GetComposeMaterialListPurification(e),
            o = t ? this.GetMaxGiftExchangeCount(e) : 0;
        if (!a) return o;
        var i = this.GetLowestLevelExchangeMap(e);
        let n = 0;
        for (const f of this.GetComposeMaterialListPurification(e)) {
            const e = f.ItemId;
            var s = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) - (r?.get(e) ?? 0);
            n += s * i.get(e), t && (s = this.GetMaxGiftExchangeCount(e), n += s * i.get(e))
        }
        return MathUtils_1.MathUtils.GetFloatPointFloor(n / i.get(e)) + o
    }
    CalcMaterialListPurification(e, t, r, a) {
        if (!ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e)) return r ? this.CalcGiftExchangeList(e, t) : void 0;
        var o = [],
            i = this.GetMaxCreateCountPurification(e, !1, a),
            [t, n] = this.qTf(e, r = t <= i ? !1 : r, t, i);
        if (t <= 0) return this.ugm(n);
        var s = this.GetLowestLevelExchangeMap(e);
        let f = s.get(e) * t;
        for (const l of this.GetComposeMaterialListPurification(e)) {
            const e = l.ItemId;
            var u, M = s.get(e),
                h = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) - (a?.get(e) ?? 0);
            if (0 < h && (h = Math.min(h, MathUtils_1.MathUtils.GetFloatPointFloor(f / M)), o.push({
                    ItemId: e,
                    RequiredNum: h
                }), f -= h * M), r && 0 < f && 0 < (h = this.GetMaxGiftExchangeCount(e)) && (h = Math.min(h, MathUtils_1.MathUtils.GetFloatPointFloor(f / M)), u = this.CalcGiftExchangeList(e, h), n.push(...u), f -= h * M), f <= 0) break
        }
        return 0 < f ? void 0 : this.ugm([...o, ...n])
    }
    qTf(e, t, r, a) {
        if (t && a < r) {
            t = this.GetMaxGiftExchangeCount(e), a = Math.min(t, r), t = this.CalcGiftExchangeList(e, a);
            if (0 < a && void 0 !== t) return [r - a, t]
        }
        return [r, []]
    }
    GetExchangeItemDataList(t, r) {
        var a = ConfigManager_1.ConfigManager.ComposeConfig.GetExchangeList();
        if (a) {
            let e = void 0;
            for (const s of a)
                if (s.ItemId === t) {
                    e = s;
                    break
                } if (e) {
                a = ModelManager_1.ModelManager.ComposeModel.GetExchangeMaterialListByGroupId(e.GroupId).filter(e => e.L8n !== t);
                if (a && 0 !== a.length) {
                    a.sort((e, t) => e.UVn !== t.UVn ? t.UVn - e.UVn : e.L8n - t.L8n);
                    var o = a.reduce((e, t) => e + Math.floor(t.UVn / ComposeDefine_1.EXCHANGE_COUNT), 0);
                    if (!(o < r)) {
                        var i = [];
                        let e = r;
                        for (const f of a) {
                            if (e <= 0) break;
                            var n = Math.floor(f.UVn / ComposeDefine_1.EXCHANGE_COUNT);
                            n <= 0 || (n = Math.min(n, e), i.push({
                                ItemId: f.L8n,
                                IncId: 0,
                                Count: n * ComposeDefine_1.EXCHANGE_COUNT,
                                SelectedCount: f.UVn
                            }), e -= n)
                        }
                        return i
                    }
                }
            }
        }
    }
    GetMaxGiftExchangeCount(e) {
        let t = 0;
        for (const o of ConfigManager_1.ConfigManager.ItemAccessedFromGiftPathConfig.GetGiftItemGroupById(e, !0)) {
            var r, a = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o);
            a <= 0 || (r = this.GetGiftInnerCount(o, e), t += r * a)
        }
        return t
    }
    CalcGiftExchangeList(e, t, r) {
        var a = this.GetMaxGiftExchangeCount(e);
        if (!(a < t)) {
            var o = [],
                a = ConfigManager_1.ConfigManager.ItemAccessedFromGiftPathConfig.GetGiftItemGroupById(e, !0);
            void 0 !== r && a.sort((e, t) => {
                e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e), t = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(t);
                return r ? e.QualityId - t.QualityId : t.QualityId - e.QualityId
            });
            for (const f of a) {
                var i = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(f);
                if (!(i <= 0)) {
                    var n = this.GetGiftInnerCount(f, e),
                        s = Math.ceil(t / n),
                        s = Math.min(s, i);
                    if (o.push({
                            ItemId: f,
                            RequiredNum: s
                        }), (t -= s * n) <= 0) return o
                }
            }
            return o
        }
    }
    GetGiftInnerCount(e, t) {
        e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e).Parameters;
        return ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(e.values().next().value)?.Content.get(t) ?? 0
    }
    GetMaxCreateCount(e, t) {
        var r = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        return r ? 3 === r.FormulaType ? this.GetMaxCreateCountPurification(e, t) : this.GetMaxCreateCountNormal(e, t) : t ? this.GetMaxGiftExchangeCount(e) : 0
    }
    CalcComposeList(e, t, r, a) {
        var o = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        return o ? 3 === o.FormulaType ? this.CalcMaterialListPurification(e, t, r, a) : this.CalcMaterialListNormal(e, t, r, a) : r ? this.CalcGiftExchangeList(e, t) : void 0
    }
    CalcComposeListAll(e, t) {
        var r = [];
        const a = new Map;
        for (const n of e) {
            var o = a.get(n.ItemId) ?? 0;
            if (n.Count - n.SelectedCount + o <= 0) {
                r.push({
                    Item: n,
                    State: 2,
                    UsedCount: o
                });
                var i = a.get(n.ItemId) ?? 0;
                a.set(n.ItemId, i + n.Count)
            } else {
                i = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(n.ItemId);
                let e = void 0;
                (e = i ? this.dgm(n, t, a) : this.mgm(n, t, a)).UsedCount = o, r.push(e), e.ComposeList?.forEach(e => {
                    var t = a.get(e.ItemId) ?? 0;
                    a.set(e.ItemId, t + e.Count)
                })
            }
        }
        return r
    }
    dgm(e, t, r) {
        var a = r?.get(e.ItemId) ?? 0,
            o = e.Count - e.SelectedCount + a;
        if (o <= 0) return {
            Item: e,
            State: 2,
            UsedCount: a
        };
        if (t) {
            const i = this.CalcComposeList(e.ItemId, o, !0, r);
            if (i && 0 < i.length) return {
                Item: e,
                State: 0,
                ComposeList: this.ConvertToSelectedData(i)
            }
        }
        const i = this.CalcComposeList(e.ItemId, o, !1, r);
        return i && 0 < i.length ? {
            Item: e,
            State: 0,
            ComposeList: this.ConvertToSelectedData(i)
        } : (a = this.GetExchangeItemDataList(e.ItemId, o)) ? {
            Item: e,
            State: 1,
            ComposeList: a
        } : {
            Item: e,
            State: 3
        }
    }
    mgm(t, r, a) {
        var o = a?.get(t.ItemId) ?? 0,
            o = t.Count - t.SelectedCount + o;
        if (r) {
            r = this.GetMaxGiftExchangeCount(t.ItemId), a = a?.get(t.ItemId) ?? 0, r = Math.max(0, r - a);
            let e = void 0;
            if ((e = t.ItemId === ItemDefines_1.EItemId.Gold ? this.CalcGiftExchangeList(t.ItemId, o, !0) : this.CalcGiftExchangeList(t.ItemId, o)) && 0 < e.length && o <= r) return {
                Item: t,
                State: 0,
                ComposeList: this.ConvertToSelectedData(e)
            }
        }
        a = this.GetExchangeItemDataList(t.ItemId, o);
        return a ? {
            Item: t,
            State: 1,
            ComposeList: a
        } : {
            Item: t,
            State: 3
        }
    }
    CheckComposeResult(e, t, r = !1) {
        e = this.CalcComposeListAll(e, t);
        let a = !0,
            o = !1;
        const i = new Map;
        for (const u of e) {
            switch (u.State) {
                case 0:
                    o = !0;
                    break;
                case 1:
                    o = !0, a = !1;
                    break;
                case 3:
                    a = !1;
                    break;
                case 2:
                    r || (o = !0)
            }
            u.ComposeList?.forEach(e => {
                var t = i.get(e.ItemId) ?? 0;
                i.set(e.ItemId, t + e.Count)
            })
        }
        let n = void 0;
        if (o) {
            let e = !0;
            for (var [s, f] of i)
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(s) < f) {
                    e = !1;
                    break
                } n = e && a ? 0 : 1
        } else n = 2;
        return {
            Result: n,
            GridDataList: e
        }
    }
    CheckOpenResult(e) {
        return 2 !== this.CheckComposeResult(e, !0, !0).Result
    }
    IsComposeGiftShouldShow(e) {
        for (const a of e) {
            var t = a.Count - a.SelectedCount;
            if (!(t <= 0)) {
                var r = this.GetMaxCreateCount(a.ItemId, !1) >= t,
                    t = this.GetMaxCreateCount(a.ItemId, !0) >= t;
                if (!r && t) return !0
            }
        }
        return !1
    }
    ugm(e) {
        var t = new Map,
            r = [];
        for (const o of e) {
            var a = t.get(o.ItemId);
            a ? a.RequiredNum += o.RequiredNum : (t.set(o.ItemId, o), r.push(o))
        }
        return r
    }
    MergeDuplicateSelectedData(e) {
        var t = new Map,
            r = [];
        for (const o of e) {
            var a = t.get(o.ItemId);
            a ? a.Count += o.Count : (t.set(o.ItemId, o), r.push(o))
        }
        return r
    }
    ConvertToSelectedData(e) {
        return e.map(e => ({
            ItemId: e.ItemId,
            IncId: 0,
            Count: e.RequiredNum,
            SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e.ItemId)
        }))
    }
}
exports.ComposePopupModel = ComposePopupModel;
//# sourceMappingURL=ComposePopupModel.js.map