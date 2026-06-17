"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchLimitRewardView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchMilestoneItem_1 = require("./Item/FloroRanchMilestoneItem"),
    FloroRanchTaskItem_1 = require("./Item/FloroRanchTaskItem"),
    FloroRanchTaskTabItem_1 = require("./Item/FloroRanchTaskTabItem");
class FloroRanchLimitRewardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.jEu = 1, this.B7t = void 0, this.qoh = void 0, this.TDe =
            void 0, this.hfl = void 0, this.dx_ = () => {
                var e = this.CNe.GetFloroRanchMilestoneDataList(),
                    t = this.CNe.GetMilestoneItemCount();
                this.hfl.RefreshProgressItem(t, e)
            }, this.JSi = e => {
                this.CNe.Id === e && (this.B7t.RefreshWithoutDataSync(), this.Ooh(), this.dx_())
            }, this.HEu = (e, t) => {
                this.B7t.SelectGridProxy(e), this.jEu = t, this.Ooh()
            }, this.W9u = () => {
                var e = this.CNe.GetFloroRanchReceivableTaskIds(!0, this.jEu);
                FloroRanchController_1.FloroRanchController.RequestTaskReward(e)
            }, this.mx_ = () => {
                var e = this.CNe.GetFloroRanchReceivableMilestoneIds();
                0 < e.length && FloroRanchController_1.FloroRanchController.RequestMilestoneReward(e)
            }, this.Hwn = () => {
                var e = new FloroRanchTaskTabItem_1.FloroRanchTaskTabItem;
                return e.OnToggleCallBack = this.HEu, e
            }, this.VOe = () => {
                var e = new FloroRanchTaskItem_1.FloroRanchTaskItem;
                return e.OnGetBtnClick = this.W9u, e
            }, this.$Eu = () => {
                var e = this.CNe.GetFloroRanchParamConfig()
                    .CardItemId;
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e)
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText]
        ], this.BtnBindInfo = [
            [5, this.$Eu]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        var e = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)),
            e = (e.SetTitle(this.CNe.GetTitle()), e.SetHelpBtnActive(!1), e.SetCloseCallBack(this.AMo), this
                .B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.Hwn), this.qoh =
                new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.VOe),
                []),
            t = (this.hfl = new FloroRanchMilestoneItem_1.FloroRanchMilestoneItem, e.push(this.hfl
                    .CreateByActorAsync(this.GetItem(8)
                        .GetOwner())), this.hfl.OnClickToGet = this.mx_, this.AddChild(this.hfl), ModelManager_1
                .ModelManager.FloroRanchModel.GetTaskTabList());
        e.push(this.B7t.RefreshByDataAsync(t)), await Promise.all(e), this.Ooh(), this.dx_(), this.B7t
            .SelectGridProxy(0), this.sSt(), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
                this.sSt()
            }, 1e3)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.JSi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.JSi)
    }
    Ooh() {
        var e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData()
            .GetTaskDataByTabType(this.jEu);
        this.qoh.RefreshByData(e, () => {
            this.qoh.ScrollToTop(0)
        }, !0)
    }
    sSt() {
        var e;
        this.CNe.IsInLimitTime() ? (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "ActivityRemainingTime"), e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(
                this.CNe.GetLimitTimeActivityEndTime(), e), this.GetText(9)
            ?.SetText(e)) : (this.TCd(), ControllerHolder_1.ControllerHolder.ActivityController
            .ShowActivityRefreshAndBackToBattleView())
    }
    TCd() {
        this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    OnBeforeDestroy() {
        this.TCd()
    }
}
exports.FloroRanchLimitRewardView = FloroRanchLimitRewardView;
//# sourceMappingURL=FloroRanchLimitRewardView.js.map
