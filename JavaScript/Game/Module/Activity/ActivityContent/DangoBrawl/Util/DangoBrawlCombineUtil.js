"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineUtil = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
DangoBrawlUtil_1 = require("./DangoBrawlUtil");
class DangoBrawlCombineUtil
{
    static GetLinkCenterOffset(o)
    {
        o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetTemplateConfigById(o);
        return void 0 === o?.LinkCenterOffset ? new UE.Vector2D(0, 0) : new UE.Vector2D(o.LinkCenterOffset.X ?? 0, o.LinkCenterOffset.Y ?? 0)
    }
    static HasCombineInfo(o)
    {
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 !== e)
            for (const r of e)
                if (r.NeedItems.includes(o) || r.ResultItemId === o) return !0;
        return !1
    }
    static GetCombineDataList(o)
    {
        if (void 0 === o) return [];
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 === e) return [];
        var r = o.GetItemList();
        n = [];
        for (const f of e)
        {
            var i = f.NeedItems;
            a = new Set;
            t = [];
            let e = !0;
            for (const l of i)
            {
                let o = void 0;
                for (const v of r)
                    if (v.MyConfigId === l && !a.has(v.MyUid))
                    {
                        o = v;
                        break
                    } if (void 0 === o)
                {
                    e = !1;
                    break
                }
                a.add(o.MyUid), t.push(Object.assign(new DangoBrawlInterface_1.CombineItem,
                {
                    Uid: o.MyUid,
                    Source: DangoBrawlDefine_1.EDragSourceKind.Bag
                }))
            }
            e && 0 < t.length && n.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineRowData,
            {
                SourceItems: [...t],
                ResultItemId: f.ResultItemId,
                ComposeId: f.Id,
                CanCombine: !0
            }))
        }
        return [...n]
    }
    static GetCombineDataListAll(o; r = void 0; n = 0)
    {
        if (void 0 === o) return [];
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 === e) return [];
        const i = void 0 === r || 0 === r.length;
        var a = (o, e) =>
        {
            return o = o, i || r.includes(o) || e === n
        };
        t = [];
        if (void 0 !== o.BagpackData)
            for (const g of o.BagpackData.GetItemList()) a(DangoBrawlDefine_1.EDragSourceKind.Bag, g.MyUid) && t.push([g.MyUid, g.MyConfigId, DangoBrawlDefine_1.EDragSourceKind.Bag]);
        if (void 0 !== o.BenchData)
            for (const d of o.BenchData.GetItemList()) a(DangoBrawlDefine_1.EDragSourceKind.Bench, d.MyUid) && t.push([d.MyUid, d.MyConfigId, DangoBrawlDefine_1.EDragSourceKind.Bench]);
        o = o.ShopServerData?.MyShopInfo?.DEs;
        if (void 0 !== o)
            for (const D of o)
            {
                var f = D?.mOs;
                void 0 === f || f.v9n <= 0 || a(DangoBrawlDefine_1.EDragSourceKind.Shop, f._z0) && t.push([f._z0, f.v9n, DangoBrawlDefine_1.EDragSourceKind.Shop])
            }
        var l = [];
        for (const u of e)
        {
            var v = u.NeedItems;
            c = new Set;
            s = [];
            let e = !0;
            for (const w of v)
            {
                let o = void 0;
                for (const _ of t)
                    if (_[1] === w && !c.has(_[0]))
                    {
                        o = _;
                        break
                    } if (void 0 === o)
                {
                    e = !1;
                    break
                }
                c.add(o[0]), s.push(Object.assign(new DangoBrawlInterface_1.CombineItem,
                {
                    Uid: o[0],
                    Source: o[2]
                }))
            }
            e && 0 < s.length && l.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineRowData,
            {
                SourceItems: [...s],
                ResultItemId: u.ResultItemId,
                ComposeId: u.Id,
                CanCombine: !0
            }))
        }
        return [...l]
    }
    static GetCombinePartnerUids(r, n; i = DangoBrawlDefine_1.EDragSourceKind.Bag; e = void 0)
    {
        if (void 0 === n) return [];
        var o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
        if (void 0 === o) return [];
        var a = DangoBrawlCombineUtil.cjS(r, n);
        if (a <= 0) return [];
        const t = void 0 === e || 0 === e.length;
        var f = o => t || e.includes(o);
        l = [];
        if (void 0 !== n.BagpackData)
            for (const B of n.BagpackData.GetItemList()) B.MyUid !== r && f(DangoBrawlDefine_1.EDragSourceKind.Bag) && l.push([B.MyUid, B.MyConfigId, DangoBrawlDefine_1.EDragSourceKind.Bag]);
        if (void 0 !== n.BenchData)
            for (const C of n.BenchData.GetItemList()) C.MyUid !== r && f(DangoBrawlDefine_1.EDragSourceKind.Bench) && l.push([C.MyUid, C.MyConfigId, DangoBrawlDefine_1.EDragSourceKind.Bench]);
        var v = n.ShopServerData?.MyShopInfo?.DEs;
        if (void 0 !== v)
            for (const b of v)
            {
                var c = b?.mOs;
                void 0 === c || c.v9n <= 0 || c._z0 === r || f(DangoBrawlDefine_1.EDragSourceKind.Shop) && l.push([c._z0, c.v9n, DangoBrawlDefine_1.EDragSourceKind.Shop])
            }
        var s = new Map;
        for (const m of o)
        {
            let o = !1;
            var g = [];
            for (const I of m.NeedItems) o || I !== a ? g.push(I) : o = !0;
            if (o)
            {
                var d = new Set;
                D = [];
                let e = !0;
                for (const U of g)
                {
                    let o = void 0;
                    for (const M of l)
                        if (M[1] === U && !d.has(M[0]))
                        {
                            o = M;
                            break
                        } if (void 0 === o)
                    {
                        e = !1;
                        break
                    }
                    d.add(o[0]), D.push(Object.assign(new DangoBrawlInterface_1.CombineItem,
                    {
                        Uid: o[0],
                        Source: o[2]
                    }))
                }
                if (e)
                {
                    var u = [];
                    u[0] = Object.assign(new DangoBrawlInterface_1.CombineItem,
                    {
                        Uid: r,
                        Source: i
                    });
                    for (let o = 0; o < D.length; o++) u[o + 1] = D[o];
                    var w = Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineRowData,
                    {
                        ResultItemId: m.ResultItemId,
                        ComposeId: m.Id,
                        SourceItems: u
                    });
                    if (!DangoBrawlCombineUtil.IsBlockedByUniqueWeapon(n, w))
                        for (const p of g)
                            for (const S of l) S[1] === p && s.set(S[0], S[2])
                }
            }
        }
        var _ = [];
        for (const O of s) _.push(Object.assign(new DangoBrawlInterface_1.CombineItem,
        {
            Uid: O[0],
            Source: O[1]
        }));
        return [..._]
    }
    static cjS(o, e)
    {
        if (void 0 !== e.BagpackData)
            for (const r of e.BagpackData.GetItemList())
                if (r.MyUid === o) return r.MyConfigId;
        if (void 0 !== e.BenchData)
            for (const n of e.BenchData.GetItemList())
                if (n.MyUid === o) return n.MyConfigId;
        e = e.ShopServerData?.MyShopInfo?.DEs;
        if (void 0 !== e)
            for (const i of e)
                if (i?.mOs?._z0 === o) return i.mOs.v9n;
        return 0
    }
    static GetItemStartLguiPos(o, e)
    {
        if (void 0 !== o && o.IsValid() && !(e <= 0))
        {
            var r;
            n = DangoBrawlUtil_1.DangoBrawlUtil.GetItemTopLeft(o);
            if (void 0 !== n) return r = o.GetWidth();
            o = o.GetHeight();
            e = DangoBrawlCombineUtil.GetLinkCenterOffset(DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(e)), new UE.Vector2D(n.X + .5 * r + e.X, n.Y - .5 * o + e.Y)
        }
    }
    static CalcCombineLineAngleDeg(o, e)
    {
        return 180 * Math.atan2(e.Y - o.Y, e.X - o.X) / Math.PI
    }
    static IsMoreTopLeft(o, e)
    {
        return o.RowIndex !== e.RowIndex ? o.RowIndex < e.RowIndex : o.ColIndex < e.ColIndex
    }
    static ResolveMainUid(r, n)
    {
        if (0 === r.SourceItems.length) return 0;
        if (void 0 !== n)
        {
            var i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemComposeById(r.ComposeId)?.MainItemId ?? 0;
            let e = void 0;
            for (let o = 0; o < r.SourceItems.length; o++)
                if (r.SourceItems[o].Source === DangoBrawlDefine_1.EDragSourceKind.Bag)
                {
                    var a = n.GetItem(r.SourceItems[o].Uid);
                    if (void 0 !== a)
                        if (0 < i)
                        {
                            if (a.MyConfigId === i) return a.MyUid
                        }
                    else void 0 !== e && !DangoBrawlCombineUtil.IsMoreTopLeft(a.MyLeftTopPos, e.MyLeftTopPos) || (e = a)
                } if (void 0 !== e) return e.MyUid
        }
        return r.SourceItems[0].Uid
    }
    static ComputeComposeTarget(e, r)
    {
        if (void 0 === r || 0 === e.SourceItems.length) return [!0, void 0];
        var n;
        i = [];
        for (let o = 0; o < e.SourceItems.length; o++) e.SourceItems[o].Source === DangoBrawlDefine_1.EDragSourceKind.Bag && void 0 !== (n = r.GetItem(e.SourceItems[o].Uid)) && i.push(n);
        var o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemComposeById(e.ComposeId)?.MainItemId ?? 0;
        let a = void 0;
        if (0 < o)
        {
            for (const l of i)
                if (l.MyConfigId === o)
                {
                    a = l;
                    break
                }
        }
        else
            for (const v of i) void 0 !== a && !DangoBrawlCombineUtil.IsMoreTopLeft(v.MyLeftTopPos, a.MyLeftTopPos) || (a = v);
        if (void 0 === a) return [!0, void 0];
        var t = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(e.ResultItemId, a.MyRotation);
        if (0 === t.length) return [!0, void 0];
        var f = [];
        for (const c of i) f.push(c.MyUid);
        return r.CanPlaceItem(a.MyLeftTopPos, t, a.MyTemplateType, f) ? ((t = Protocol_1.Aki.Protocol.Mev.create()).iPs = a.MyLeftTopPos.ColIndex; t.rPs = a.MyLeftTopPos.RowIndex; t.g8n = a.MyRotation, [!1, t]) : [!0, void 0]
    }
    static IsBlockedByUniqueWeapon(o, e)
    {
        if (!0 !== ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(e.ResultItemId)?.IsSpeItem) return !1;
        var r = o.FightersServerData.GetSelfFighter()?.RoleConfigId ?? 0;
        if (!0 === ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(r)?.NoSpeItemLimit) return !1;
        var n = new Set;
        for (const i of e.SourceItems) 0 < i.Uid && n.add(i.Uid);
        r = DangoBrawlCombineUtil.djS(o.BagpackData?.GetItemList(), n);
        e = DangoBrawlCombineUtil.djS(o.BenchData?.GetItemList(), n);
        return r || e
    }
    static djS(o, e)
    {
        if (void 0 !== o && 0 !== o.length)
            for (const r of o)
                if (!e.has(r.MyUid) && !0 === ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(r.MyConfigId)?.IsSpeItem) return !0;
        return !1
    }
}
exports.DangoBrawlCombineUtil = DangoBrawlCombineUtil;
//# sourceMappingURL=DangoBrawlCombineUtil.js.map
