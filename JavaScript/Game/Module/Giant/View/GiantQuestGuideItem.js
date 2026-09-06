"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantQuestGuideItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
class GiantQuestGuideItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0;
        this.$8i = void 0;
        this.OnHoverCallBack = void 0;
        this.WNl = void 0;
        this.btu = () =>
        {
            this.OnHoverCallBack?.(this.GridIndex)
        };
        this.zNd = () =>
        {
            void 0 !== this.$8i && this.$8i.OnGoto(this.$8i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIExtendToggle], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.zNd]]
    }
    OnStart()
    {
        this.GetExtendToggle(0)?.CanExecuteChange.Bind(() => !1);
        this.GetExtendToggle(0)?.OnHover.Add(this.btu);
        var t = this.GetScrollViewWithScrollbar(2)?.GetContent()?.GetComponentByClass(UE.UILayoutBase.StaticClass());
        void 0 !== t && (this.WNl = new GenericLayout_1.GenericLayout(t, () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid))
    }
    Refresh(t, e, i)
    {
        this.$8i = t;
        this.GetText(1)?.SetText(t.DescText);
        var s = 2 === t.State;
        this.GetScrollViewWithScrollbar(2)?.RootUIComp.SetUIActive(!s);
        this.cyC(s ? [] : t.Items);
        this._Oe(t)
    }
    cyC(t)
    {
        void 0 !== this.WNl && (t = t.map(t => [
        {
            ItemId: t.ItemId,
            IncId: 0
        }, t.Count]); this.WNl.RefreshByData(t))
    }
    _Oe(t)
    {
        var e = 0 === t.State;
        i = 2 === t.State;
        s = 1 === t.State;
        this.GetText(5)?.SetUIActive(e), e && this.GetText(5)?.SetText(t.LockedText);
        this.GetButton(4)?.RootUIComp.SetUIActive(s && t.HasSkip);
        this.GetItem(6)?.SetUIActive(i);
        this.GetExtendToggle(0)?.SetToggleStateForce(i ? 2 : 0);
        this.GetItem(7)?.SetUIActive(t.HasNew)
    }
    Clear()
    {}
    OnBeforeDestroy()
    {
        this.GetExtendToggle(0)?.OnHover.Remove(this.btu)
    }
    OnSelected(t)
    {}
    OnDeselected(t)
    {}
    GetKey(t, e)
    {
        return t.AccessId
    }
}
exports.GiantQuestGuideItem = GiantQuestGuideItem;
//# sourceMappingURL=GiantQuestGuideItem.js.map
