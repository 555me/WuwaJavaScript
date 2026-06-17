"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LongShanView = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    LongShanStageById_1 = require("../../../../../Core/Define/ConfigQuery/LongShanStageById"),
    LongShanTaskById_1 = require("../../../../../Core/Define/ConfigQuery/LongShanTaskById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    PageDot_1 = require("../../../Common/PageDot"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    HelpController_1 = require("../../../Help/HelpController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityLongShanController_1 = require("./ActivityLongShanController"),
    LongShanTaskItem_1 = require("./LongShanTaskItem");
class LongShanView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.GOe = void 0, this.NOe = 0, this.lqe = void 0,
            this.tPe = void 0, this.OOe = void 0, this.kOe = () => {
                var e, i;
                this.ActivityBaseData.CheckIfInOpenTime ? (i = TimeUtil_1.TimeUtil.GetServerTime(), i = Math
                    .max(this.ActivityBaseData.EndOpenTime - i, 1), e = this.FOe(i), i = TimeUtil_1.TimeUtil
                    .GetCountDownDataFormat2(i, e[0], e[1])
                    .CountDownText ?? "", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8),
                        "ActivityRemainingTime", i)) : this.CloseMe()
            }, this.VOe = () => new LongShanTaskItem_1.LongShanTaskItem, this.HOe = () => new PageDot_1.PageDot,
            this.jOe = (e, i) => {
                var t, s;
                return e.mMs !== i.mMs ? e.mMs ? 1 : -1 : e.dMs !== i.dMs ? e.dMs ? -1 : 1 : (t =
                    LongShanTaskById_1.configLongShanTaskById.GetConfig(e.s5n)
                    .SortId) !== (s = LongShanTaskById_1.configLongShanTaskById.GetConfig(i.s5n)
                    .SortId) ? t - s : e.s5n - i.s5n
            }, this.WOe = () => {
                var e = this.ActivityBaseData.StageIds[this.NOe],
                    i = this.ActivityBaseData.GetProgress(e),
                    i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                            "LongShanStage_ProgressPercentage", i), this.ActivityBaseData.GetStageInfoById(e)
                        .cMs);
                i.sort(this.jOe), this.OOe?.RefreshByData(i, void 0, !0)
            }, this.KOe = () => {
                this.RefreshView(this.NOe - 1)
            }, this.QOe = () => {
                var e = this.ActivityBaseData.StageIds[this.NOe + 1];
                this.ActivityBaseData.GetStageInfoById(e) ? this.RefreshView(this.NOe + 1) :
                    ActivityLongShanController_1.ActivityLongShanController.ShowUnlockTip(e)
            }, this.XOe = () => {
                var e = this.ActivityBaseData.GetHelpId();
                HelpController_1.HelpController.OpenHelpById(e)
            }, this.$Oe = () => {
                this.CloseMe()
            }, this.g3e = e => {
                var i;
                e.has(this.ActivityBaseData.Id) && (e = () => {
                        this.CloseMe()
                    }, (i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(115))
                    .FunctionMap.set(1, e), i.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(i))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIText],
            [9, UE.UITexture]
        ], this.BtnBindInfo = [
            [5, this.KOe],
            [6, this.QOe]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LongShanUpdate, this.WOe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LongShanUpdate, this.WOe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    async OnBeforeStartAsync() {
        var [e, i] = this.OpenParam;
        e && i && (this.ActivityBaseData = e, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(
                0)), this.lqe.SetHelpCallBack(this.XOe), this.lqe.SetCloseCallBack(this.$Oe), this.lqe
            .SetTitle(this.ActivityBaseData.GetTitle()), e = this.ActivityBaseData.StageIds, this.NOe = e
            .indexOf(i), this.tPe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), this
            .HOe), await this.tPe.RefreshByDataAsync(e), this.OOe = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(4), this.VOe))
    }
    OnBeforeShow() {
        this.GOe = TimerSystem_1.GameplayTimerSystem.Forever(this.kOe, TimeUtil_1.TimeUtil.InverseMillisecond),
            this.RefreshView(this.NOe), this.kOe()
    }
    OnBeforeHide() {
        TimerSystem_1.GameplayTimerSystem.Has(this.GOe) && (TimerSystem_1.GameplayTimerSystem.Remove(this.GOe),
            this.GOe = void 0)
    }
    FOe(e) {
        return e > CommonDefine_1.SECOND_PER_DAY ? [3, 2] : e > CommonDefine_1.SECOND_PER_HOUR ? [2, 1] : e >
            CommonDefine_1.SECOND_PER_MINUTE ? [1, 0] : [0, 0]
    }
    RefreshView(e) {
        this.tPe.GetLayoutItemByIndex(this.NOe)
            .UpdateShow(!1), this.NOe = e, this.tPe.GetLayoutItemByIndex(this.NOe)
            .UpdateShow(!0);
        e = this.ActivityBaseData.StageIds[this.NOe], this.ActivityBaseData.SaveNewStageFlag(e), e =
            LongShanStageById_1.configLongShanStageById.GetConfig(e);
        this.SetTextureByPath(e.Picture, this.GetTexture(9)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                1), e.TitleDetail), this.WOe(), this.GetButton(5)
            .RootUIComp.SetUIActive(0 < this.NOe), this.GetButton(6)
            .RootUIComp.SetUIActive(this.NOe < this.ActivityBaseData.StageIds.length - 1)
    }
}
exports.LongShanView = LongShanView;
//# sourceMappingURL=LongShanView.js.map
