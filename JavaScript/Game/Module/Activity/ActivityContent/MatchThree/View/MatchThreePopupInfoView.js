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
        this.F_M = void 0;
        this.N_M = void 0;
        this.sx0 = 0;
        this.V_M = !1;
        this.H_M = t =>
        {
            1 === t && (this.w0u(this.OPt.HasTile ? 0 : 1, !1); this.j_M())
        };
        this.$_M = t =>
        {
            1 === t && (this.w0u(this.OPt.HasEnv ? 1 : 0, !1); this.j_M())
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
this.H_M], [2;
this.$_M]]
    }
    async OnBeforeStartAsync()
    {
        this.OPt = this.OpenParam instanceof MatchThreeViewModel_1.MatchThreePopupInfoViewParams ? this.OpenParam : new MatchThreeViewModel_1.MatchThreePopupInfoViewParams;
        this.F_M = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), () => new MatchThreePopupInfoItem_1.MatchThreePopupTileInfoItem; this.GetItem(4).GetOwner());
        this.N_M = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), () => new MatchThreePopupInfoItem_1.MatchThreePopupEnvInfoItem; this.GetItem(6).GetOwner()), await Promise.all([this.F_M.RefreshByDataAsync(this.OPt.TileList);
this.N_M.RefreshByDataAsync(this.OPt.EnvList)])
    }
    OnBeforeShow()
    {
        this.Og();
        this.OPt.HasFocus && this.W_M(!0);
        this.V_M = !0
    }
    async OnPlayingStartSequenceAsync()
    {
        return this.j_M();
        this.V_M = !1, Promise.resolve()
    }
    OnAfterPlayStartSequence()
    {
        !this.IsDestroyOrDestroying && this.OPt.HasFocus && (this.W_M(!1); this.K_M(); this.G2M())
    }
    OnAfterShow()
    {
        this.V_M && !this.IsDestroyOrDestroying && (this.V_M = !1; this.j_M())
    }
    j_M()
    {
        ((0 === this.sx0 ? this.F_M : this.N_M)?.GetScrollItemList())?.forEach(t =>
        {
            t.PlayStartSequence()
        })
    }
    Og()
    {
        this.GetExtendToggle(1)?.RootUIComp.SetUIActive(this.OPt.HasTile);
        this.GetExtendToggle(2)?.RootUIComp.SetUIActive(this.OPt.HasEnv);
        this.w0u(this.Q_M(), !1)
    }
    Q_M()
    {
        return !(0 <= this.OPt.FocusEnvIndex && this.OPt.HasEnv) && (0 <= this.OPt.FocusTileIndex && this.OPt.HasTile || this.OPt.HasTile) ? 0 : 1
    }
    W_M(t)
    {
        var i = 0 === this.sx0 ? this.OPt.FocusTileIndex : this.OPt.FocusEnvIndex;
        e = 0 === this.sx0 ? this.F_M : this.N_M;
        s = (0 === this.sx0 ? this.OPt.TileList : this.OPt.EnvList).length;
        !e || i < 0 || s <= i || (s = e.GetScrollItemByIndex(i)?.GetRootItem()) && (t ? e.LateScrollTo(s) : e.ScrollTo(s))
    }
    K_M()
    {
        (0 === this.sx0 ? this.F_M?.GetScrollItemByIndex(this.OPt.FocusTileIndex) : this.N_M?.GetScrollItemByIndex(this.OPt.FocusEnvIndex))?.PlayHighlight()
    }
    G2M()
    {
        var t = (0 === this.sx0 ? this.F_M?.GetScrollItemByIndex(this.OPt.FocusTileIndex) : this.N_M?.GetScrollItemByIndex(this.OPt.FocusEnvIndex))?.GetNavigationItem();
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
