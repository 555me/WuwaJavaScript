"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackData = exports.StarMatch = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
DangoBrawlBackpackGridData_1 = require("./DangoBrawlBackpackGridData");
DangoBrawlBackpackItemData_1 = require("./DangoBrawlBackpackItemData");
class StarMatch
{
    constructor(t, e, r)
    {
        this.OwnerUid = 0;
        this.StarIndex = 0;
        this.SatisfierUid = 0;
        this.OwnerUid = t;
        this.StarIndex = e;
        this.SatisfierUid = r
    }
}
exports.StarMatch = StarMatch;
class DangoBrawlBackpackData
{
    constructor()
    {
        this.LOe = 0;
        this.snv = [];
        this.v$l = new Map;
        this.dgt = new Map
    }
    get MyActivityId()
    {
        return this.LOe
    }
    Init(t, e)
    {
        this.LOe = t;
        this.anv();
        this.T$l();
        this.b$l(e)
    }
    anv()
    {
        var r = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetPanelSizeById(this.LOe);
        this.snv = [];
        for (let e = 0; e < r.Height; e++)
        {
            this.snv[e] = [];
            for (let t = 0; t < r.Width; t++) this.snv[e][t] = new DangoBrawlInterface_1.PanelPos(e, t)
        }
    }
    T$l()
    {
        this.v$l.clear();
        var r = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetPanelSizeById(this.LOe);
        for (let e = 0; e < r.Height; e++)
            for (let t = 0; t < r.Width; t++)
            {
                var a = this.snv[e][t];
                n = new DangoBrawlBackpackGridData_1.DangoBrawlBackpackGridData(a);
                this.v$l.set(a, n)
            }
    }
    b$l(t)
    {
        this.dgt.clear();
        for (const e of t.GetItemList().map(t => new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(t)).sort((t, e) => Number(t.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag) - Number(e.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag))) this.AddItemData(e, !1)
    }
    AddItemData(t; e = !0)
    {
        var r = this.lnv(t);
        if (void 0 === r) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[AddItemData] : 物品占位格越级！", ["data", t]), !1;
        for (const a of r)
            if (!a.IsCanEquipBagPackItem(t.MyTemplateType)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[AddItemData] : 物品校验不规范！", ["data", t]), !1;
        this.dgt.set(t.MyUid, t);
        for (const n of r) n.EquipBagPackItem(t.MyUid, t.MyTemplateType);
        return t.MyLastAnchor = Object.assign(new DangoBrawlInterface_1.ItemSucAnchor,
        {
            SourceKind: DangoBrawlDefine_1.EDragSourceKind.Bag,
            BagPos: [new DangoBrawlInterface_1.PanelPos(t.MyLeftTopPos.RowIndex, t.MyLeftTopPos.ColIndex), t.MyRotation]
        }), e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBackpackModified, DangoBrawlDefine_1.EDangoBrawlModifyType.Add, t.MyUid), !0
    }
    RemoveItemData(t; e = !0)
    {
        var r = this.dgt.get(t);
        if (void 0 === r) return !1;
        var a = this.lnv(r);
        if (void 0 !== a)
            for (const n of a)(r.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? n.GridEquipBagId : n.GridEquipBagItemId) === t && n.UnEquipBagPackItem(r.MyTemplateType);
        return this.dgt.delete(t), e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBackpackModified, DangoBrawlDefine_1.EDangoBrawlModifyType.Remove, t), !0
    }
    ModifyItem(t, e, r; a = !0)
    {
        var n = this.dgt.get(t);
        return void 0 !== n && (n.MyLeftTopPos = e; n.MyRotation = r, a && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBackpackModified, DangoBrawlDefine_1.EDangoBrawlModifyType.Modify, t), !0)
    }
    hnv(t, e)
    {
        var r = [];
        for (const a of e) r.push(new DangoBrawlInterface_1.PanelPos(t.RowIndex + a.RowIndex, t.ColIndex + a.ColIndex));
        return r
    }
    lnv(t)
    {
        var t = this.hnv(t.MyLeftTopPos, t.MyPanelPosList);
        e = this.snv.length;
        r = 0 < e ? this.snv[0].length : 0;
        a = [];
        for (const o of t)
        {
            var n = o.RowIndex;
            i = o.ColIndex;
            if (n < 0 || e <= n || i < 0 || r <= i) return;
            n = this.snv[n][i];
            i = this.v$l.get(n);
            if (void 0 === i) return;
            a.push(i)
        }
        return a
    }
    GetItem(t)
    {
        return void 0 !== (t = this.dgt.get(t)) ? t : void 0
    }
    GetItemList()
    {
        return [...this.dgt.values()]
    }
    GetCurrentWeight()
    {
        let t = 0;
        for (const r of this.dgt.values())
        {
            var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(r.MyConfigId);
            t += e?.Cost ?? 0
        }
        return t
    }
    GetPanelPosDoublyList()
    {
        return this.snv
    }
    HasBagItemAt(t)
    {
        t = this.v$l.get(t);
        return void 0 !== t && t.GridEquipBagItemId !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    GetBagItemIdAt(t)
    {
        return void 0 !== (t = this.v$l.get(t)) ? t.GridEquipBagItemId : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    GetBagIdAt(t)
    {
        return void 0 !== (t = this.v$l.get(t)) ? t.GridEquipBagId : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    CanPlaceItem(t, e, r; a = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId)
    {
        var n = this.snv.length;
        i = 0 < n ? this.snv[0].length : 0;
        a = Array.isArray(a) ? a : [a];
        o = new Set;
        for (const v of a)
            if (v !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId)
            {
                var s = this.GetItem(v);
                if (void 0 !== s)
                {
                    s = this.lnv(s);
                    if (void 0 !== s)
                        for (const h of s) o.add(h)
                }
            } for (const g of e)
        {
            var f = t.RowIndex + g.RowIndex;
            D = t.ColIndex + g.ColIndex;
            if (f < 0 || n <= f || D < 0 || i <= D) return !1;
            f = this.snv[f][D];
            D = this.v$l.get(f);
            if (!D) return !1;
            if (!o.has(D) && !D.IsCanEquipBagPackItem(r)) return !1
        }
        return !0
    }
    GetOverlapItems(t, e, r; a = void 0)
    {
        var n = this.snv.length;
        i = 0 < n ? this.snv[0].length : 0;
        o = new Set;
        if (void 0 !== a)
            for (const g of a) g !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && o.add(g);
        var s = new Set;
        for (const c of e)
        {
            var f = t.RowIndex + c.RowIndex;
            D = t.ColIndex + c.ColIndex;
            if (f < 0 || n <= f || D < 0 || i <= D) return;
            f = this.snv[f][D];
            D = this.v$l.get(f);
            if (!D) return;
            f = r === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? D.GridEquipBagId : D.GridEquipBagItemId;
            f === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId || o.has(f) || s.add(f)
        }
        var v = [];
        for (const l of s)
        {
            var h = this.dgt.get(l);
            if (!h) return;
            if (h.MyTemplateType !== r) return;
            v.push(h)
        }
        return v
    }
    GetBagFollowerItems(t)
    {
        var e = this.dgt.get(t);
        if (void 0 === e || e.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag) return [];
        var r = new Set;
        for (const n of e.MyPanelPosList) r.add(e.MyLeftTopPos.RowIndex + n.RowIndex + "," + (e.MyLeftTopPos.ColIndex + n.ColIndex));
        var a = [];
        for (const i of this.dgt.values())
            if (i.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag)
                for (const o of i.MyPanelPosList)
                    if (r.has(i.MyLeftTopPos.RowIndex + o.RowIndex + "," + (i.MyLeftTopPos.ColIndex + o.ColIndex)))
                    {
                        a.push(i);
                        break
                    } return a
    }
    CollectStarMatches()
    {
        var e = [];
        for (const h of this.dgt.values())
        {
            var r = h.MyStarPanelPosList;
            if (0 !== r.length)
            {
                var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(h.MyConfigId);
                if (void 0 !== t)
                {
                    var a = new Set(t.EffectItemTag);
                    if (0 !== a.size)
                    {
                        var n = t.EffectNoSameItem;
                        i = [];
                        for (let t = 0; t < r.length; t++)
                        {
                            var o = new DangoBrawlInterface_1.PanelPos(h.MyLeftTopPos.RowIndex + r[t].RowIndex, h.MyLeftTopPos.ColIndex + r[t].ColIndex);
                            i.push(
                            {
                                Idx: t,
                                Pos: o,
                                Uid: this.GetBagItemIdAt(o)
                            })
                        }
                        var s = new Set;
                        f = new Set;
                        for (const g of i.sort((t, e) => t.Pos.RowIndex - e.Pos.RowIndex || t.Pos.ColIndex - e.Pos.ColIndex))
                            if (g.Uid !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && g.Uid !== h.MyUid && !s.has(g.Uid))
                            {
                                s.add(g.Uid);
                                var D = this.GetItem(g.Uid);
                                if (void 0 !== D)
                                {
                                    var v = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(D.MyConfigId);
                                    if (void 0 !== v)
                                    {
                                        let t = !1;
                                        for (const c of v.ItemTags)
                                            if (a.has(c))
                                            {
                                                t = !0;
                                                break
                                            }! t || n && f.has(D.MyConfigId) || (f.add(D.MyConfigId), e.push(new StarMatch(h.MyUid, g.Idx, g.Uid)))
                                    }
                                }
                            }
                    }
                }
            }
        }
        return e
    }
    AreAllCellsHaveBag(t, e)
    {
        var r = this.snv.length;
        a = 0 < r ? this.snv[0].length : 0;
        for (const o of e)
        {
            var n = t.RowIndex + o.RowIndex;
            i = t.ColIndex + o.ColIndex;
            if (n < 0 || r <= n || i < 0 || a <= i) return !1;
            n = this.snv[n][i];
            i = this.v$l.get(n);
            if (!i) return !1;
            if (0 == (i.GridState & DangoBrawlDefine_1.EDangoBrawlGridEquipState.Bag)) return !1
        }
        return !0
    }
}
exports.DangoBrawlBackpackData = DangoBrawlBackpackData;
//# sourceMappingURL=DangoBrawlBackpackData.js.map
