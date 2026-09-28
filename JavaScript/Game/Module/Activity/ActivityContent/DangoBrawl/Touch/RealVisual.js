"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RealVisual = void 0;
const UE = require("ue");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
class RealVisual
{
    constructor(i, t, s, e, o, r, h)
    {
        this.SourceUid = 0;
        this.ConfigId = 0;
        this.Source = void 0;
        this.TemplateType = void 0;
        this.Rotate = void 0;
        this.DraggableItem = void 0;
        this.Followers = [];
        this.DragAnchorOffset = new UE.Vector2D(0, 0);
        this.Source = i;
        this.SourceUid = t;
        this.ConfigId = s;
        this.TemplateType = e;
        this.Rotate = o;
        this.DraggableItem = r;
        this.Followers = h
    }
    GetLguiTopLeft()
    {
        var i = this.DraggableItem.GetDraggableRootItem();
        return i.IsValid() ? DangoBrawlUtil_1.DangoBrawlUtil.GetItemTopLeft(i) ?? new UE.Vector2D(0, 0) : new UE.Vector2D(0, 0)
    }
    MoveTo(i)
    {
        var t = this.DraggableItem.GetDraggableRootItem();
        if (t.IsValid())
        {
            var s = t.GetParentAsUIItem();
            if (void 0 !== s)
            {
                var s = s.GetLGUISpaceAbsolutePosition();
                e = t.GetPivot();
                o = t.GetWidth();
                r = t.GetHeight();
                i = DangoBrawlUtil_1.DangoBrawlUtil.PointerToItemCenter(i; this.DragAnchorOffset);
                h = i.X + (e.X - .5) * o;
                a = i.Y + (e.Y - .5) * r;
                t.SetUIRelativeLocation(new UE.Vector(h - s.X, a - s.Y, 0));
                this.DraggableItem.OnMoving();
                for (const U of this.Followers)
                {
                    var l, v, n;
                    u = U.View.GetDraggableRootItem();
                    u.IsValid() && void 0 !== (l = u.GetParentAsUIItem()) && (l = l.GetLGUISpaceAbsolutePosition(); v = h + U.OffsetToPrimary.X; n = a + U.OffsetToPrimary.Y; u.SetUIRelativeLocation(new UE.Vector(v - l.X, n - l.Y, 0)), U.View.OnMoving())
                }
            }
        }
    }
    Destroy()
    {}
}
exports.RealVisual = RealVisual;
//# sourceMappingURL=RealVisual.js.map
