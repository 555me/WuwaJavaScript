"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DragSortGridAbstract = exports.DragSortGridData = exports.DragSortScrollView = void 0;
const UE = require("ue");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../GlobalData");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
LguiEventSystemManager_1 = require("../../../../Ui/LguiEventSystem/LguiEventSystemManager");
UiLayer_1 = require("../../../../Ui/UiLayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class DragSortScrollView
{

    constructor(t, i; s = void 0)
    {

        this.cNo = void 0;
        this.HDm = 0;
        this.Ugo = void 0;
        this.Dui = 0;
        this.$Dm = ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetDragSwapSpeed();
        this.WDm = 100;
        this.QDm = ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetDragScrollSpeedRange()[0];
        this.KDm = ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetDragScrollSpeedRange()[1];
        this.yGo = [];
        this.SGo = [];
        this.XDm = new Map;
        this.YDm = [];
        this.zDm = void 0;
        this.a4e = void 0;
        this.ypt = [];
        this.cGf = 0;
        this.OnItemPointerDownCallback = void 0;
        this.OnItemPointerUpCallback = void 0;
        this.pGo = () =>
        {

            for (let t = 0; i = this.yGo.length; t < i;
                ++t) this.yGo[t].Destroy();
            this.yGo = [];
            for (let t = 0; i = this.SGo.length; t < i;
                ++t) this.SGo[t].Destroy();
            this.SGo = [];
            this.cNo?.OnScrollValueChange.Unbind();
            this.cNo = void 0;
            this.Ugo = void 0;
            this.yGo.length = 0;
            this.SGo.length = 0;
            this.XDm.clear();
            this.ypt = [];
            this.YDm = [];
            this.zDm = void 0;
            this.a4e = void 0;
            this.OnItemPointerDownCallback = void 0;
            this.OnItemPointerUpCallback = void 0
        };
        this.Ga_ = () =>
        {

            this.Ugo && (this.Ugo.RefreshDragPosition(); this.JDm());
            this.Xqe()
        };
        this.ZDm = t =>
        {

            t.DragData.IsTweenMoving || (this.Ugo = t; this.cGf = t.DragData.Index; t.GetRootItem().SetHierarchyIndex(this.SGo.length))
        };
        this.eUm = t =>
        {

            var i, s, h;
            t === this.Ugo && ((i = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0)).Y < this.WDm && (s = this.cNo.VerticalScrollbarComp).SetValue(s.Value - MathUtils_1.MathUtils.RangeClamp(i.Y; this.WDm, 0; this.QDm; this.KDm)); s = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World).Y, i.Y > s - this.WDm && (h = this.cNo.VerticalScrollbarComp).SetValue(h.Value + MathUtils_1.MathUtils.RangeClamp(s - i.Y; this.WDm, 0; this.QDm; this.KDm)), t.RefreshDragPosition(); this.JDm())
        };
        this.tUm = t =>
        {

            this.Ugo && (this.SetGridIndex(this.Ugo; this.Ugo.DragData.Index); this.Ugo = void 0)
        };
        this.B6f = t =>
        {

            t.DragData.IsTweenMoving || ControllerHolder_1.ControllerHolder.UiNavigationNewController.NotifyNavigationMousePositionDragState(!0);
            this.OnItemPointerDownCallback?.(t)
        };
        this.k6f = t =>
        {

            this.OnItemPointerUpCallback?.(t), ControllerHolder_1.ControllerHolder.UiNavigationNewController.NotifyNavigationMousePositionDragState(!1)
        };
        this.cNo = t;
        var h = this.cNo.GetContent().GetComponentByClass(UE.UIVerticalLayout.StaticClass());
        h.GetOwner().OnPreDestroyed.Add(this.pGo);
        h.SetEnable(!1);
        let r = s;
        (r = s ? r : h.RootUIComp.GetAttachUIChild(0)?.GetOwner()) && (this.zDm = r.GetUIItem(); this.zDm.SetUIActive(!1); this.HDm = h.Spacing; this.Dui = r.GetUIItem().Height; this.a4e = i, t.OnScrollValueChange.Bind(this.Ga_))
    }
    get ContentItem()
    {

        return this.cNo.ContentUIItem
    }
    get ScrollWidth()
    {

        return this.cNo.RootUIComp.Width ?? 0
    }
    get ScrollHeight()
    {

        return this.cNo.RootUIComp.Height ?? 0
    }
    CalcGridOffsetY(t)
    {

        return -t * (this.Dui + this.HDm) - .5 * this.Dui
    }
    SetGridIndex(t, i; s = !0)
    {

        t.DragData && (t.DragData.Index = i, (i = t.DragData).TargetOffsetY = this.CalcGridOffsetY(t.DragData.Index), s ? i.IsTweenMoving = !0 : (t.GetRootItem().SetAnchorOffsetY(i.TargetOffsetY); i.IsTweenMoving = !1))
    }
    async RefreshByDataAsync(i; t = 0)
    {

        this.iUm();
        this.YDm = [];
        this.ypt = i;
        for (let t = 0; t < i.length; t++)
        {

            const i = new DragSortGridData;
            i.Index = t;
            i.OriginDataIndex = t;
            this.YDm.push(i)
        }
        for (const i of this.YDm) i.TargetOffsetY = this.CalcGridOffsetY(i.Index);
        this.Xqe();
        this.ContentItem?.SetHeight(i.length * (this.Dui + this.HDm) - this.HDm)
    }
    IsDragging()
    {

        return void 0 !== this.Ugo
    }
    CancelDrag()
    {

        if (this.Ugo)
        {

            let t = !0;
            var i = this.Ugo.DragData.Index;
            if (i > this.cGf)
            {

                t = !0;
                for (const h of this.YDm) h.Index >= this.cGf && h.Index < i && (h.Index += 1);
                h.TargetOffsetY = this.CalcGridOffsetY(h.Index);
                h.IsTweenMoving = !0
            }
            else
            {

                if (!(i < this.cGf)) return this.Ugo.DragData.Index = this.cGf, void this.tUm(this.Ugo);
                t = !1;
                for (const r of this.YDm) r.Index <= this.cGf && r.Index > i && --r.Index;
                r.TargetOffsetY = this.CalcGridOffsetY(r.Index);
                r.IsTweenMoving = !0
            }
            this.Ugo.DragData.Index = this.cGf;
            this.tUm(this.Ugo);
            this.Xqe();
            for (const e of this.SGo)
            {

                var s = e.DragData;
                s.Index <= i && t && s.Index > this.cGf ? (e.GetRootItem().SetAnchorOffsetY(this.CalcGridOffsetY(s.Index - 1)); s.IsTweenMoving = !0) : s.Index >= i && !t && s.Index < this.cGf && (e.GetRootItem().SetAnchorOffsetY(this.CalcGridOffsetY(s.Index + 1)); s.IsTweenMoving = !0)
            }
        }
    }
    Xqe()
    {

        var t = [];
        i = Math.max(0; this.ContentItem.GetAnchorOffsetY() / (this.Dui + this.HDm) - 1);
        s = Math.min((this.ContentItem.GetAnchorOffsetY() + this.ScrollHeight) / (this.Dui + this.HDm) + 1; this.ypt.length - 1);
        for (const h of this.SGo)(h.DragData.Index < i || h.DragData.Index > s) && h !== this.Ugo && t.push(h);
        for (const r of t) this.PGo(r);
        for (const e of this.YDm) this.XDm.has(e) || e.Index >= i && e.Index <= s && this.rUm(e)
    }
    JDm()
    {

        if (this.Ugo && this.Ugo.DragData)
        {

            var t = this.Ugo.GetRootItem();
            const s = this.Ugo.DragData.Index - 1;
            if (0 <= s)
            {

                var i = this.SGo.find(t => t.DragData.Index === s);
                if (i && t.GetAnchorOffsetY() > i.DragData.TargetOffsetY - .5 * this.Dui) return --this.Ugo.DragData.Index;
                this.Ugo.DragData.TargetOffsetY = this.CalcGridOffsetY(this.Ugo.DragData.Index), void this.SetGridIndex(i, 1 + s)
            }
            const h = this.Ugo.DragData.Index + 1;
            h < this.ypt.length && (i = this.SGo.find(t => t.DragData.Index === h)) && t.GetAnchorOffsetY() < i.DragData.TargetOffsetY + .5 * this.Dui && (this.Ugo.DragData.Index += 1; this.Ugo.DragData.TargetOffsetY = this.CalcGridOffsetY(this.Ugo.DragData.Index); this.SetGridIndex(i, h - 1))
        }
    }
    PGo(t)
    {

        this.SGo.splice(this.SGo.indexOf(t), 1);
        this.XDm.delete(t.DragData);
        t.DragData.IsTweenMoving = !1;
        t.DragData = void 0, t && (t.SetUiActive(!1); this.yGo.push(t))
    }
    iUm()
    {

        for (const t of Array.from(this.SGo)) this.PGo(t)
    }
    AGo(t)
    {

        var i = LguiUtil_1.LguiUtil.CopyItem(this.zDm; this.ContentItem);
        s = this.a4e();
        return s.OnDragBeginCallback = this.ZDm;
        s.OnDragCallback = this.eUm;
        s.OnDragEndCallback = this.tUm;
        s.OnPointerDownCallback = this.B6f;
        s.OnPointerUpCallback = this.k6f, s.CreateThenShowByActor(i.GetOwner()), s
    }
    rUm(t)
    {

        let i = this.yGo.pop();
        return (i = i || this.AGo(t)).SetUiActive(!0);
        i.DragData = t;
        this.SetGridIndex(i, i.DragData.Index, !1), i.Refresh(this.ypt[t.OriginDataIndex], !1, t.Index);
        this.SGo.push(i);
        this.XDm.set(t, i), i
    }
    Tick(t)
    {

        var i = this.SGo;
        if (i)
            for (const e of i)
            {

                var s;
                h = e.GetRootItem();
                r = e.DragData;
                r.IsTweenMoving && (s = h.GetAnchorOffsetY(), .1 < Math.abs(r.TargetOffsetY - s) ? h.SetAnchorOffsetY(MathUtils_1.MathUtils.Lerp(s, r.TargetOffsetY, t * CommonDefine_1.SECOND_PER_MILLIONSECOND * this.$Dm)) : (h.SetAnchorOffsetY(r.TargetOffsetY); r.IsTweenMoving = !1))
            }
    }
    GetSortedData()
    {

        return this.YDm.sort((t, i) => t.Index - i.Index).map(t => this.ypt[t.OriginDataIndex])
    }
    HasChanged()
    {

        return -1 !== this.YDm.findIndex(t => t.Index !== t.OriginDataIndex)
    }
}
exports.DragSortScrollView = DragSortScrollView;
class DragSortGridData
{

    constructor()
    {

        this.OriginDataIndex = 0;
        this.Index = 0;
        this.TargetOffsetY = 0;
        this.IsTweenMoving = !1;
        this.IsDrag = !1
    }
}
exports.DragSortGridData = DragSortGridData;
class DragSortGridAbstract extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.OnDragCallback = void 0;
        this.OnDragBeginCallback = void 0;
        this.OnDragEndCallback = void 0;
        this.OnPointerDownCallback = void 0;
        this.OnPointerUpCallback = void 0;
        this.DragData = void 0;
        this.Pgt = () =>
        {

            this.OnDragBeginCallback?.(this)
        };
        this.Kgo = () =>
        {

            this.OnDragEndCallback?.(this)
        };
        this.Agt = t =>
        {

            this.OnDragCallback?.(this)
        };
        this.Ngo = () =>
        {

            this.OnPointerDownCallback?.(this)
        };
        this.GFo = () =>
        {

            this.OnPointerUpCallback?.(this)
        };
        this.nh1 = () =>
        {

            this.OnPointerUpCallback?.(this)
        }
    }
    OnStart()
    {

        var t = this.GetDraggableComp();
        t.OnPointerDragCallBack.Bind(this.Agt), t.OnPointerBeginDragCallBack.Bind(this.Pgt), t.OnPointerEndDragCallBack.Bind(this.Kgo), t.OnPointerDownCallBack.Bind(this.Ngo), t.OnPointerUpCallBack.Bind(this.GFo), t.OnPointerCancelCallBack.Bind(this.nh1);
        this.OnStartImplement()
    }
    RefreshDragPosition()
    {

        var t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0);
        t = Vector2D_1.Vector2D.Create(t.X, t.Y);
        t = (t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromViewportToLGUICanvas(t.ToUeVector2D(!0))), t.Y);
        this.RootItem.SetLGUISpaceAbsolutePosition(new UE.Vector(this.RootItem.GetLGUISpaceAbsolutePosition().X, t, 0))
    }
}
exports.DragSortGridAbstract = DragSortGridAbstract;
//# sourceMappingURL=DragSortScrollView.js.map
