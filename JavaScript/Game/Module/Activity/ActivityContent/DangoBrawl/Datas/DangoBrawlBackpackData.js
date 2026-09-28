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
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
DangoBrawlBackpackGridData_1 = require("./DangoBrawlBackpackGridData");
DangoBrawlBackpackItemData_1 = require("./DangoBrawlBackpackItemData");
class StarMatch
{
    constructor(t, r, e)
    {
        this.OwnerUid = 0;
        this.StarIndex = 0;
        this.SatisfierUid = 0;
        this.OwnerUid = t;
        this.StarIndex = r;
        this.SatisfierUid = e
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
    Init(t, r)
    {
        this.LOe = t;
        this.anv();
        this.T$l();
        this.b$l(r)
    }
    anv()
    {
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetPanelSizeById(this.LOe);
        this.snv = [];
        for (let r = 0; r < e.Height; r++)
        {
            this.snv[r] = [];
            for (let t = 0; t < e.Width; t++) this.snv[r][t] = new DangoBrawlInterface_1.PanelPos(r, t)
        }
    }
    T$l()
    {
        this.v$l.clear();
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetPanelSizeById(this.LOe);
        for (let r = 0; r < e.Height; r++)
            for (let t = 0; t < e.Width; t++)
            {
                var a = this.snv[r][t];
                n = new DangoBrawlBackpackGridData_1.DangoBrawlBackpackGridData(a);
                this.v$l.set(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(a), n)
            }
    }
    b$l(t)
    {
        this.dgt.clear();
        for (const r of t.GetItemList().map(t => new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(t)).sort((t, r) => Number(t.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag) - Number(r.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag))) this.AddItemData(r, !1)
    }
    AddItemData(t; r = !0)
    {
        var e = this.lnv(t);
        if (void 0 === e) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[AddItemData] : 物品占位格越级！", ["data", t]), !1;
        for (const a of e)
            if (!a.IsCanEquipBagPackItem(t.MyTemplateType)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, "[AddItemData] : 物品校验不规范！", ["data", t]), !1;
        this.dgt.set(t.MyUid, t);
        for (const n of e) n.EquipBagPackItem(t.MyUid, t.MyTemplateType);
        return t.MyLastAnchor = Object.assign(new DangoBrawlInterface_1.ItemSucAnchor,
        {
            SourceKind: DangoBrawlDefine_1.EDragSourceKind.Bag,
            BagPos: [new DangoBrawlInterface_1.PanelPos(t.MyLeftTopPos.RowIndex, t.MyLeftTopPos.ColIndex), t.MyRotation]
        }), r && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBackpackModified, DangoBrawlDefine_1.EDangoBrawlModifyType.Add, t.MyUid), !0
    }
    RemoveItemData(t; r = !0)
    {
        var e = this.dgt.get(t);
        if (void 0 === e) return !1;
        var a = this.lnv(e);
        if (void 0 !== a)
            for (const n of a)(e.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? n.GridEquipBagId : n.GridEquipBagItemId) === t && n.UnEquipBagPackItem(e.MyTemplateType);
        return this.dgt.delete(t), r && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBackpackModified, DangoBrawlDefine_1.EDangoBrawlModifyType.Remove, t), !0
    }
    ModifyItem(t, r, e; a = !0)
    {
        var n = this.dgt.get(t);
        return void 0 !== n && (n.MyLeftTopPos = r; n.MyRotation = e, a && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBackpackModified, DangoBrawlDefine_1.EDangoBrawlModifyType.Modify, t), !0)
    }
    hnv(t, r)
    {
        var e = [];
        for (const a of r) e.push(new DangoBrawlInterface_1.PanelPos(t.RowIndex + a.RowIndex, t.ColIndex + a.ColIndex));
        return e
    }
    lnv(t)
    {
        var t = this.hnv(t.MyLeftTopPos, t.MyPanelPosList);
        r = this.snv.length;
        e = 0 < r ? this.snv[0].length : 0;
        a = [];
        for (const o of t)
        {
            var n = o.RowIndex;
            i = o.ColIndex;
            if (n < 0 || r <= n || i < 0 || e <= i) return;
            n = this.snv[n][i];
            i = this.v$l.get(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(n));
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
        for (const e of this.dgt.values())
        {
            var r = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e.MyConfigId);
            t += r?.Cost ?? 0
        }
        return t
    }
    GetPanelPosDoublyList()
    {
        return this.snv
    }
    HasBagItemAt(t)
    {
        t = this.v$l.get(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(t));
        return void 0 !== t && t.GridEquipBagItemId !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    GetBagItemIdAt(t)
    {
        return void 0 !== (t = this.v$l.get(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(t))) ? t.GridEquipBagItemId : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    GetBagIdAt(t)
    {
        return void 0 !== (t = this.v$l.get(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(t))) ? t.GridEquipBagId : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
    CanPlaceItem(t, r, e; a = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId)
    {
        var n = this.snv.length;
        i = 0 < n ? this.snv[0].length : 0;
        a = Array.isArray(a) ? a : [a];
        o = new Set;
        for (const l of a)
            if (l !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId)
            {
                var s = this.GetItem(l);
                if (void 0 !== s)
                {
                    s = this.lnv(s);
                    if (void 0 !== s)
                        for (const g of s) o.add(g)
                }
            } for (const v of r)
        {
            var f = t.RowIndex + v.RowIndex;
            D = t.ColIndex + v.ColIndex;
            if (f < 0 || n <= f || D < 0 || i <= D) return !1;
            f = this.snv[f][D];
            D = this.v$l.get(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(f));
            if (!D) return !1;
            if (!o.has(D) && !D.IsCanEquipBagPackItem(e)) return !1
        }
        return !0
    }
    GetOverlapItems(t, r, e; a = void 0)
    {
        var n = this.snv.length;
        i = 0 < n ? this.snv[0].length : 0;
        o = new Set;
        if (void 0 !== a)
            for (const v of a) v !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && o.add(v);
        var s = new Set;
        for (const _ of r)
        {
            var f = t.RowIndex + _.RowIndex;
            D = t.ColIndex + _.ColIndex;
            if (f < 0 || n <= f || D < 0 || i <= D) return;
            f = this.snv[f][D];
            D = this.v$l.get(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(f));
            if (!D) return;
            f = e === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? D.GridEquipBagId : D.GridEquipBagItemId;
            f === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId || o.has(f) || s.add(f)
        }
        var l = [];
        for (const h of s)
        {
            var g = this.dgt.get(h);
            if (!g) return;
            if (g.MyTemplateType !== e) return;
            l.push(g)
        }
        return l
    }
    GetBagFollowerItems(t)
    {
        var r = this.dgt.get(t);
        if (void 0 === r || r.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag) return [];
        var e = new Set;
        for (const n of r.MyPanelPosList) e.add(r.MyLeftTopPos.RowIndex + n.RowIndex + "," + (r.MyLeftTopPos.ColIndex + n.ColIndex));
        var a = [];
        for (const i of this.dgt.values())
            if (i.MyTemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag)
                for (const o of i.MyPanelPosList)
                    if (e.has(i.MyLeftTopPos.RowIndex + o.RowIndex + "," + (i.MyLeftTopPos.ColIndex + o.ColIndex)))
                    {
                        a.push(i);
                        break
                    } return a
    }
    CollectStarMatches()
    {
        var r = [];
        for (const g of this.dgt.values())
        {
            var e = g.MyStarPanelPosList;
            if (0 !== e.length)
            {
                var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(g.MyConfigId);
                if (void 0 !== t)
                {
                    var a = new Set(t.EffectItemTag);
                    if (0 !== a.size)
                    {
                        var n = t.EffectNoSameItem;
                        i = [];
                        for (let t = 0; t < e.length; t++)
                        {
                            var o = new DangoBrawlInterface_1.PanelPos(g.MyLeftTopPos.RowIndex + e[t].RowIndex, g.MyLeftTopPos.ColIndex + e[t].ColIndex);
                            i.push(
                            {
                                Idx: t,
                                Pos: o,
                                Uid: this.GetBagItemIdAt(o)
                            })
                        }
                        var s = new Set;
                        f = new Set;
                        for (const v of i.sort((t, r) => t.Pos.RowIndex - r.Pos.RowIndex || t.Pos.ColIndex - r.Pos.ColIndex))
                            if (v.Uid !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && v.Uid !== g.MyUid && !s.has(v.Uid))
                            {
                                s.add(v.Uid);
                                var D = this.GetItem(v.Uid);
                                if (void 0 !== D)
                                {
                                    var l = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(D.MyConfigId);
                                    if (void 0 !== l)
                                    {
                                        let t = !1;
                                        for (const _ of l.ItemTags)
                                            if (a.has(_))
                                            {
                                                t = !0;
                                                break
                                            }! t || n && f.has(D.MyConfigId) || (f.add(D.MyConfigId), r.push(new StarMatch(g.MyUid, v.Idx, v.Uid)))
                                    }
                                }
                            }
                    }
                }
            }
        }
        return r
    }
    AreAllCellsHaveBag(t, r)
    {
        var e = this.snv.length;
        a = 0 < e ? this.snv[0].length : 0;
        for (const o of r)
        {
            var n = t.RowIndex + o.RowIndex;
            i = t.ColIndex + o.ColIndex;
            if (n < 0 || e <= n || i < 0 || a <= i) return !1;
            n = this.snv[n][i];
            i = this.v$l.get(DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosKey(n));
            if (!i) return !1;
            if (0 == (i.GridState & DangoBrawlDefine_1.EDangoBrawlGridEquipState.Bag)) return !1
        }
        return !0
    }
}
exports.DangoBrawlBackpackData = DangoBrawlBackpackData;
//# sourceMappingURL=DangoBrawlBackpackData.js.map
