"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LineCrossDetailView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    LineCrossClawItem_1 = require("./LineCrossClawItem");
class LineCrossDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.bid = [], this.lqe = void 0, this.Rid = void 0, this.H3e = void 0, this.wid =
            void 0, this.YP = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.LineCrossActivityController
                    ?.RequestStartChallenge(this.Rid.LineCrossActivityData.Id, this.Rid.GetCurrentChallengeId())
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.Rid = this.OpenParam, this.Rid.RegisterView(this), this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [9, this.YP]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .AMo), this.lqe.SetTitle(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "LineCrossDetailTitle") ?? ""), this.lqe.SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this
                .AMo);
        var i = new Array,
            e = (this.H3e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7),
                () => {
                    var i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                    return i.ShowReceivedCallBack = i => this.Rid.GetCurrentChallengeFinishRewardState(), i
                }), new DifficultLineCrossItem),
            e = (i.push(e.CreateByActorAsync(this.GetItem(1)
                .GetOwner())), this.bid.push(e), new DifficultLineCrossItem),
            e = (i.push(e.CreateByActorAsync(this.GetItem(2)
                .GetOwner())), this.bid.push(e), new DifficultLineCrossItem);
        i.push(e.CreateByActorAsync(this.GetItem(3)
            .GetOwner())), this.bid.push(e), this.wid = new LineCrossClawItem_1.LineCrossClawItem, i.push(
            this.wid.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner())), await Promise.all(i)
    }
    RefreshRewardLayout(i) {
        this.H3e.RefreshByData(i)
    }
    OnBeforeShow() {
        this.Rid.OnShowView()
    }
    ShowDescText(i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), i)
    }
    RefreshTitleText(i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i)
    }
    RefreshDifficultDescText(i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), i)
    }
    RefreshNumText(i) {
        this.GetText(4)
            .SetText(i.toString())
    }
    RefreshDifficultItem(e, t) {
        for (let i = 0; i < this.bid.length; i++) {
            var s = this.bid[i];
            i < e.length ? (s.SetModel(this.Rid), s.Refresh(e[i], t), s.Show()) : s.Hide()
        }
    }
    RefreshDifficultItemSelection(i) {
        for (const e of this.bid) e.RefreshToggle(i)
    }
    RefreshMiddleByChallengeState(i, e) {
        this.wid.Refresh(i, e)
    }
    PlaySwitchSequence() {
        this.PlaySequence("Switch")
    }
}
exports.LineCrossDetailView = LineCrossDetailView;
class DifficultLineCrossItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Rid = void 0, this.Pe = void 0, this.gke = () => {
            return !this.Rid?.GetChallengeLockState(this.Pe) || (ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("LineCross_Locked"), !1)
        }, this.kqe = () => {
            this.Rid?.OnSelectChallenge(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {}
    SetModel(i) {
        this.Rid = i
    }
    Refresh(i, e) {
        this.Pe = i;
        var t = this.Rid?.GetChallengeTitleId(i),
            t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t), this.RefreshToggle(e),
                RedDotController_1.RedDotController.UnBindGivenUi("LineCrossChallengeRedDot", this.GetItem(3),
                    i), RedDotController_1.RedDotController.BindRedDot("LineCrossChallengeRedDot", this.GetItem(
                    3), void 0, i), this.Rid?.GetChallengeFinishState(i));
        this.GetItem(2)
            ?.SetUIActive(!!t)
    }
    RefreshToggle(i) {
        var e = this.Rid?.GetChallengeLockState(this.Pe),
            i = (this.GetExtendToggle(0)
                .CanExecuteChange.Unbind(), this.Pe === i),
            e = e ? 2 : i ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(e, !1), this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.gke)
    }
}
//# sourceMappingURL=LineCrossDetailView.js.map
