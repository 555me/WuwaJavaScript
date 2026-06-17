"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballLimitedRewardView = exports.PinballTaskItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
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
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.g6e = () => {
                var i = new UiAsyncTask_1.UiAsyncTask("PinballTaskItem.RequestTaskReward", async () => {
                    await this.Usp()
                });
                this.RunAsyncTask(i)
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
    Refresh(i, e, t) {
        this.sOn = i, this.T8e.RefreshByData(i.RewardList), this.GetButton(6)
            .RootUIComp.SetUIActive(i.IsUnclaimed), this.GetItem(7)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(i.IsFinished), this.GetText(5)
            .SetUIActive(i.IsDoing);
        var s = this.GetText(1);
        i.QuestNameTextKey ? LguiUtil_1.LguiUtil.SetLocalTextNew(s, i.QuestNameTextKey) : s.SetText(i
            .QuestName), this.GetText(2)
            .SetUIActive(0 !== i.Target), this.GetText(2)
            .SetText(i.Current + "/" + i.Target)
    }
    async Usp() {
        this.sOn && this.sOn.IsUnclaimed && this.sOn.Data?.s5n && this.OnTaskRewardClick && await this
            .OnTaskRewardClick(this.sOn.Data.s5n)
    }
}
exports.PinballTaskItem = PinballTaskItem;
class PinballLimitedRewardView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.qoh = void 0, this.wNe = i => {
            i === this.CNe.Id && this.Og()
        }, this.VOe = () => {
            var i = new PinballTaskItem;
            return i.OnTaskRewardClick = this.u6C, i
        }, this.u6C = i => {
            var e = new UiAsyncTask_1.UiAsyncTask("PinballLimitedRewardView.RequestTaskReward",
    async () => {
                var i = this.CNe.GetClaimableTimeLimitTaskIdListWithoutBigReward();
                await ActivityControllerHolder_1.ActivityControllerHolder.PinballController
                    .RequestTaskRewardByTaskIds(this.CNe, i), this.Og()
            });
            this.RunAsyncTask(e)
        }, this.Dsp = () => {
            var i = new UiAsyncTask_1.UiAsyncTask("PinballLimitedRewardView.RequestBigReward", async () => {
                var i = this.CNe.GetTimeLimitTaskList()
                    .find(i => 2 === i.TaskTab);
                i && i.IsUnclaimed && i.Data?.s5n && (await ActivityControllerHolder_1
                    .ActivityControllerHolder.PinballController.RequestTaskReward(this.CNe,
                        i.Data.s5n), this.Og(), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.RefreshCommonActivityRedDot, this.CNe.Id))
            });
            this.RunAsyncTask(i)
        }, this.AMo = () => {
            this.CloseMe()
        }, this.Ijt = () => {
            var i = this.CNe?.GetTitleTipId() ?? 0;
            0 < i && ControllerHolder_1.ControllerHolder.ItemController.OpenTitleTipsByItemId(i)
        }, this.jPp = () => {
            var i = this.$Pp();
            0 < i && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIButtonComponent],
            [10, UE.UISprite],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [9, this.Dsp],
            [3, this.Ijt],
            [13, this.jPp]
        ]
    }
    OnStart() {
        this.CNe = this.OpenParam;
        var i = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        i.SetCloseCallBack(this.AMo), i.SetHelpBtnActive(!1), this.qoh = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.VOe), this.Og(!0)
    }
    async OnBeforeStartAsync() {}
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnTick(i) {
        var e;
        this.CNe && this.CNe.CheckIfInRewardTime() ? (e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "ActivityRemainingTime"), e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(
                this.CNe.EndRewardTime, e), this.GetText(4)
            ?.SetText(e)) : this.CloseMe()
    }
    Og(i = !1) {
        var e = this.CNe.GetTimeLimitTaskList()
            .filter(i => 2 !== i.TaskTab);
        this.qoh.RefreshByData(e, () => {
            this.GetScrollViewWithScrollbar(1)
                ?.SetScrollProgress(0)
        }, i), this.Nqe(), this.xsp(), this.WPp()
    }
    WPp() {
        var i = this.$Pp(),
            e = this.GetTexture(5),
            t = this.GetText(6);
        !(i <= 0) && (i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i)) ? (t?.SetUIActive(
            !0), LguiUtil_1.LguiUtil.SetLocalTextNew(t, i.Name), i.Icon && e ? (e.SetUIActive(!0), this
            .SetTextureByPath(i.Icon, e)) : e?.SetUIActive(!1)) : (e?.SetUIActive(!1), t?.SetUIActive(!1))
    }
    $Pp() {
        var i = ((this.CNe?.GetTimeLimitTaskList()
                    .find(i => 2 === i.TaskTab))
                ?.RewardList?.[0])
            ?.[0]?.ItemId;
        return i && 0 < i ? i : 0
    }
    xsp() {
        var i, e = this.CNe.GetTimeLimitTaskList()
            .find(i => 2 === i.TaskTab),
            t = this.GetItem(12),
            s = this.GetText(11);
        e ? (i = this.GetText(7), e.QuestNameTextKey ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, e
            .QuestNameTextKey) : i?.SetText(e.QuestName), i = this.GetButton(9), t?.SetUIActive(e
            .IsFinished), s?.SetUIActive(e.IsDoing), e.IsDoing && LguiUtil_1.LguiUtil.SetLocalTextNew(s,
            "Pinball_Reward_Limited_bigaward"), i && (e = e.IsUnclaimed && !!e.Data?.s5n, i.RootUIComp
            ?.SetUIActive(e), i.SetSelfInteractive(e))) : (this.GetButton(9)
            ?.RootUIComp?.SetUIActive(!1), t?.SetUIActive(!1), s?.SetUIActive(!1))
    }
    Nqe() {
        var i = this.CNe.GetTimeLimitTaskList()
            .find(i => 2 === i.TaskTab),
            e = i?.Target ?? 0,
            i = i?.Current ?? 0,
            i = 0 < e ? Math.min(i, e) : i,
            i = (this.GetText(8)
                ?.SetText(i + "/" + e), 0 < e ? i / e : 0);
        this.GetSprite(10)
            ?.SetFillAmount(i)
    }
}
exports.PinballLimitedRewardView = PinballLimitedRewardView;
//# sourceMappingURL=PinballLimitedRewardView.js.map
