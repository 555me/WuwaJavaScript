"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlStarUtil = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
class DangoBrawlStarUtil
{
    static RefreshStarFillByWorldPos(a, e, o, t)
    {
        e = e?.GetGridContainer();
        if (void 0 !== e && e.IsValid() && void 0 !== o?.BagpackData)
        {
            var f = new Set;
            let r = !1;
            var n = o.BagpackData.GetItem(t) ?? o.BenchData?.GetItem(t);
            if (void 0 !== n)
            {
                n = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(n.MyConfigId);
                if (void 0 !== n)
                {
                    r = n.EffectNoSameItem;
                    for (const u of n.EffectItemTag) f.add(u)
                }
            }
            var i = e.GetLGUISpaceAbsolutePosition();
            l = DangoBrawlDefine_1.DangoBrawlConst.GridSize;
            v = [];
            for (let e = 0; e < a.length; e++)
            {
                var s;
                g = a[e].GetRootItem();
                void 0 !== g && g.IsValid() && (s = ((g = g.GetLGUISpaceAbsolutePosition()).X - i.X) / l; g = (i.Y - g.Y) / l; s = Math.round(s); g = Math.round(g); g = new DangoBrawlInterface_1.PanelPos(g, s); s = o.BagpackData.GetBagItemIdAt(g), v.push(
                {
                    Idx: e,
                    Pos: g,
                    Uid: s
                }))
            }
            var c = new Set;
            w = new Set;
            d = new Set;
            for (const B of v.sort((e, r) => e.Pos.RowIndex - r.Pos.RowIndex || e.Pos.ColIndex - r.Pos.ColIndex))
                if (B.Uid !== DangoBrawlDefine_1.DangoBrawlConst.UnvalidId && B.Uid !== t && !w.has(B.Uid))
                {
                    w.add(B.Uid);
                    var D = o.BagpackData.GetItem(B.Uid);
                    if (void 0 !== D)
                    {
                        var _ = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(D.MyConfigId);
                        if (void 0 !== _)
                        {
                            let e = !1;
                            for (const S of _.ItemTags)
                                if (f.has(S))
                                {
                                    e = !0;
                                    break
                                } if (e)
                            {
                                if (r)
                                {
                                    if (d.has(D.MyConfigId)) continue;
                                    d.add(D.MyConfigId)
                                }
                                c.add(B.Idx)
                            }
                        }
                    }
                } for (let e = 0; e < a.length; e++) a[e].SetStarVisible(c.has(e))
        }
        else
            for (const r of a) r.SetStarVisible(!1)
    }
    static RefreshStarFillByOutLayout(a, o, e, t)
    {
        if (0 === a.length || 0 === o.length)
            for (const r of a) r.SetStarVisible(!1);
        else
        {
            var f = new Set;
            let r = !1;
            var n = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(e.MyConfigId);
            if (void 0 !== n)
            {
                r = n.EffectNoSameItem;
                for (const S of n.EffectItemTag) f.add(S)
            }
            var i = DangoBrawlStarUtil.wnM(t, e);
            l = new Map;
            for (let e = 0; e < t.length; e++)
            {
                var v = t[e];
                if (v.MyTemplateType === DangoBrawlDefine_1.EDangoBrawlTemplateType.Item)
                {
                    var s = v.LeftTopPos;
                    for (const M of v.PanelPosList) l.set(s.RowIndex + M.RowIndex + "," + (s.ColIndex + M.ColIndex), e)
                }
            }
            var g = [];
            for (let e = 0; e < o.length; e++)
            {
                var c = o[e];
                w = l.get(c.RowIndex + "," + c.ColIndex) ?? -1;
                g.push(
                {
                    Idx: e,
                    Pos: c,
                    ItemIdx: w
                })
            }
            var d = new Set;
            D = new Set;
            _ = new Set;
            for (const I of g.sort((e, r) => e.Pos.RowIndex - r.Pos.RowIndex || e.Pos.ColIndex - r.Pos.ColIndex))
                if (!(I.ItemIdx < 0 || I.ItemIdx === i || D.has(I.ItemIdx)))
                {
                    D.add(I.ItemIdx);
                    var u = t[I.ItemIdx];
                    B = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(u.MyConfigId);
                    if (void 0 !== B)
                    {
                        let e = !1;
                        for (const x of B.ItemTags)
                            if (f.has(x))
                            {
                                e = !0;
                                break
                            } if (e)
                        {
                            if (r)
                            {
                                if (_.has(u.MyConfigId)) continue;
                                _.add(u.MyConfigId)
                            }
                            d.add(I.Idx)
                        }
                    }
                } for (let e = 0; e < a.length; e++) a[e].SetStarVisible(d.has(e))
        }
    }
    static wnM(r, a)
    {
        for (let e = 0; e < r.length; e++)
        {
            var o = r[e];
            if (o === a) return e;
            if (o.MyConfigId === a.MyConfigId && o.LeftTopPos.RowIndex === a.LeftTopPos.RowIndex && o.LeftTopPos.ColIndex === a.LeftTopPos.ColIndex) return e
        }
        return -1
    }
}
exports.DangoBrawlStarUtil = DangoBrawlStarUtil;
//# sourceMappingURL=DangoBrawlStarUtil.js.map
