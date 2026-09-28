"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComposePopupModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Queue_1 = require("../../../../../Core/Container/Queue");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ItemDefines_1 = require("../../../Item/Data/ItemDefines");
class ComposePopupModel extends ModelBase_1.ModelBase
{
    GetComposeMaterialList(e)
    {
        e = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        if (e)
        {
            var t = new Array;
            for (const r of e.ConsumeItems) t.push(
            {
                ItemId: r.ItemId,
                RequiredNum: r.Count
            });
            return t
        }
    }
    GetMaxCreateCountNormal(e, t, r)
    {
        var a = this.GetComposeMaterialList(e);
        e = t ? this.GetMaxGiftExchangeCount(e, r) : 0;
        if (!a) return e;
        let o = Number.MAX_VALUE;
        for (const n of a)
        {
            let e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(n.ItemId) - (r?.get(n.ItemId) ?? 0);
            t && (e += this.GetMaxGiftExchangeCount(n.ItemId, r));
            var i = Math.floor(e / n.RequiredNum);
            o = Math.min(o, i)
        }
        return o === Number.MAX_VALUE ? e : o + e
    }
    CalcMaterialListNormal(e, t, r, a)
    {
        var o = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        if (o)
        {
            if (t <= 0) return [];
            var i = new Map(a ?? []);
            n = [];
            a = this.GetMaxCreateCountNormal(e, !1, i), [s, f] = this.qTf(e; r = t <= a ? !1 : r, t, a, i);
            if (this.UX0(i, f), s <= 0) return this.ugm(f);
            for (const u of o.ConsumeItems)
            {
                let e = u.Count * s;
                var M = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(u.ItemId) - (i.get(u.ItemId) ?? 0);
                if (0 < M && (M = Math.min(M, e), n.push(
                    {
                        ItemId: u.ItemId,
                        RequiredNum: M
                    }), i.set(u.ItemId, (i.get(u.ItemId) ?? 0) + M), e -= M), r && 0 < e && (M = this.CalcGiftExchangeList(u.ItemId, e, void 0, i)) && (f.push(...M); this.UX0(i, M); e = 0), 0 < e) return
            }
            return this.ugm([...n, ...f])
        }
    }
    GetComposeMaterialListPurification(e)
    {
        e = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        if (e)
        {
            var t = new Array;
            const o = new Queue_1.Queue;
            i = new Set;
            for (e?.ConsumeItems.forEach(e =>
                {
                    o.Push(
                    {
                        ItemId: e.ItemId,
                        RequiredNum: e.Count
                    }), i.add(e.ItemId)
                }); 0 < o.Size;)
            {
                var r = o.Pop();
                a = (t.push(r), ConfigManager_1.ConfigManager.ComposeConfig?.GetSynthesisFormulaByItemId(r.ItemId));
                if (a)
                    for (const n of a.ConsumeItems)
                    {
                        const e = n.ItemId;
                        if (i.has(e))
                        {
                            Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 91, "[ComposePopupModel] 检测到配方合成链条上存在重复的itemId: " + e);
                            break
                        }
                        i.add(e), o.Push(
                        {
                            ItemId: e,
                            RequiredNum: n.Count * r.RequiredNum
                        })
                    }
            }
            return t
        }
    }
    GetLowestLevelExchangeMap(t)
    {
        var r = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(t);
        if (r)
        {
            var a = new Map;
            let e = void 0;
            var o = new Queue_1.Queue;
            const M = r.ConsumeItems[0];
            if (M)
            {
                for (o.Push(M.ItemId), a.set(M.ItemId, [t, M.Count]); e = M.ItemId; 0 < o.Size;)
                {
                    var i = o.Pop();
                    n = ConfigManager_1.ConfigManager.ComposeConfig?.GetSynthesisFormulaByItemId(i);
                    if (n)
                    {
                        const M = n.ConsumeItems[0];
                        M && (a.has(M.ItemId) ? Log_1.Log.CheckError() && Log_1.Log.Error("Compose", 91, "[ComposePopupModel] 检测到配方合成链条上存在重复的itemId: " + M.ItemId) : (o.Push(M.ItemId), a.set(M.ItemId, [i, M.Count]); e = M.ItemId))
                    }
                }
                var s = new Map;
                for (s.set(e, 1); a.has(e);)
                {
                    var f = a.get(e);
                    s.set(f[0], s.get(e) * f[1]);
                    e = f[0]
                }
                return s
            }
        }
    }
    GetMaxCreateCountPurification(e, t, r)
    {
        var a = this.GetComposeMaterialListPurification(e);
        o = t ? this.GetMaxGiftExchangeCount(e, r) : 0;
        if (!a) return o;
        var i = this.GetLowestLevelExchangeMap(e);
        let n = 0;
        for (const f of this.GetComposeMaterialListPurification(e))
        {
            const e = f.ItemId;
            var s = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) - (r?.get(e) ?? 0);
            n += s * i.get(e), t && (s = this.GetMaxGiftExchangeCount(e, r), n += s * i.get(e))
        }
        return MathUtils_1.MathUtils.GetFloatPointFloor(n / i.get(e)) + o
    }
    CalcMaterialListPurification(e, t, r, a)
    {
        if (!ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e)) return r ? this.CalcGiftExchangeList(e, t, void 0, a) : void 0;
        var o = new Map(a ?? []);
        i = [];
        a = this.GetMaxCreateCountPurification(e, !1, o), [t, n] = this.qTf(e; r = t <= a ? !1 : r, t, a, o);
        if (this.UX0(o, n), t <= 0) return this.ugm(n);
        var s = this.GetLowestLevelExchangeMap(e);
        let f = s.get(e) * t;
        for (const l of this.GetComposeMaterialListPurification(e))
        {
            const e = l.ItemId;
            var M;
            u = s.get(e);
            h = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) - (o.get(e) ?? 0);
            if (0 < h && (h = Math.min(h, MathUtils_1.MathUtils.GetFloatPointFloor(f / u)), i.push(
                {
                    ItemId: e,
                    RequiredNum: h
                }), o.set(e, (o.get(e) ?? 0) + h), f -= h * u), r && 0 < f && 0 < (h = this.GetMaxGiftExchangeCount(e, o)) && (h = Math.min(h, MathUtils_1.MathUtils.GetFloatPointFloor(f / u)); M = this.CalcGiftExchangeList(e, h, void 0, o), n.push(...M); this.UX0(o, M), f -= h * u), f <= 0) break
        }
        return 0 < f ? void 0 : this.ugm([...i, ...n])
    }
    qTf(e, t, r, a, o)
    {
        if (t && a < r)
        {
            t = this.GetMaxGiftExchangeCount(e, o);
            a = Math.min(t, r);
            t = this.CalcGiftExchangeList(e, a, void 0, o);
            if (0 < a && void 0 !== t) return [r - a, t]
        }
        return [r, []]
    }
    GetExchangeItemDataList(t, r, a)
    {
        var o = ConfigManager_1.ConfigManager.ComposeConfig.GetExchangeList();
        if (o)
        {
            let e = void 0;
            for (const M of o)
                if (M.ItemId === t)
                {
                    e = M;
                    break
                } if (e)
            {
                o = ModelManager_1.ModelManager.ComposeModel.GetExchangeMaterialListByGroupId(e.GroupId).filter(e => e.L8n !== t && ModelManager_1.ModelManager.ComposeModel.CanUseAsExchangeMaterial(e.L8n, t));
                const u = ModelManager_1.ModelManager.ComposeModel.GetExchangeCountByData(ModelManager_1.ModelManager.ComposeModel.GetExchangeDataById(t));
                if (o && 0 !== o.length)
                {
                    const h = new Map;
                    for (const l of o)
                    {
                        var i = a?.get(l.L8n) ?? 0;
                        h.set(l.L8n, Math.max(0, l.UVn - i))
                    }
                    o.sort((e, t) =>
                    {
                        var r = h.get(e.L8n);
                        a = h.get(t.L8n);
                        return r !== a ? a - r : e.L8n - t.L8n
                    });
                    var n = o.reduce((e, t) => e + Math.floor(h.get(t.L8n) / u), 0);
                    if (!(n < r))
                    {
                        var s = [];
                        let e = r;
                        for (const v of o)
                        {
                            if (e <= 0) break;
                            var f = h.get(v.L8n);
                            f = Math.floor(f / u);
                            f <= 0 || (f = Math.min(f, e), s.push(
                            {
                                ItemId: v.L8n,
                                IncId: 0,
                                Count: f * u,
                                SelectedCount: v.UVn
                            }), e -= f)
                        }
                        return s
                    }
                }
            }
        }
    }
    GetMaxGiftExchangeCount(e, t)
    {
        let r = 0;
        for (const i of ConfigManager_1.ConfigManager.ItemAccessedFromGiftPathConfig.GetGiftItemGroupById(e, !0))
        {
            var a;
            o = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(i) - (t?.get(i) ?? 0);
            o <= 0 || (a = this.GetGiftInnerCount(i, e), r += a * o)
        }
        return r
    }
    CalcGiftExchangeList(e, t, r, a)
    {
        var o = this.GetMaxGiftExchangeCount(e, a);
        if (!(o < t))
        {
            var i = [];
            o = ConfigManager_1.ConfigManager.ItemAccessedFromGiftPathConfig.GetGiftItemGroupById(e, !0);
            void 0 !== r && o.sort((e, t) =>
            {
                e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e);
                t = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(t);
                return r ? e.QualityId - t.QualityId : t.QualityId - e.QualityId
            });
            for (const M of o)
            {
                var n = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(M) - (a?.get(M) ?? 0);
                if (!(n <= 0))
                {
                    var s = this.GetGiftInnerCount(M, e);
                    f = Math.ceil(t / s);
                    f = Math.min(f, n);
                    if (i.push(
                        {
                            ItemId: M,
                            RequiredNum: f
                        }), (t -= f * s) <= 0) return i
                }
            }
            return i
        }
    }
    GetGiftInnerCount(e, t)
    {
        e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e).Parameters;
        return ConfigManager_1.ConfigManager.GiftPackageConfig.GetGiftPackageConfig(e.values().next().value)?.Content.get(t) ?? 0
    }
    GetMaxCreateCount(e, t)
    {
        var r = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        return r ? 3 === r.FormulaType ? this.GetMaxCreateCountPurification(e, t) : this.GetMaxCreateCountNormal(e, t) : t ? this.GetMaxGiftExchangeCount(e) : 0
    }
    CalcComposeList(e, t, r, a)
    {
        var o = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(e);
        return o ? 3 === o.FormulaType ? this.CalcMaterialListPurification(e, t, r, a) : this.CalcMaterialListNormal(e, t, r, a) : r ? this.CalcGiftExchangeList(e, t, void 0, a) : void 0
    }
    CalcComposeListAll(r, t)
    {
        var a = new Array(r.length);
        const o = new Map;
        var e = [...r.keys()];
        e.sort((e, t) =>
        {
            return (ConfigManager_1.ConfigManager.ItemConfig.GetConfig(r[e].ItemId)?.QualityId ?? 0) - (ConfigManager_1.ConfigManager.ItemConfig.GetConfig(r[t].ItemId)?.QualityId ?? 0)
        });
        for (const f of e)
        {
            var i = r[f];
            n = o.get(i.ItemId) ?? 0;
            s = i.Count - i.SelectedCount + n;
            let e = void 0;
            (e = s <= 0 ?
            {
                Item: i,
                State: 2
            } : ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByItemId(i.ItemId) ? this.dgm(i, t, o) : this.mgm(i, t, o)).UsedCount = n, 3 !== (a[f] = e).State && (0 < (s = Math.min(i.Count, Math.max(0, i.SelectedCount - n))) && (n = o.get(i.ItemId) ?? 0, o.set(i.ItemId, n + s)), e.ComposeList?.forEach(e =>
            {
                var t = o.get(e.ItemId) ?? 0;
                o.set(e.ItemId, t + e.Count)
            }))
        }
        return a
    }
    dgm(e, t, r)
    {
        var a = r?.get(e.ItemId) ?? 0;
        o = e.Count - e.SelectedCount + a;
        if (o <= 0) return {
            Item: e,
            State: 2,
            UsedCount: a
        };
        if (t)
        {
            const i = this.CalcComposeList(e.ItemId, o, !0, r);
            if (i && 0 < i.length) return {
                Item: e,
                State: 0,
                ComposeList: this.ConvertToSelectedData(i)
            }
        }
        const i = this.CalcComposeList(e.ItemId, o, !1, r);
        return i && 0 < i.length ?
        {
            Item: e,
            State: 0,
            ComposeList: this.ConvertToSelectedData(i)
        } : (a = this.GetExchangeItemDataList(e.ItemId, o, r)) ?
        {
            Item: e,
            State: 1,
            ComposeList: a
        } :
        {
            Item: e,
            State: 3
        }
    }
    mgm(t, r, a)
    {
        var o = a?.get(t.ItemId) ?? 0;
        o = t.Count - t.SelectedCount + o;
        if (r)
        {
            r = this.GetMaxGiftExchangeCount(t.ItemId, a);
            let e = void 0;
            if ((e = t.ItemId === ItemDefines_1.EItemId.Gold ? this.CalcGiftExchangeList(t.ItemId, o, !0, a) : this.CalcGiftExchangeList(t.ItemId, o, void 0, a)) && 0 < e.length && o <= r) return {
                Item: t,
                State: 0,
                ComposeList: this.ConvertToSelectedData(e)
            }
        }
        r = this.GetExchangeItemDataList(t.ItemId, o, a);
        return r ?
        {
            Item: t,
            State: 1,
            ComposeList: r
        } :
        {
            Item: t,
            State: 3
        }
    }
    CheckComposeResult(e, t; r = !1)
    {
        e = this.CalcComposeListAll(e, t);
        let a = !0;
        o = !1;
        const i = new Map;
        for (const M of e)
        {
            switch (M.State)
            {
                case 0:
                    o = !0;
                    break;
                case 1:
                    o = !0;
                    a = !1;
                    break;
                case 3:
                    a = !1;
                    break;
                case 2:
                    r || (o = !0)
            }
            M.ComposeList?.forEach(e =>
            {
                var t = i.get(e.ItemId) ?? 0;
                i.set(e.ItemId, t + e.Count)
            })
        }
        let n = void 0;
        if (o)
        {
            let e = !0;
            for (var [s, f] of i)
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(s) < f)
                {
                    e = !1;
                    break
                } n = e && a ? 0 : 1
        }
        else n = 2;
        return {
            Result: n,
            GridDataList: e
        }
    }
    CheckOpenResult(e)
    {
        return 2 !== this.CheckComposeResult(e, !0, !0).Result
    }
    IsComposeGiftShouldShow(e)
    {
        var t = this.CalcComposeListAll(e, !1);
        r = this.CalcComposeListAll(e, !0);
        a = Math.min(t.length, r.length);
        for (let e = 0; e < a; e++)
        {
            var o = t[e].State;
            i = r[e].State;
            if ((3 === o || 1 === o) && (0 === i || 2 === i)) return !0
        }
        return !1
    }
    UX0(e, t)
    {
        for (const r of t) e.set(r.ItemId, (e.get(r.ItemId) ?? 0) + r.RequiredNum)
    }
    ugm(e)
    {
        var t = new Map;
        r = [];
        for (const o of e)
        {
            var a = t.get(o.ItemId);
            a ? a.RequiredNum += o.RequiredNum : (t.set(o.ItemId, o), r.push(o))
        }
        return r
    }
    MergeDuplicateSelectedData(e)
    {
        var t = new Map;
        r = [];
        for (const o of e)
        {
            var a = t.get(o.ItemId);
            a ? a.Count += o.Count : (t.set(o.ItemId, o), r.push(o))
        }
        return r
    }
    ConvertToSelectedData(e)
    {
        return e.map(e => (
        {
            ItemId: e.ItemId,
            IncId: 0,
            Count: e.RequiredNum,
            SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e.ItemId)
        }))
    }
}
exports.ComposePopupModel = ComposePopupModel;
//# sourceMappingURL=ComposePopupModel.js.map
