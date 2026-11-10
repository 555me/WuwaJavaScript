"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BagHighlightPresenter = void 0;
const DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DropResolver_1 = require("../../Touch/DropResolver");
DangoBrawlPlaceUtil_1 = require("../../Util/DangoBrawlPlaceUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
class BagHighlightPresenter
{
    constructor(i, e)
    {
        this.Pe = void 0;
        this.YQv = void 0;
        this._Vv = void 0;
        this.Pe = i;
        this.YQv = e
    }
    Update(i, e)
    {
        var o = this.YQv.GetZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        if (void 0 !== o?.BagExtra && void 0 !== e.Bag)
        {
            void 0 !== this._Vv && this._Vv !== o.BagExtra && this._Vv.ClearHighlight();
            this._Vv = o.BagExtra;
            var r = this.Pe.BagpackData;
            if (void 0 !== r)
            {
                const n = DangoBrawlPlaceUtil_1.DangoBrawlPlaceUtil.EvaluatePlan(r, i, e.Bag.LeftTopPos, e.Bag.Rotate, !0);
                if (0 !== n.PlacedCells.length)
                {
                    const D = new Map;
                    for (const h of n.FollowerVerdicts) D.set(h.Uid, h.Mode);
                    var t = new Set;
                    a = [];
                    l = [];
                    for (const g of n.PlacedCells)
                    {
                        var s = g.Pos.RowIndex + "," + g.Pos.ColIndex;
                        t.has(s) || (t.add(s); s = (s = void 0) !== (s = D.get(g.OwnerUid)) ? s : n.PrimaryMode, a.push(g.Pos), l.push(s === DangoBrawlPlaceUtil_1.EDangoBrawlPlaceMode.Direct ? DangoBrawlDefine_1.EDangoBrawlGridState.Success : DangoBrawlDefine_1.EDangoBrawlGridState.Fail))
                    }
                    o.BagExtra.HighlightGrids([...a], [...l])
                }
            }
        }
    }
    UpdateFromPointer(i, e)
    {
        var o;
        r = this.YQv.GetZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        void 0 !== r?.BagExtra && (o = DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(e); o = DangoBrawlUtil_1.DangoBrawlUtil.PointerToItemCenter(o, i.DragAnchorOffset), DropResolver_1.DropResolver.IsPointInItem(r.HitItem, o)) ? (o = this.YQv.Resolve(i, e))?.Kind !== DangoBrawlDefine_1.EDragTargetKind.Bag || void 0 === o.Bag ? r.BagExtra.ClearHighlight() : this.Update(i, o) : this.Clear()
    }
    Clear()
    {
        this._Vv?.ClearHighlight();
        this._Vv = void 0
    }
}
exports.BagHighlightPresenter = BagHighlightPresenter;
//# sourceMappingURL=BagHighlightPresenter.js.map
