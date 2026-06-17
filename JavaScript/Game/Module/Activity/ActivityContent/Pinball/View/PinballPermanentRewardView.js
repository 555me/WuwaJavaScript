"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballPermanentRewardView = exports.PinballTaskItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    UiAsyncTask_1 = require("../../../../../Ui/Base/UiAsyncTask"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
class PinballTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.T8e = void 0, this.sOn = void 0, this.rOe = () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.g6e = async () => {
                this.sOn && this.sOn.IsUnclaimed && this.sOn.Data?.s5n && this.OnTaskRewardClick &&
                    await this.OnTaskRewardClick(this.sOn.Data.s5n)
            }, this.OnTaskRewardClick = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.g6e]
        ]
    }
    OnStart() {
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.rOe)
    }
    Refresh(e, i, t) {
        this.sOn = e, this.T8e.RefreshByData(e.RewardList), this.GetButton(6)
            .RootUIComp.SetUIActive(e.IsUnclaimed), this.GetItem(7)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(e.IsFinished), this.GetText(5)
            .SetUIActive(e.IsDoing);
        var s = this.GetText(1);
        e.QuestNameTextKey ? LguiUtil_1.LguiUtil.SetLocalTextNew(s, e.QuestNameTextKey) : s.SetText(e
            .QuestName), this.GetText(2)
            .SetUIActive(0 !== e.Target), this.GetText(2)
            .SetText(e.Current + "/" + e.Target)
    }
}
exports.PinballTaskItem = PinballTaskItem;
class PinballPermanentRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.qoh = void 0, this.wNe = e => {
            e === this.CNe.Id && this.Ooh()
        }, this.VOe = () => {
            var e = new PinballTaskItem;
            return e.OnTaskRewardClick = this.u6C, e
        }, this.u6C = e => {
            var i = new UiAsyncTask_1.UiAsyncTask("PinballPermanentRewardView.RequestTaskReward",
        async () => {
                    var e = this.CNe.GetClaimablePermanentTaskIdList();
                    await ActivityControllerHolder_1.ActivityControllerHolder.PinballController
                        .RequestTaskRewardByTaskIds(this.CNe, e), this.Ooh()
                });
            this.RunAsyncTask(i)
        }, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.CNe = this.OpenParam;
        var e = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        e.SetCloseCallBack(this.AMo), e.SetHelpBtnActive(!1), this.qoh = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.VOe), this.Ooh(!0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    Ooh(e = !1) {
        this.qoh.RefreshByData(this.CNe.GetPermanentTaskList(), () => {
            this.GetScrollViewWithScrollbar(1)
                ?.SetScrollProgress(0)
        }, e)
    }
}
exports.PinballPermanentRewardView = PinballPermanentRewardView;
//# sourceMappingURL=PinballPermanentRewardView.js.map
