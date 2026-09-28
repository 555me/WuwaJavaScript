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
        this.Iay = void 0;
        this.yQv = void 0;
        this.iDS = void 0;
        this.Pe = void 0;
        this._hy = void 0;
        this.rDS = void 0;
        this.ZbS = void 0;
        this.oDS = !1;
        this.Iay = a;
        this.yQv = t;
        this.iDS = o;
        this.Pe = i;
        this._hy = s;
        this.rDS = r;
        this.ZbS = e
    }
    TryEnterReplaceSticky(i, t)
    {
        var a;
        !this.ZbS.SupportsSticky || void 0 === (i = DangoBrawlStickyUtil_1.DangoBrawlStickyUtil.PickReplaceCandidate(i, t; this.rDS.Layer.IsActive)) || i.MyUid <= 0 || void 0 !== this.Pe.BenchData?.GetItem(i.MyUid) && void 0 !== (t = this.iDS.Get(DangoBrawlDefine_1.EDragSourceKind.Bench)) && (a = DangoBrawlStickyCtrl.nDS(); this.sDS(t, i.MyUid, a, i.MyRotation))
    }
    UpdateMove(i)
    {
        var t;
        this.Iay.IsSticky() && !this.oDS && void 0 !== (t = this.Iay.GetPayLoad()) && (t.Visual.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(i)); this._hy.UpdateFromPointer(t.Visual, i))
    }
    async Place(t)
    {
        if (this.Iay.IsSticky())
        {
            var a = this.Iay.GetPayLoad()?.SourceView;
            let i = !(this.oDS = !0);
            try
            {
                i = await this.aDS(t)
            }
            finally
            {
                this.oDS = !1
            }
            i ? (a?.OnDragSourceEnd(); this._hy.Clear()) : this.Iay.IsHolding() && void 0 !== (a = this.Iay.GetPayLoad()) && (this.Shy(a.Visual, DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(t)), void 0 !== a.LastTarget) && this._hy.Update(a.Visual, a.LastTarget)
        }
    }
    RotateVisual()
    {
        var i, t;
        this.Iay.IsSticky() && void 0 !== (i = this.Iay.GetPayLoad()) && (t = DangoBrawlUtil_1.DangoBrawlUtil.NextRotate(i.Visual.Rotate); i.Visual.Rotate = t, i.Visual.DraggableItem?.SetDraggableRotation(t))
    }
    async sDS(i, t, a; e = void 0)
    {
        var r;
        o = ModelManager_1.ModelManager.DangoBrawlModel?.GetViewRegistry();
        let s = void 0;
        for (let i = 0; i < 10 && void 0 === s; i++) void 0 === (s = o?.GetView(t)) && await DangoBrawlUtil_1.DangoBrawlUtil.WaitFrame();
        return void 0 !== s && void 0 !== (r = await i.Build(s)) && (r = r.Visual, void 0 !== e && (r.Rotate = e, r.DraggableItem?.SetDraggableRotation(e)); this.Iay.EnterSticky(i, r, void 0, void 0, s), s.OnDragSourceBegin(), r.MoveTo(DangoBrawlUtil_1.DangoBrawlUtil.PointerToLgui(a)), !0)
    }
    async aDS(i)
    {
        var t = this.Iay.GetPayLoad();
        if (void 0 !== t)
        {
            var a = t.Visual;
            e = t.Adapter;
            t = t.LastSucAnchor;
            i = this.yQv.Resolve(a, i);
            e = await this.rDS.Current.CommitStrategy.Commit(e, a, i, t);
            if (e === DangoBrawlDefine_1.EPlaceResult.Success) return this.Iay.ExitBlocking(), !0;
            e === DangoBrawlDefine_1.EPlaceResult.Holding && this.Iay.StickyToHolding(i)
        }
        return !1
    }
    Shy(i, t)
    {
        var a, e, r, o;
        s = this.yQv.GetZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        void 0 !== s?.BagExtra && void 0 !== (s = s.BagExtra.GetGridContainer()) && s.IsValid() && (a = DangoBrawlDefine_1.DangoBrawlConst.GridSize; s = s.GetLGUISpaceAbsolutePosition(); e = i.GetLguiTopLeft(); o = Math.round((e.X - s.X) / a); r = Math.round((s.Y - e.Y) / a); o = s.X + o * a - e.X; s = s.Y - r * a - e.Y, i.MoveTo(new UE.Vector2D(t.X + o, t.Y + s)))
    }
    static nDS()
    {
        var i = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)?.pointerPosition;
        return void 0 === i && void 0 === (i = Global_1.Global.CharacterController?.GetCursorPosition()) ? new UE.Vector(0, 0, 0) : new UE.Vector(i.X, i.Y, 0)
    }
}
exports.DangoBrawlStickyCtrl = DangoBrawlStickyCtrl;
//# sourceMappingURL=DangoBrawlStickyCtrl.js.map
