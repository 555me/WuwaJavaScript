"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DropResolver = void 0;
const UE = require("ue");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
class DropResolver
{
    constructor()
    {
        this.TGv = new Map
    }
    RegisterZone(e)
    {
        this.TGv.set(e.Kind, e)
    }
    UnregisterZone(e)
    {
        this.TGv.delete(e)
    }
    Start()
    {}
    Stop()
    {
        this.TGv.clear()
    }
    GetZone(e)
    {
        return void 0 !== (e = this.TGv.get(e)) ? e : void 0
    }
    GetBenchDropZoneExtra()
    {
        return void 0 !== (e = this.TGv.get(DangoBrawlDefine_1.EDragTargetKind.Bench)) ? e.BenchExtra : void 0;
        var e
    }
    static IsPointInItem(e, a)
    {
        return !!e.IsValid() && (e = DangoBrawlUtil_1.DangoBrawlUtil.GetUiBounds(e), a.X >= e.Left) && a.X <= e.Right && a.Y >= e.Bottom && a.Y <= e.Top
    }
    Resolve(e, a)
    {
        var a = DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(a);
        r = DangoBrawlUtil_1.DangoBrawlUtil.PointerToItemCenter(a, e.DragAnchorOffset);
        for (const t of this.TGv.values())
            if (DropResolver.IsPointInItem(t.HitItem, r)) switch (t.Kind)
            {
                case DangoBrawlDefine_1.EDragTargetKind.Bag:
                    return this.p9v(t, e, r);
                case DangoBrawlDefine_1.EDragTargetKind.Bench:
                    return DropResolver.v9v(t, e, r);
                case DangoBrawlDefine_1.EDragTargetKind.Shop:
                    return Object.assign(new DangoBrawlInterface_1.DragTarget,
                    {
                        Kind: DangoBrawlDefine_1.EDragTargetKind.Shop
                    });
                default:
                    return
            }
    }
    p9v(e, a, r)
    {
        e = DropResolver._jS(e.BagExtra, a, r);
        if (void 0 !== e) return Object.assign(new DangoBrawlInterface_1.DragTarget,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bag,
            Bag: Object.assign(new DangoBrawlInterface_1.DragTargetBag,
            {
                LeftTopPos: e,
                Rotate: DropResolver.ujS(a)
            })
        })
    }
    static v9v(e, a, r)
    {
        var t = DangoBrawlUtil_1.DangoBrawlUtil.GetBenchDisplayRotate(a.ConfigId, a.Rotate);
        n = a.DraggableItem.GetDraggableRootItem(),
        {
            RowSize: o,
            ColSize: i
        } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(a.ConfigId, a.Rotate)),
        {
            RowSize: a,
            ColSize: l
        } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(a.ConfigId, t));
        i = 0 < i ? n.GetWidth() / i : n.GetWidth();
        o = 0 < o ? n.GetHeight() / o : n.GetHeight();
        n = r.X - .5 * (l * i);
        l = r.Y + .5 * (a * o);
        return Object.assign(new DangoBrawlInterface_1.DragTarget,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bench,
            Bench: Object.assign(new DangoBrawlInterface_1.DragTargetBench,
            {
                LguiPos: new UE.Vector2D(n, l),
                Rotate: t
            })
        })
    }
    static _jS(e, a, r)
    {
        if (void 0 !== e)
        {
            var t, n;
            e = e.GetGridContainer();
            if (void 0 !== e && e.IsValid()) return t = DangoBrawlDefine_1.DangoBrawlConst.GridSize,
            {
                RowSize: a,
                ColSize: n
            } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(a.ConfigId, DropResolver.ujS(a)));
            n = r.X - .5 * (n * t);
            r = r.Y + .5 * (a * t);
            a = e.GetLGUISpaceAbsolutePosition();
            e = Math.round((n - a.X) / t);
            n = Math.round((a.Y - r) / t), new DangoBrawlInterface_1.PanelPos(n, e)
        }
    }
    static ujS(e)
    {
        return e.TemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag && e.TemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? DangoBrawlDefine_1.EDangoBrawlRotate.Direction0 : e.Rotate
    }
}
exports.DropResolver = DropResolver;
//# sourceMappingURL=DropResolver.js.map
