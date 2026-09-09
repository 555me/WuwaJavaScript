"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DynamicScrollView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
InTurnGridAppearAnimation_1 = require("../Grid/GridAnimation/InTurnGridAppearAnimation");
class DynamicScrollView
{
    constructor(t, i, s, e)
    {
        this.QGo = void 0;
        this.XGo = void 0;
        this.$Go = void 0;
        this.YGo = new Map;
        this.Vfa = new Map;
        this.r7 = void 0;
        this.JGo = void 0;
        this.cGo = void 0;
        this.zGo = new Map;
        this.LateUpdateCallBack = void 0;
        this.ZGo = new Map;
        this.eNo = !1;
        this.tNo = (i, s) =>
        {
            const e = this.r7[i];
            var t = this.zGo.get(s);
            let h = void 0;
            return t ? (h = t; this.iNo(e, i, s)) : (h = this.QGo(e; s.GetUIItem(), i); t = new Promise(t =>
            {
                h.Init(s.GetUIItem()).finally(() =>
                {
                    h.Update(e, i);
                    this.XGo && this.XGo.IsValid() && this.XGo.SetScrollItemState(i, 2), t()
                })
            }); this.zGo.set(s, h); this.ZGo.set(s, t));
            this.oNo(h, i);
            h.SkipDestroyActor = !0;
            this.YGo.set(i, h);
            h.GetUsingItem(e)
        };
        this.rNo = (t, i) =>
        {
            var s = this.GetGrid(t);
            s = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDynamicScrollViewClearItem, s); this.YGo.delete(t); this.Vfa.get(t));
            s && (s(); this.Vfa.delete(t))
        };
        this.nNo = () =>
        {
            this.sNo()
        };
        this.aNo = t =>
        {
            t = this.r7[t];
            return this.$Go.GetItemSize(t)
        };
        this.$wi = t =>
        {
            this.LateUpdateCallBack?.(t);
            this.hNo()
        };
        this.QGo = e;
        this.$Go = s;
        i.SetUIParent(t.RootUIComp);
        this.zGo.clear();
        this.JGo = i;
        this.XGo = t;
        this.XGo.OnItemUpdate.Bind(this.tNo);
        this.XGo.OnItemClear.Bind(this.rNo);
        this.XGo.ItemSizeDelegate.Bind(this.aNo);
        this.XGo.OnDestroyCallBack.Bind(this.nNo);
        this.cGo = new InTurnGridAppearAnimation_1.InTurnGridAppearAnimation(this);
        this.cGo.RegisterAnimController()
    }
    async Init()
    {
        await this.$Go.Init(this.JGo)
    }
    GetDisplayGridNum()
    {
        return this.XGo.DisplayItemArray.Num()
    }
    GetPreservedGridNum()
    {
        return this.XGo.DisplayItemArray.Num() + this.XGo.IdleItemArray.Num()
    }
    GetDisplayGridStartIndex()
    {
        var t = (0, puerts_1.$ref)(0);
        return this.XGo.GetItemIndex(0, t), (0, puerts_1.$unref)(t)
    }
    GetDisplayGridEndIndex()
    {
        var t;
        i = this.XGo.DisplayItemArray.Num() - 1;
        return i < 0 ? 0 : (t = (0, puerts_1.$ref)(0); this.XGo.GetItemIndex(i, t), (0, puerts_1.$unref)(t))
    }
    GetGrid(t)
    {
        return this.XGo.GetItem(t)?.GetUIItem()
    }
    LateScrollTo(i)
    {
        this.BindLateUpdate(t =>
        {
            this.ScrollToItemIndex(i);
            this.UnBindLateUpdate()
        })
    }
    GetGridByDisplayIndex(t)
    {
        var i = (0, puerts_1.$ref)(0);
        t = (this.XGo.GetItemDisplayIndex(t, i), (0, puerts_1.$unref)(i));
        return this.XGo.DisplayItemArray.Get(t)?.GetUIItem()
    }
    GetGridAnimationInterval()
    {
        return this.XGo.GetGridAnimationInterval()
    }
    GetGridAnimationStartTime()
    {
        return this.XGo.GetGridAnimationStartTime()
    }
    NotifyAnimationStart()
    {
        this.XGo.SetInAnimation(!0)
    }
    NotifyAnimationEnd()
    {
        this.XGo.SetInAnimation(!1)
    }
    RefreshByData(t; i = !1; s = !1)
    {
        this.r7 = t;
        this.YGo.clear();
        this.Vfa.clear();
        var e = this.JGo.GetOwner();
        this.JGo.SetUIActive(!0);
        this.XGo.RefreshByData(e, t.length, i);
        this.JGo.SetUIActive(!1);
        this.XGo.SetInAnimation(!0), s || this.lNo()
    }
    sNo()
    {
        this.eNo && (this.XGo.OnLateUpdate.Unbind(); this.eNo = !1)
    }
    _No()
    {
        this.eNo || (this.XGo.OnLateUpdate.Bind(this.$wi); this.eNo = !0)
    }
    async iNo(t, i, s)
    {
        var e = this.ZGo.get(s);
        e && (await e; this.zGo.get(s)?.Update(t, i); this.XGo) && this.XGo.IsValid() && this.XGo.SetScrollItemState(i, 2)
    }
    oNo(t, i)
    {
        t.SetUiActive(!0)
    }
    GetItemSizeFromData(t)
    {
        return this.$Go.GetItemSize(t)
    }
    GetScrollItemFromIndex(t)
    {
        t = this.YGo.get(t);
        if (t) return t
    }
    GetScrollItemCount()
    {
        return this.YGo.size
    }
    GetScrollItemItems()
    {
        return Array.from(this.YGo.values())
    }
    lNo()
    {
        this.cGo && this.cGo.PlayGridAnim(this.XGo.DisplayItemArray.Num(), !0)
    }
    hNo()
    {
        this.LateUpdateCallBack || this.sNo()
    }
    BindLateUpdate(t)
    {
        this.LateUpdateCallBack = t;
        this._No()
    }
    UnBindLateUpdate()
    {
        this.LateUpdateCallBack = void 0
    }
    AddListenerOnItemClear(t, i)
    {
        this.YGo.has(t) && this.Vfa.set(t, i)
    }
    ClearChildren()
    {
        for (const t of this.YGo.values()) t.ClearItem();
        this.YGo.clear();
        this.Vfa.clear();
        this.cGo?.Clear()
    }
    async ScrollToItemIndex(t; i = !0; s = !1)
    {
        await this.uNo(t, i, s)
    }
    IsValid()
    {
        return this.XGo?.IsValid() ?? !1
    }
    ScrollToItemIndexForNavigation(t; i = 0, s)
    {
        this.XGo.ScrollToItemIndexForNavigation(t)
    }
    ScrollToItemIndexByOffset(i)
    {
        let s = this.XGo.PaddingVertical;
        e = 0;
        for (let t = 0; t < i; t++)
        {
            var h = this.XGo.GetItem(t)?.GetUIItem()?.GetHeight();
            void 0 !== h && 0 < h ? s += h + this.XGo.SpacingVertical : (h = this.r7[t]; h = this.$Go.GetItemSize(h), s += h.Y + this.XGo.SpacingVertical, e++)
        }
        0 < e && Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiCommon", 5, "ScrollToItemIndexByOffset 存在未实例化item,该部分高度用模板估算,可能有偏差", ["estimatedCount", e], ["index", i]);
        var t = (this.XGo.ContentUIItem?.GetHeight() ?? 0) - (this.XGo.ContentParentUIItem?.GetHeight() ?? 0);
        0 < t && this.XGo.SetScrollProgress(Math.min(s / t, 1))
    }
    async WaitForInit()
    {
        await Promise.all(this.ZGo.values())
    }
    ScrollToBottom(t)
    {
        this.XGo.ScrollToBottom((0, puerts_1.$ref)(new UE.Vector2D(this.XGo.ContentUIItem.RelativeLocation)), t)
    }
    async uNo(t; i = !0; s = !1)
    {
        if (await Promise.all(this.ZGo.values()), s)
        {
            var e = ((this.XGo?.GetContent())?.GetComponentByClass(UE.UIItem.StaticClass())).GetAttachUIChildren();
            for (let t = 0; t < e.Num(); t++)
            {
                var h = e.Get(t);
                h.IsValid() && h.SetAlpha(1)
            }
        }
        this.XGo.ScrollToItemIndex(t), i && this.ResetGridController()
    }
    ResetGridController()
    {
        this.cGo && this.cGo.PlayGridAnim(this.GetDisplayGridNum(), !0)
    }
    GetUiAnimController()
    {
        return (this.XGo?.GetContent())?.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
    }
}
exports.DynamicScrollView = DynamicScrollView;
//# sourceMappingURL=DynScrollView.js.map
