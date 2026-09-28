"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreePopupInfoView = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
MatchThreeViewModel_1 = require("../Activity/MatchThreeViewModel");
MatchThreePopupInfoItem_1 = require("./MatchThreePopupInfoItem");
class MatchThreePopupInfoView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.OPt = new MatchThreeViewModel_1.MatchThreePopupInfoViewParams;
        this.gKS = void 0;
        this.fKS = void 0;
        this.sx0 = 0;
        this.CKS = !1;
        this.pKS = t =>
        {
            1 === t && (this.w0u(this.OPt.HasTile ? 0 : 1, !1); this.vKS())
        };
        this.yKS = t =>
        {
            1 === t && (this.w0u(this.OPt.HasEnv ? 1 : 0, !1); this.vKS())
        };
        this.I5t = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIExtendToggle], [2, UE.UIExtendToggle], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIScrollViewWithScrollbarComponent], [6, UE.UIItem], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent]];
        this.BtnBindInfo = [[7;
this.I5t], [8;
this.I5t], [1;
this.pKS], [2;
this.yKS]]
    }
    async OnBeforeStartAsync()
    {
        this.OPt = this.OpenParam instanceof MatchThreeViewModel_1.MatchThreePopupInfoViewParams ? this.OpenParam : new MatchThreeViewModel_1.MatchThreePopupInfoViewParams;
        this.gKS = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), () => new MatchThreePopupInfoItem_1.MatchThreePopupTileInfoItem; this.GetItem(4).GetOwner());
        this.fKS = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () => new MatchThreePopupInfoItem_1.MatchThreePopupEnvInfoItem; this.GetItem(6).GetOwner()), await Promise.all([this.gKS.RefreshByDataAsync(this.OPt.TileList);
this.fKS.RefreshByDataAsync(this.OPt.EnvList)])
    }
    OnBeforeShow()
    {
        this.Og();
        this.OPt.HasFocus && this.SKS(!0);
        this.CKS = !0
    }
    async OnPlayingStartSequenceAsync()
    {
        return this.vKS();
        this.CKS = !1, Promise.resolve()
    }
    OnAfterPlayStartSequence()
    {
        !this.IsDestroyOrDestroying && this.OPt.HasFocus && (this.SKS(!1); this.MKS(); this.LCM())
    }
    OnAfterShow()
    {
        this.CKS && !this.IsDestroyOrDestroying && (this.CKS = !1; this.vKS())
    }
    vKS()
    {
        ((0 === this.sx0 ? this.gKS : this.fKS)?.GetScrollItemList())?.forEach(t =>
        {
            t.PlayStartSequence()
        })
    }
    Og()
    {
        this.GetExtendToggle(1)?.RootUIComp.SetUIActive(this.OPt.HasTile);
        this.GetExtendToggle(2)?.RootUIComp.SetUIActive(this.OPt.HasEnv);
        this.w0u(this.EKS(), !1)
    }
    EKS()
    {
        return !(0 <= this.OPt.FocusEnvIndex && this.OPt.HasEnv) && (0 <= this.OPt.FocusTileIndex && this.OPt.HasTile || this.OPt.HasTile) ? 0 : 1
    }
    SKS(t)
    {
        var i = 0 === this.sx0 ? this.OPt.FocusTileIndex : this.OPt.FocusEnvIndex;
        e = 0 === this.sx0 ? this.gKS : this.fKS;
        s = (0 === this.sx0 ? this.OPt.TileList : this.OPt.EnvList).length;
        !e || i < 0 || s <= i || (s = e.GetScrollItemByIndex(i)?.GetRootItem()) && (t ? e.LateScrollTo(s) : e.ScrollTo(s))
    }
    MKS()
    {
        (0 === this.sx0 ? this.gKS?.GetScrollItemByIndex(this.OPt.FocusTileIndex) : this.fKS?.GetScrollItemByIndex(this.OPt.FocusEnvIndex))?.PlayHighlight()
    }
    LCM()
    {
        var t = (0 === this.sx0 ? this.gKS?.GetScrollItemByIndex(this.OPt.FocusTileIndex) : this.fKS?.GetScrollItemByIndex(this.OPt.FocusEnvIndex))?.GetNavigationItem();
        t?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0)
    }
    w0u(t, i)
    {
        let e = t;
        t = 0 === (e = 1 !== (e = 0 !== e || this.OPt.HasTile ? e : 1) || this.OPt.HasEnv ? e : 0);
        this.sx0 = e;
        this.GetExtendToggle(1)?.SetToggleState(t ? 1 : 0, i);
        this.GetExtendToggle(2)?.SetToggleState(t ? 0 : 1, i);
        this.GetScrollViewWithScrollbar(3)?.RootUIComp.SetUIActive(t && this.OPt.HasTile);
        this.GetScrollViewWithScrollbar(5)?.RootUIComp.SetUIActive(!t && this.OPt.HasEnv)
    }
}
exports.MatchThreePopupInfoView = MatchThreePopupInfoView;
//# sourceMappingURL=MatchThreePopupInfoView.js.map
