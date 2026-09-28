"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ProxyVisual = void 0;
const UE = require("ue");
LguiUtil_1 = require("../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
DangoBrawlServerData_1 = require("../DangoBrawlServerData");
DangoBrawlBackpackItemData_1 = require("../Datas/DangoBrawlBackpackItemData");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
DangoBrawlPnlBagItemView_1 = require("../Views/Backpack/DangoBrawlPnlBagItemView");
DangoBrawlPnlBagView_1 = require("../Views/Backpack/DangoBrawlPnlBagView");
class ProxyVisual
{
    constructor(a, e, r)
    {
        this.TemplateType = void 0;
        this.Rotate = DangoBrawlDefine_1.EDangoBrawlRotate.Direction0;
        this.DragAnchorOffset = new UE.Vector2D(0, 0);
        this.RootItem = void 0;
        this.Parent = void 0;
        this.InnerPanel = void 0;
        this.RootItem = a;
        this.Parent = e;
        this.TemplateType = r
    }
    get SourceUid()
    {
        return this.InnerPanel?.MyUid ?? 0
    }
    get ConfigId()
    {
        return this.InnerPanel?.MyConfigId ?? 0
    }
    get Source()
    {
        return DangoBrawlDefine_1.EDragSourceKind.Shop
    }
    get DraggableItem()
    {
        return this.InnerPanel
    }
    get Followers()
    {
        return []
    }
    static async CreateProxyVisualAsync(a, e, r, t, i, n)
    {
        t = DangoBrawlServerData_1.DangoBrawlBackPackItemServerData.MakeData(t, i, new DangoBrawlInterface_1.PanelPos(0, 0), DangoBrawlDefine_1.EDangoBrawlRotate.Direction0);
        i = new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(t);
        t = LguiUtil_1.LguiUtil.CopyItem(e, r);
        t.SetUIActive(!0);
        e = new(n === DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? DangoBrawlPnlBagView_1.DangoBrawlPnlBagView : DangoBrawlPnlBagItemView_1.DangoBrawlPnlBagItemView);
        e.SetSourceKind(DangoBrawlDefine_1.EDragSourceKind.Shop);
        e.SetFloatingVisualState(!0), e.BindData(a, i, DangoBrawlDefine_1.DangoBrawlConst.GridSize), await e.CreateThenShowByActorAsync(t.GetOwner());
        a = new ProxyVisual(t, r, n);
        return (a.InnerPanel = e).OnDragSourceBegin(), a
    }
    GetLguiTopLeft()
    {
        return this.RootItem.IsValid() ? DangoBrawlUtil_1.DangoBrawlUtil.GetItemTopLeft(this.RootItem) ?? new UE.Vector2D(0, 0) : new UE.Vector2D(0, 0)
    }
    MoveTo(a)
    {
        var e, r, t, i;
        this.RootItem.IsValid() && this.Parent.IsValid() && (e = this.Parent.GetLGUISpaceAbsolutePosition(); r = this.RootItem.GetPivot(); i = this.RootItem.GetWidth(); t = this.RootItem.GetHeight(); i = (a = DangoBrawlUtil_1.DangoBrawlUtil.PointerToItemCenter(a; this.DragAnchorOffset)).X + (r.X - .5) * i; a = a.Y + (r.Y - .5) * t; this.RootItem.SetUIRelativeLocation(new UE.Vector(i - e.X, a - e.Y, 0)); this.DraggableItem.OnMoving())
    }
    Destroy()
    {
        this.InnerPanel?.Destroy();
        this.InnerPanel = void 0
    }
    DetachInnerPanel()
    {
        var a = this.InnerPanel;
        return this.InnerPanel = void 0, a
    }
}
exports.ProxyVisual = ProxyVisual;
//# sourceMappingURL=ProxyVisual.js.map
