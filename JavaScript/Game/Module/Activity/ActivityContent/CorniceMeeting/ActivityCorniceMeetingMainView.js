"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityCorniceMeetingMainView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    HelpController_1 = require("../../../Help/HelpController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    WorldMapController_1 = require("../../../WorldMap/WorldMapController"),
    ActivityCorniceMeetingController_1 = require("./ActivityCorniceMeetingController"),
    ActivityCorniceMeetingRewardItem_1 = require("./ActivityCorniceMeetingRewardItem"),
    ActivityCorniceMeetingTabItem_1 = require("./ActivityCorniceMeetingTabItem");
class ActivityCorniceMeetingMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.m3e = void 0, this.F6a = void 0, this.H3e = void 0, this
            .GOe = void 0, this.LHa = [], this.V6a = () => {
                var e = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController
                    .GetCurrentActivityData();
                e.GetIsShow(e.CurrentSelectLevelPlayId) && (e = e.GetLevelEntryData(e
                    .CurrentSelectLevelPlayId)) && (e = {
                        MarkId: e.GetMarkId(),
                        MarkType: 24,
                        OpenFogId: 0
                    }, WorldMapController_1.WorldMapController.OpenView(2, !1, e))
            }, this.VKi = () => {
                var e = this.F6a.GetSelectedGridIndex();
                this.F6a.RefreshGridProxy(e)
            }, this.g3e = e => {
                var i;
                e.has(ActivityCorniceMeetingController_1.ActivityCorniceMeetingController.ActivityId) && (e =
                () => {
                        this.CloseMe()
                    }, (i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(115))
                    .FunctionMap.set(1, e), i.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(i))
            }, this.H6a = e => {
                var i = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController
                    .GetCurrentActivityData();
                i.CurrentSelectLevelPlayId = e, this.m3e = i.GetLevelEntryData(e), this.j6a(), this.S3e(), this
                    .W6a(), this.y3e(), this.PlaySequenceAsync("Switch", !0)
            }, this.f3e = () => {
                var e = new ActivityCorniceMeetingTabItem_1.ActivityCorniceMeetingTabItem;
                return this.LHa.push(e), e
            }, this.VOe = () => {
                return new ActivityCorniceMeetingRewardItem_1.ActivityCorniceMeetingRewardItem
            }, this.Awe = () => {
                this.CloseMe()
            }, this.D3e = () => {
                var e = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController
                    .GetCurrentActivityData()
                    .GetHelpId();
                HelpController_1.HelpController.OpenHelpById(e)
            }, this.R3e = !1, this.kOe = () => {
                this.y3e();
                var e, i = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController
                    .GetCurrentActivityData();
                i && ((i = i.GetIsShow(i.CurrentSelectLevelPlayId)) && this.R3e !== i && (e = this.F6a
                        .GetSelectedGridIndex(), this.F6a.RefreshGridProxy(e), this.W6a(), this.S3e()), this
                    .R3e = i)
            }, this.j5c = () => {
                var i = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController
                    .GetCurrentActivityData(),
                    t = new Map,
                    r = this.LHa[this.F6a.GetSelectedGridIndex()].LevelPlayId,
                    e = i.GetLevelEntryData(r);
                if (e) {
                    var n = e.GetRewardList();
                    for (let e = 0; e < n.length; e++) 1 === i.GetRewardState(r, e) && (t.has(r) ? t.get(r)
                        .push(e) : t.set(r, [e]));
                    ActivityCorniceMeetingController_1.ActivityCorniceMeetingController
                        .MultiCorniceMeetingRewardRequest(i.Id, t, () => {
                            this.j6a(), this.Eua()
                        })
                }
            }, this.Eua = () => {
                const e = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController
                    .GetCurrentActivityData();
                var i = e.GetLevelPlayIdList();
                this.F6a.BindOnScrollValueChanged(e => {
                    let i = !1,
                        t = !1;
                    for (let e = 0; e < this.LHa.length; e++) {
                        var r = this.LHa[e];
                        r && (r = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController
                                .GetCurrentActivityData()
                                .GetLevelEntryData(r.LevelPlayId)) && (r.GetRedDot() && e < this.F6a
                                .GetDisplayGridStartIndex() && (i = !0), r.GetRedDot()) && e > this.F6a
                            .GetDisplayGridEndIndex() && (t = !0)
                    }
                    this.GetItem(10)
                        .SetUIActive(i), this.GetItem(11)
                        .SetUIActive(t)
                }), this.F6a.RefreshByData(i, !1, () => {
                    this.F6a?.SelectGridProxy(e.GetSelectLevelPlayIdIndex())
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIVerticalLayout],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.V6a]
        ]
    }
    OnStart() {
        var e = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController.GetCurrentActivityData();
        this.m3e = e.GetLevelEntryData(e.GetDefaultSelectLevelPlayId()), this.H3e = new GenericLayout_1
            .GenericLayout(this.GetVerticalLayout(4), this.VOe), this.F6a = new LoopScrollView_1.LoopScrollView(
                this.GetLoopScrollViewComponent(1), this.GetItem(2)
                .GetOwner(), this.f3e), this.U3e(), this.GOe = TimerSystem_1.GameplayTimerSystem.Forever(this
                .kOe, 1e3)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
            ActivityCorniceMeetingController_1.ActivityCorniceMeetingController.GetCurrentActivityData()
            .Id)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnClickActivityCorniceMeetingTab, this.H6a),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RefreshCorniceMeetingRedDot, this.VKi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnClickActivityCorniceMeetingTab, this.H6a),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RefreshCorniceMeetingRedDot, this.VKi)
    }
    OnBeforeShow() {
        this.Eua(), this.j6a(), this.S3e(), this.W6a()
    }
    OnBeforeDestroy() {
        void 0 !== this.GOe && (TimerSystem_1.GameplayTimerSystem.Remove(this.GOe), this.GOe = void 0),
            RedDotController_1.RedDotController.UnBindRedDot("ActivityCorniceMeeting"), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                ActivityCorniceMeetingController_1.ActivityCorniceMeetingController.GetCurrentActivityData()
                .Id)
    }
    U3e() {
        var e = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController.GetCurrentActivityData();
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .Awe), this.lqe.SetHelpCallBack(this.D3e), this.lqe.SetTitle(e.GetTitle())
    }
    y3e() {
        var e = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController.GetCurrentActivityData();
        e.GetIsShow(e.CurrentSelectLevelPlayId) || (e = e.GetLevelEntryData(e.CurrentSelectLevelPlayId), e =
            this.x3e(e.UnlockTime / 1e3, "ActiveToOpenTime"), this.GetText(8)
            .SetText(e))
    }
    x3e(e, i) {
        var t = TimeUtil_1.TimeUtil.GetServerTime(),
            e = Number(e) - t,
            t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(e),
            e = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(i);
        let r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e);
        return r = r.replace("{0}", t.CountDownText)
    }
    j6a() {
        var e = this.m3e.GetRewardList()
            .map(e => ({
                RewardId: e,
                OnClickFinishBtnCb: this.j5c
            }));
        this.H3e.RefreshByData(e)
    }
    S3e() {
        var e = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController.GetCurrentActivityData(),
            e = e.GetIsShow(e.CurrentSelectLevelPlayId);
        this.GetVerticalLayout(4)
            ?.RootUIComp.SetUIActive(e), this.GetItem(3)
            .SetUIActive(!e), this.GetButton(7)
            ?.RootUIComp.SetUIActive(e)
    }
    W6a() {
        var e, i, t = ActivityCorniceMeetingController_1.ActivityCorniceMeetingController
            .GetCurrentActivityData(),
            t = t.GetLevelEntryData(t.CurrentSelectLevelPlayId),
            r = TimeUtil_1.TimeUtil.GetTimeString(t.RemainTime);
        0 === t?.MaxScore ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                "ActivityCorniceMeetingScoreNoRecord") : (e = t.MaxScore, i = t?.GetMaxScoreConfig() ?? 0,
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "Text_ItemCost_Text", (i < e ? i : e)
                    .toString(), i)), this.GetItem(9)
            .SetUIActive(t.IsAllFinished()), this.GetText(6)
            .SetText(r), this.GetItem(12)
            .SetUIActive(t.IsUnlock())
    }
}
exports.ActivityCorniceMeetingMainView = ActivityCorniceMeetingMainView;
//# sourceMappingURL=ActivityCorniceMeetingMainView.js.map
