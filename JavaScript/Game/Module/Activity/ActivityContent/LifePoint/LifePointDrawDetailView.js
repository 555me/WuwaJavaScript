"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LifePointDrawDetailItem = exports.LifePointDrawDetailView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
class LifePointDrawDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PPu = void 0, this.lqe = void 0, this.xPu = void 0, this.H3e = void 0, this
            .YP = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.LifePointDrawActivityController
                    ?.RequestStartChallenge(this.PPu.LifePointDrawActivityData.Id, this.PPu
                        .GetCurrentChallengeId())
            }, this.UPu = () => {
                var t = new LifePointDrawDetailItem;
                return t.SetModel(this.PPu), t
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.PPu = this.OpenParam, this.PPu.RegisterView(this), this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem],
            [9, UE.UIButtonComponent],
            [7, UE.UITexture],
            [8, UE.UISprite]
        ], this.BtnBindInfo = [
            [9, this.YP]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetTitle(MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew("Activity_105600001_Title") ?? ""), this.lqe
            .SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this.AMo), this.xPu = new GenericLayout_1
            .GenericLayout(this.GetVerticalLayout(1), this.UPu, this.GetItem(2)
                .GetOwner()), this.H3e = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(5), () => {
                    var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                    return t.ShowReceivedCallBack = t => this.PPu.GetCurrentChallengeFinishRewardState(), t
                }), await Promise.resolve()
    }
    RefreshLayout(t) {
        this.xPu.RefreshByData(t), this.GetVerticalLayout(1)
            .RootUIComp.SetUIActive(1 < t.length)
    }
    RefreshRewardLayout(t) {
        this.H3e.RefreshByData(t)
    }
    OnBeforeShow() {
        this.PPu?.OnShowView()
    }
    ShowRightUpTitle(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t)
    }
    ShowDescText(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t)
    }
    RefreshLevelNumSprite(t) {
        this.SetSpriteByPath(t, this.GetSprite(8), !1)
    }
    RefreshDifficultTexture(t) {
        this.SetTextureByPath(t, this.GetTexture(7))
    }
    PlaySwitchSequence() {
        this.PlaySequence("Switch")
    }
}
exports.LifePointDrawDetailView = LifePointDrawDetailView;
class LifePointDrawDetailItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.PPu = void 0, this.Pe = void 0, this.gke = () => {
            return !this.PPu?.GetChallengeLockState(this.Pe) || (ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("Colorful_Locked"), !1)
        }, this.kqe = () => {
            this.PPu?.OnSelectChallenge(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Unbind(), this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.gke)
    }
    SetModel(t) {
        this.PPu = t
    }
    Refresh(t, i, e) {
        this.Pe = t;
        var r = this.PPu?.CheckChallengeIfSelect(t) ? 1 : 0,
            r = (this.GetExtendToggle(0)
                ?.SetToggleState(r), this.PPu?.GetChallengeLockState(this.Pe)),
            r = (this.GetItem(2)
                ?.SetUIActive(!!r), this.PPu?.GetChallengeFinishState(t)),
            r = (this.GetItem(3)
                ?.SetUIActive(!!r), this.PPu?.GetChallengeTitleId(t));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r), RedDotController_1.RedDotController
            .UnBindGivenUi("LifePointDrawChallengeRedDot", this.GetItem(4), t), RedDotController_1
            .RedDotController.BindRedDot("LifePointDrawChallengeRedDot", this.GetItem(4), void 0, t)
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("LifePointDrawChallengeRedDot", this.GetItem(4), this
            .Pe)
    }
}
exports.LifePointDrawDetailItem = LifePointDrawDetailItem;
//# sourceMappingURL=LifePointDrawDetailView.js.map
