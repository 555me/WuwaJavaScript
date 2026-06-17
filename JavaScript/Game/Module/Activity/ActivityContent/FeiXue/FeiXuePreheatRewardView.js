"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeiXuePreheatTaskItem = exports.FeiXuePreheatRewardView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
class FeiXuePreheatRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.qoh = void 0, this.wNe = e => {
            e === this.CNe.Id && this.Ooh()
        }, this.VOe = () => {
            var e = new FeiXuePreheatTaskItem;
            return e.OnRewardBtnClick = this.g6e, e
        }, this.g6e = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityFeiXuePreheatController
                .RequestTaskReward(this.CNe.Id)
        }, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        this.CNe = this.OpenParam, new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0))
            .SetCloseCallBack(this.AMo), this.qoh = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(1), this.VOe), this.Ooh(!0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnTick(e) {
        var t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"),
            t = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CNe.EndShowTime, t);
        this.GetText(3)
            ?.SetText(t)
    }
    Ooh(e = !1) {
        this.qoh.RefreshByData(this.CNe.GetTaskDataSortList(), () => {
            this.GetScrollViewWithScrollbar(1)
                ?.SetScrollProgress(0)
        }, e)
    }
}
exports.FeiXuePreheatRewardView = FeiXuePreheatRewardView;
class FeiXuePreheatTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.T8e = void 0, this.sOn = void 0, this.rOe = () => {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = e => this.sOn.IsFinished, e
        }, this.OnRewardBtnClick = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.OnRewardBtnClick]
        ]
    }
    OnStart() {
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4), this.rOe)
    }
    Refresh(e, t, i) {
        this.sOn = e, this.T8e.RefreshByData(e.RewardList, () => {
                this.T8e.ScrollToLeft(0)
            }), this.GetButton(6)
            .RootUIComp.SetUIActive(e.IsUnclaimed), this.GetItem(5)
            .SetUIActive(e.IsUnclaimed), this.GetSprite(1)
            .SetUIActive(e.IsFinished), this.GetText(0)
            .SetUIActive(e.IsLock || e.IsDoing), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e
                .QuestDesc), this.GetText(7)
            .SetUIActive(0 !== e.Target), this.GetText(7)
            .SetText(e.Current + "/" + e.Target), this.GetItem(2)
            .SetUIActive(e.IsFinished)
    }
}
exports.FeiXuePreheatTaskItem = FeiXuePreheatTaskItem;
//# sourceMappingURL=FeiXuePreheatRewardView.js.map
