"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlPlaceUtil = exports.DangoBrawlPlacementResult = exports.DangoBrawlFollowerVerdict = exports.DangoBrawlReplacedItem = exports.DangoBrawlPlacedCell = exports.EDangoBrawlPlaceMode = void 0;
const DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
DangoBrawlBackpackItemData_1 = require("../Datas/DangoBrawlBackpackItemData");
DangoBrawlUtil_1 = require("./DangoBrawlUtil");
var EDangoBrawlPlaceMode;
! function (a)
{
    a[a.Direct = 0] = "Direct";
    a[a.ByReplace = 1] = "ByReplace";
    a[a.Cannot = 2] = "Cannot"
}(EDangoBrawlPlaceMode = exports.EDangoBrawlPlaceMode || (exports.EDangoBrawlPlaceMode = {}));
class DangoBrawlPlacedCell
{
    constructor()
    {
        this.Pos = void 0;
        this.OwnerUid = 0
    }
}
exports.DangoBrawlPlacedCell = DangoBrawlPlacedCell;
class DangoBrawlReplacedItem
{
    constructor()
    {
        this.OwnerUid = 0;
        this.Item = void 0;
        this.OccupiedCells = []
    }
}
exports.DangoBrawlReplacedItem = DangoBrawlReplacedItem;
class DangoBrawlFollowerVerdict
{
    constructor()
    {
        this.Uid = 0;
        this.Mode = void 0
    }
}
exports.DangoBrawlFollowerVerdict = DangoBrawlFollowerVerdict;
class DangoBrawlPlacementResult
{
    constructor()
    {
        this.Mode = void 0;
        this.PrimaryMode = void 0;
        this.FollowerVerdicts = [];
        this.PlacedCells = [];
        this.PrimaryLeftTop = void 0;
        this.PrimaryRotate = void 0;
        this.PrimaryDraggingPos = [];
        this.ItemsToReplace = []
    }
}
exports.DangoBrawlPlacementResult = DangoBrawlPlacementResult;
class DangoBrawlPlaceUtil
{
    static EvaluateMode(a, e, r, o)
    {
        return DangoBrawlPlaceUtil.mjS(a, e, r, o, !1, void 0)
    }
    static EvaluatePlan(a, e, r, o; l = !1; t = !1)
    {
        var n = new DangoBrawlPlacementResult;
        return DangoBrawlPlaceUtil.mjS(a, e, r, o, !0, n, t, l), n
    }
    static EvaluatePrimaryMode(a, e, r, o)
    {
        return DangoBrawlPlaceUtil.mjS(a, e, r, o, !1, void 0, !0)
    }
    static mjS(a, e, r, o, l, t; n = !1; i = !1)
    {
        var c = a.GetItem(e.SourceUid) ?? e.DraggableItem?.MyItemData;
        w = DangoBrawlPlaceUtil.s1y(e, o, c);
        if (void 0 === w) return DangoBrawlPlaceUtil.gjS(t, EDangoBrawlPlaceMode.Cannot);
        var s = DangoBrawlPlaceUtil.hXv(e);
        c = (l && (t.PrimaryLeftTop = r; t.PrimaryRotate = o; t.PrimaryDraggingPos = w; t.PlacedCells = DangoBrawlPlaceUtil.fjS(a, e, r, o, w, c)); a.GetOverlapItems(r, w, e.TemplateType, [...s]));
        if (void 0 === c) return DangoBrawlPlaceUtil.gjS(t, EDangoBrawlPlaceMode.Cannot);
        if (0 === c.length)
        {
            if (!a.CanPlaceItem(r, w, e.TemplateType, s)) return DangoBrawlPlaceUtil.gjS(t, EDangoBrawlPlaceMode.Cannot)
        }
        else if (e.TemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag && !a.AreAllCellsHaveBag(r, w)) return DangoBrawlPlaceUtil.gjS(t, EDangoBrawlPlaceMode.Cannot);
        var D = e.TemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? DangoBrawlPlaceUtil.CjS(r, w) : void 0;
        const B = new Set;
        f = [];
        var g = [];
        d = a =>
        {
            B.has(a.MyUid) || (B.add(a.MyUid), f.push(a))
        };
        for (const u of c)
            if (d(u); e.TemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag)
            {
                g.push(u.MyUid);
                var v = DangoBrawlPlaceUtil.CjS(u.MyLeftTopPos, u.MyPanelPosList);
                for (const _ of a.GetBagFollowerItems(u.MyUid))
                    if (!s.includes(_.MyUid))
                    {
                        let a = !0;
                        if (void 0 !== D)
                            for (const p of _.MyPanelPosList)
                            {
                                var P = _.MyLeftTopPos.RowIndex + p.RowIndex + "," + (_.MyLeftTopPos.ColIndex + p.ColIndex);
                                if (v.has(P) && !D.has(P))
                                {
                                    a = !1;
                                    break
                                }
                            }
                        else a = !1;
                        a || d(_)
                    }
            } c = 0 === f.length ? EDangoBrawlPlaceMode.Direct : EDangoBrawlPlaceMode.ByReplace;
        if (l && (t.PrimaryMode = c), !n)
        {
            c = l ? [] : void 0;
            n = DangoBrawlPlaceUtil.TryCollectFollowerEvictions(a, e, r, o, w, s, g, i, c);
            if (l && (t.FollowerVerdicts = [...c]), void 0 === n) return void 0 !== t && (t.Mode = EDangoBrawlPlaceMode.Cannot), EDangoBrawlPlaceMode.Cannot;
            for (const U of n) d(U)
        }
        r = 0 === f.length ? EDangoBrawlPlaceMode.Direct : EDangoBrawlPlaceMode.ByReplace;
        return l && (t.Mode = r; t.ItemsToReplace = DangoBrawlPlaceUtil.pjS(f)), r
    }
    static gjS(a, e)
    {
        return void 0 !== a && (a.Mode = e; a.PrimaryMode = e), e
    }
    static pjS(e)
    {
        if (0 === e.length) return [];
        var r = [];
        for (let a = 0; a < e.length; a++)
        {
            var o = e[a];
            r[a] = Object.assign(new DangoBrawlReplacedItem,
            {
                Item: o,
                OwnerUid: o.MyUid,
                OccupiedCells: DangoBrawlPlaceUtil.vjS(o.MyLeftTopPos, o.MyPanelPosList)
            })
        }
        return r
    }
    static fjS(a, e, r, o, l, t)
    {
        var n = [];
        i = 0 < e.SourceUid ? e.SourceUid : t?.MyUid ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        for (const D of l) n.push(Object.assign(new DangoBrawlPlacedCell,
        {
            Pos: new DangoBrawlInterface_1.PanelPos(r.RowIndex + D.RowIndex, r.ColIndex + D.ColIndex),
            OwnerUid: i
        }));
        t = DangoBrawlPlaceUtil.yjS(a, e, r, o);
        if (void 0 !== t)
            for (var [c, w, s] of t)
                for (const B of s) n.push(Object.assign(new DangoBrawlPlacedCell,
                {
                    Pos: new DangoBrawlInterface_1.PanelPos(w.RowIndex + B.RowIndex, w.ColIndex + B.ColIndex),
                    OwnerUid: c.MyUid
                }));
        return [...n]
    }
    static vjS(e, r)
    {
        var o = [];
        for (let a = 0; a < r.length; a++) o[a] = new DangoBrawlInterface_1.PanelPos(e.RowIndex + r[a].RowIndex, e.ColIndex + r[a].ColIndex);
        return o
    }
    static hXv(a)
    {
        var e = [];
        a.Source !== DangoBrawlDefine_1.EDragSourceKind.Bag && a.Source !== DangoBrawlDefine_1.EDragSourceKind.Bench || e.push(a.SourceUid);
        for (const o of a.Followers)
        {
            var r = o.View.MyItemData?.MyUid;
            void 0 !== r && 0 < r && e.push(r)
        }
        return e
    }
    static CjS(a, e)
    {
        var r = new Set;
        for (const o of e) r.add(a.RowIndex + o.RowIndex + "," + (a.ColIndex + o.ColIndex));
        return r
    }
    static s1y(a, e, r)
    {
        if (!(a.ConfigId <= 0)) return r instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData && a.TemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag && r.MyRotation === e ? r.MyPanelPosList : DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(a.ConfigId, e)
    }
    static TryCollectFollowerEvictions(e, a, r, o, l, t; n = void 0; i = !1; c = void 0)
    {
        var w = [];
        a = DangoBrawlPlaceUtil.yjS(e, a, r, o);
        if (void 0 !== a)
        {
            if (0 !== a.length)
            {
                var s, D, B;
                f = e.GetPanelPosDoublyList();
                g = f.length;
                d = 0 < g ? f[0].length : 0;
                v = DangoBrawlPlaceUtil.CjS(r, l);
                P = new Set(t);
                u = void 0 !== n ? new Set(n) : void 0;
                _ = new Set;
                for ([s, D, B] of a)
                {
                    let a = !0;
                    var p = [];
                    for (const h of B)
                    {
                        var U = D.RowIndex + h.RowIndex;
                        E = D.ColIndex + h.ColIndex;
                        if (U < 0 || g <= U || E < 0 || d <= E)
                        {
                            a = !1;
                            break
                        }
                        var M = f[U][E];
                        if (!v.has(U + "," + E))
                        {
                            U = e.GetBagIdAt(M);
                            if (U === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId || P.has(U) || void 0 !== u && u.has(U))
                            {
                                a = !1;
                                break
                            }
                        }
                        E = e.GetBagItemIdAt(M);
                        E === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId || P.has(E) || void 0 !== (U = e.GetItem(E)) && p.push(U)
                    }
                    if (c?.push(Object.assign(new DangoBrawlFollowerVerdict,
                        {
                            Uid: s.MyUid,
                            Mode: a ? 0 < p.length ? EDangoBrawlPlaceMode.ByReplace : EDangoBrawlPlaceMode.Direct : EDangoBrawlPlaceMode.Cannot
                        })), a)
                        for (const x of p) _.has(x.MyUid) || (_.add(x.MyUid), w.push(x));
                    else if (!i) return
                }
            }
            return w
        }
    }
    static yjS(a, e, r, o)
    {
        var l = [];
        if (e.TemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag && 0 !== e.Followers.length)
        {
            var t = a.GetItem(e.SourceUid) ?? e.DraggableItem?.MyItemData;
            if (void 0 !== t)
            {
                var n = t.MyRotation !== o;
                i = DangoBrawlUtil_1.DangoBrawlUtil.GetRotatedLeftTopPos(t.MyLeftTopPos, t.MyRotation, o, t.MyConfigId);
                c = r.RowIndex - i.RowIndex;
                w = r.ColIndex - i.ColIndex;
                for (const f of e.Followers)
                {
                    var s = f.View.MyItemData?.MyUid;
                    if (!(void 0 === s || s <= 0))
                    {
                        s = a.GetItem(s) ?? f.View.MyItemData;
                        if (void 0 !== s)
                        {
                            let a = void 0;
                            e = void 0;
                            if (n)
                            {
                                var [D, B] = DangoBrawlUtil_1.DangoBrawlUtil.RotateFollower(s, t.MyLeftTopPos, t.MyConfigId, t.MyRotation, o, c, w);
                                if (a = D, void 0 === (e = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(s.MyConfigId, B))) return
                            }
                            else a = new DangoBrawlInterface_1.PanelPos(s.MyLeftTopPos.RowIndex + c, s.MyLeftTopPos.ColIndex + w);
                            e = s.MyPanelPosList;
                            l.push([s, a, e])
                        }
                    }
                }
            }
        }
        return l
    }
}
exports.DangoBrawlPlaceUtil = DangoBrawlPlaceUtil;
//# sourceMappingURL=DangoBrawlPlaceUtil.js.map
