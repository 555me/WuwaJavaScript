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
        for (const n of this.TGv.values())
            if (DropResolver.IsPointInItem(n.HitItem, r)) switch (n.Kind)
            {
                case DangoBrawlDefine_1.EDragTargetKind.Bag:
                    return this.p9v(n, e, r);
                case DangoBrawlDefine_1.EDragTargetKind.Bench:
                    return DropResolver.v9v(n, e, r);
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
        var n = DangoBrawlUtil_1.DangoBrawlUtil.GetBenchDisplayRotate(a.ConfigId, a.Rotate);
        t = a.DraggableItem.GetDraggableRootItem(),
        {
            RowSize: o,
            ColSize: i
        } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(a.ConfigId, a.Rotate)),
        {
            RowSize: a,
            ColSize: l
        } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(a.ConfigId, n));
        i = 0 < i ? t.GetWidth() / i : t.GetWidth();
        o = 0 < o ? t.GetHeight() / o : t.GetHeight();
        t = r.X - .5 * (l * i);
        l = r.Y + .5 * (a * o);
        return Object.assign(new DangoBrawlInterface_1.DragTarget,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bench,
            Bench: Object.assign(new DangoBrawlInterface_1.DragTargetBench,
            {
                LguiPos: new UE.Vector2D(t, l),
                Rotate: n
            })
        })
    }
    static _jS(e, a, r)
    {
        if (void 0 !== e)
        {
            var n, t;
            e = e.GetGridContainer();
            if (void 0 !== e && e.IsValid()) return n = DangoBrawlDefine_1.DangoBrawlConst.GridSize,
            {
                RowSize: a,
                ColSize: t
            } = DangoBrawlUtil_1.DangoBrawlUtil.GetBoundSize(DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(a.ConfigId, DropResolver.ujS(a)));
            t = r.X - .5 * (t * n);
            r = r.Y + .5 * (a * n);
            a = e.GetLGUISpaceAbsolutePosition();
            e = DangoBrawlUtil_1.DangoBrawlUtil.SnapGridIndex(t - a.X, n);
            t = DangoBrawlUtil_1.DangoBrawlUtil.SnapGridIndex(a.Y - r, n), new DangoBrawlInterface_1.PanelPos(t, e)
        }
    }
    static ujS(e)
    {
        return e.TemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag && e.TemplateType !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Item ? DangoBrawlDefine_1.EDangoBrawlRotate.Direction0 : e.Rotate
    }
}
exports.DropResolver = DropResolver;
//# sourceMappingURL=DropResolver.js.map
