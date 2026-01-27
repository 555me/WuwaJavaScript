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
    GetMaxCreateCountNormal(e, t) {
        var r = this.GetComposeMaterialList(e),
            e = t ? this.GetMaxGiftExchangeCount(e) : 0;
        if (!r) return e;
        let a = Number.MAX_VALUE;
        for (const i of r) {
            let e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i.ItemId);
            t && (e += this.GetMaxGiftExchangeCount(i.ItemId));
            var o = Math.floor(e / i.RequiredNum);
            a = Math.min(a, o)
        }
        return a === Number.MAX_VALUE ? e : a + e
    }
    CalcMaterialListNormal(e, t, r) {
        var a = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        if (a) {
            if (t <= 0) return [];
            var o = [],
                i = this.GetMaxCreateCountNormal(e, !1),
                [n, s] = this.mMf(e, r = t <= i ? !1 : r, t, i);
            if (n <= 0) return this.ugm(s);
            for (const u of a.ConsumeItems) {
                let e = u.Count * n;
                var f = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(u.ItemId),
                    f = Math.min(f, e);
                if (o.push({
                        ItemId: u.ItemId,
                        RequiredNum: f
                    }), e -= f, r && 0 < e && (f = this.CalcGiftExchangeList(u.ItemId, e)) && (s.push(...f), e = 0), 0 < e) return
            }
            return this.ugm([...o, ...s])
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
    GetMaxCreateCountPurification(e, t) {
        var r = this.GetComposeMaterialListPurification(e),
            a = t ? this.GetMaxGiftExchangeCount(e) : 0;
        if (!r) return a;
        var o = this.GetLowestLevelExchangeMap(e);
        let i = 0;
        for (const s of this.GetComposeMaterialListPurification(e)) {
            const e = s.ItemId;
            var n = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
            i += n * o.get(e), t && (n = this.GetMaxGiftExchangeCount(e), i += n * o.get(e))
        }
        return MathUtils_1.MathUtils.GetFloatPointFloor(i / o.get(e)) + a
    }
    CalcMaterialListPurification(e, t, r) {
        if (!ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e)) return r ? this.CalcGiftExchangeList(e, t) : void 0;
        var a = [],
            o = this.GetMaxCreateCountPurification(e, !1),
            [t, i] = this.mMf(e, r = t <= o ? !1 : r, t, o);
        if (t <= 0) return this.ugm(i);
        var n = this.GetLowestLevelExchangeMap(e);
        let s = n.get(e) * t;
        for (const l of this.GetComposeMaterialListPurification(e)) {
            const e = l.ItemId;
            var f, u = n.get(e),
                M = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e);
            if (0 < M && (M = Math.min(M, MathUtils_1.MathUtils.GetFloatPointFloor(s / u)), a.push({
                    ItemId: e,
                    RequiredNum: M
                }), s -= M * u), r && 0 < s && 0 < (M = this.GetMaxGiftExchangeCount(e)) && (M = Math.min(M, MathUtils_1.MathUtils.GetFloatPointFloor(s / u)), f = this.CalcGiftExchangeList(e, M), i.push(...f), s -= M * u), s <= 0) break
        }
        return 0 < s ? void 0 : this.ugm([...a, ...i])
    }
    mMf(e, t, r, a) {
        if (t && a < r) {
            t = this.GetMaxGiftExchangeCount(e), a = Math.min(t, r), t = this.CalcGiftExchangeList(e, a);
            if (0 < a && void 0 !== t) return [r - a, t]
        }
        return [r, []]
    }
    GetExchangeItemData(t, r) {
        var a = ConfigManager_1.ConfigManager.ComposeConfig.GetExchangeList();
        if (a) {
            let e = void 0;
            for (const o of a)
                if (o.ItemId === t) {
                    e = o;
                    break
                } if (e) {
                a = ModelManager_1.ModelManager.ComposeModel.GetExchangeMaterialListByGroupId(e.GroupId).filter(e => e.L8n !== t);
                if (a && 0 !== a.length) {
                    a.sort((e, t) => e.UVn !== t.UVn ? t.UVn - e.UVn : e.L8n - t.L8n);
                    a = a[0];
                    if (!(a.UVn < r * ComposeDefine_1.EXCHANGE_COUNT)) return {
                        ItemId: a.L8n,
                        IncId: 0,
                        Count: r * ComposeDefine_1.EXCHANGE_COUNT,
                        SelectedCount: a.UVn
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
    CalcComposeList(e, t, r) {
        var a = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        return a ? 3 === a.FormulaType ? this.CalcMaterialListPurification(e, t, r) : this.CalcMaterialListNormal(e, t, r) : r ? this.CalcGiftExchangeList(e, t) : void 0
    }
    CalcComposeListAll(e, t) {
        var r = [];
        for (const o of e)
            if (o.Count - o.SelectedCount <= 0) r.push({
                Item: o,
                State: 2
            });
            else {
                var a = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(o.ItemId);
                let e = void 0;
                e = a ? this.dgm(o, t) : this.mgm(o, t), r.push(e)
            } return r
    }
    dgm(e, t) {
        var r = e.Count - e.SelectedCount;
        if (t) {
            const a = this.CalcComposeList(e.ItemId, r, !0);
            if (a && 0 < a.length) return {
                Item: e,
                State: 0,
                ComposeList: this.ConvertToSelectedData(a)
            }
        }
        const a = this.CalcComposeList(e.ItemId, r, !1);
        return a && 0 < a.length ? {
            Item: e,
            State: 0,
            ComposeList: this.ConvertToSelectedData(a)
        } : (t = this.GetExchangeItemData(e.ItemId, r)) ? {
            Item: e,
            State: 1,
            ComposeList: [t]
        } : {
            Item: e,
            State: 3
        }
    }
    mgm(t, e) {
        var r = t.Count - t.SelectedCount;
        if (e) {
            let e = void 0;
            if ((e = t.ItemId === ItemDefines_1.EItemId.Gold ? this.CalcGiftExchangeList(t.ItemId, r, !0) : this.CalcGiftExchangeList(t.ItemId, r)) && 0 < e.length) return {
                Item: t,
                State: 0,
                ComposeList: this.ConvertToSelectedData(e)
            }
        }
        e = this.GetExchangeItemData(t.ItemId, r);
        return e ? {
            Item: t,
            State: 1,
            ComposeList: [e]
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