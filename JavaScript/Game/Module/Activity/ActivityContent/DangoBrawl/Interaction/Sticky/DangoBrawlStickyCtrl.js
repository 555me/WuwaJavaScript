"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlStickyCtrl = void 0;
const UE = require("ue");
Global_1 = require("../../../../../../Global");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LguiEventSystemManager_1 = require("../../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlStickyUtil_1 = require("../../Util/DangoBrawlStickyUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
class DangoBrawlStickyCtrl
{
    constructor(i, t, a, e, r, o, s)
    {
        this.bly = void 0;
        this.YQv = void 0;
        this.L7S = void 0;
        this.Pe = void 0;
        this.u1y = void 0;
        this.P7S = void 0;
        this.T7S = void 0;
        this.b7S = !1;
        this.bly = a;
        this.YQv = t;
        this.L7S = o;
        this.Pe = i;
        this.u1y = s;
        this.P7S = r;
        this.T7S = e
    }
    TryEnterReplaceSticky(i, t)
    {
        var a;
        !this.T7S.SupportsSticky || void 0 === (i = DangoBrawlStickyUtil_1.DangoBrawlStickyUtil.PickReplaceCandidate(i, t; this.P7S.Layer.IsActive)) || i.MyUid <= 0 || void 0 !== this.Pe.BenchData?.GetItem(i.MyUid) && void 0 !== (t = this.L7S.Get(DangoBrawlDefine_1.EDragSourceKind.Bench)) && (a = DangoBrawlStickyCtrl.D7S(); this.A7S(t, i.MyUid, a, i.MyRotation))
    }
    UpdateMove(i)
    {
        var t;
        this.bly.IsSticky() && !this.b7S && void 0 !== (t = this.bly.GetPayLoad()) && (t.Visual.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(i)); this.u1y.UpdateFromPointer(t.Visual, i))
    }
    async Place(t)
    {
        if (this.bly.IsSticky())
        {
            var a = this.bly.GetPayLoad()?.SourceView;
            let i = !(this.b7S = !0);
            try
            {
                i = await this.U7S(t)
            }
            finally
            {
                this.b7S = !1
            }
            i ? (a?.OnDragSourceEnd(); this.u1y.Clear()) : this.bly.IsHolding() && void 0 !== (a = this.bly.GetPayLoad()) && (this.M1y(a.Visual, DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(t)), void 0 !== a.LastTarget) && this.u1y.Update(a.Visual, a.LastTarget)
        }
    }
    RotateVisual()
    {
        var i, t;
        this.bly.IsSticky() && void 0 !== (i = this.bly.GetPayLoad()) && (t = DangoBrawlUtil_1.DangoBrawlUtil.NextRotate(i.Visual.Rotate); i.Visual.Rotate = t, i.Visual.DraggableItem?.SetDraggableRotation(t))
    }
    async A7S(i, t, a; e = void 0)
    {
        var r;
        o = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
        let s = void 0;
        for (let i = 0; i < 10 && void 0 === s; i++) void 0 === (s = o?.GetView(t)) && await DangoBrawlUtil_1.DangoBrawlUtil.WaitFrame();
        return void 0 !== s && void 0 !== (r = await i.Build(s)) && (r = r.Visual, void 0 !== e && (r.Rotate = e, r.DraggableItem?.SetDraggableRotation(e)); this.bly.EnterSticky(i, r, void 0, void 0, s), s.OnDragSourceBegin(), r.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(a)), !0)
    }
    async U7S(i)
    {
        var t = this.bly.GetPayLoad();
        if (void 0 !== t)
        {
            var a = t.Visual;
            e = t.Adapter;
            t = t.LastSucAnchor;
            i = this.YQv.Resolve(a, i);
            e = await this.P7S.Current.CommitStrategy.Commit(e, a, i, t);
            if (e === DangoBrawlDefine_1.EPlaceResult.Success) return this.bly.ExitBlocking(), !0;
            e === DangoBrawlDefine_1.EPlaceResult.Holding && this.bly.StickyToHolding(i)
        }
        return !1
    }
    M1y(i, t)
    {
        var a, e, r, o;
        s = this.YQv.GetZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        void 0 !== s?.BagExtra && void 0 !== (s = s.BagExtra.GetGridContainer()) && s.IsValid() && (a = DangoBrawlDefine_1.DangoBrawlConst.GridSize; s = s.GetLGUISpaceAbsolutePosition(); e = i.GetLguiTopLeft(); o = Math.round((e.X - s.X) / a); r = Math.round((s.Y - e.Y) / a); o = s.X + o * a - e.X; s = s.Y - r * a - e.Y, i.MoveTo(new UE.Vector2D(t.X + o, t.Y + s)))
    }
    static D7S()
    {
        var i = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)?.pointerPosition;
        return void 0 === i && void 0 === (i = Global_1.Global.CharacterController?.GetCursorPosition()) ? new UE.Vector(0, 0, 0) : new UE.Vector(i.X, i.Y, 0)
    }
}
exports.DangoBrawlStickyCtrl = DangoBrawlStickyCtrl;
//# sourceMappingURL=DangoBrawlStickyCtrl.js.map
