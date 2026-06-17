"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingLevelDetailView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    GolemCrackById_1 = require("../../../../../Core/Define/ConfigQuery/GolemCrackById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ActivityRewardList_1 = require("../../../Activity/ActivityContent/UniversalComponents/Content/ActivityRewardList"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    GolemHackingGameDefine_1 = require("../GolemHackingGameDefine");
class GolemHackingLevelDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.IsInitShow = !0, this.CaptionItem = void 0, this.EasyItem = void 0, this
            .HardItem = void 0, this.CurLevelId = 0, this.CurLevelConfigId = [], this.IsHardMode = !1, this
            .NeedRefreshAfterPlay = !0, this.SequencePlayer = void 0, this.UNe = void 0, this.emu = () => {
                var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return e.ShowReceivedCallBack = this.XFp, e
            }, this.XFp = e => {
                return ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController
                    .GetActivityData()
                    .GetLevelInfo(this.CurLevelId)
                    .State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished
            }, this.yXu = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData()
                    .CheckIfInOpenTime() ? ActivityControllerHolder_1.ActivityControllerHolder
                    .GolemHackingController.OpenGameplayView(this.CurLevelConfigId, this.G2n, !1, this.Pz0) :
                    ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController
                    .CloseActivityView(new Set, !0)
            }, this.Pz0 = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.IsActivityOpen = !0;
                var e = TimeUtil_1.TimeUtil.GetServerTime(),
                    t = (ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController
                        .ActivityOpenTime = e, ActivityControllerHolder_1.ActivityControllerHolder
                        .GolemHackingController.CacheLevelId = this.CurLevelId, ActivityControllerHolder_1
                        .ActivityControllerHolder.GolemHackingController.CacheHardMode = this.IsHardMode,
                        new LogReportDefine_1.GolemHackingStartEvent);
                t.i_id = this.CurLevelId, t.i_type = this.IsHardMode ? 2 : 1, t.s_trace_id = e.toString();
                e = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData()
                    .GetLevelInfo(this.CurLevelId)
                    .State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished;
                t.i_first_pass = e ? 0 : 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t)
            }, this.v6e = () => {
                var e;
                this.NeedRefreshAfterPlay && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnGolemHackingLevelStateUpdate), this.IsHardMode ? (ActivityControllerHolder_1
                    .ActivityControllerHolder.GolemHackingController.CacheRewardFocus = !0, this
                    .CloseMe()) : (e = this.EasyItem.RefreshState(), this.HardItem.RefreshState(), this
                    .EasyItem.SetSelected(!e), this.HardItem.SetSelected(e), e && this.HardItem
                    .SetFocusGamepad()))
            }, this.EXu = (e, t) => {
                this.IsHardMode = t;
                var i = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController
                    .GetActivityData()
                    .GetLevelInfo(e),
                    i = (this.NeedRefreshAfterPlay = i.State === Protocol_1.Aki.Protocol.bRp
                        .Proto_GolemCrackUnlocked, i.State === Protocol_1.Aki.Protocol.bRp
                        .Proto_GolemCrackLocked),
                    i = (this.GetButton(8)
                        ?.RootUIComp.SetUIActive(!i), this.GetItem(9)
                        ?.SetUIActive(i), this.CurLevelId = e, GolemCrackById_1.configGolemCrackById.GetConfig(
                            e)),
                    o = (this.CurLevelConfigId = i.ConfigIds, 10 <= e ? "" + e : "0" + e),
                    o = (this.GetText(3)
                        ?.SetText(o), this.GetText(4)
                        ?.ShowTextNew(i.Title), this.GetText(6)
                        ?.ShowTextNew(i.Desc), this.GetText(5)
                        ?.SetUIActive(!0), t ? "PrefabTextItem_3863107273_Text" :
                        "PrefabTextItem_126203885_Text"),
                    t = (this.GetText(5)
                        ?.ShowTextNew(o), (this.EasyItem.LevelId !== e ? this.EasyItem : this.HardItem)
                        .SetSelected(!1), ConfigManager_1.ConfigManager.RewardConfig
                        .GetDropPackagePreviewItemList(i.DropId)),
                    o = (this.UNe.RefreshItemLayout(t), ActivityControllerHolder_1.ActivityControllerHolder
                        .GolemHackingController.GetActivityData());
                this.GetItem(10)
                    ?.SetUIActive(o.CheckLevelRedDot(e)), this.DoAnimLogic()
            }, this.G2n = e => {
                ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.IsActivityOpen = !1,
                    ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData()
                    .CheckIfInOpenTime() && e && ActivityControllerHolder_1.ActivityControllerHolder
                    .GolemHackingController.RequestGolemCrackUpdate(this.CurLevelId)
            }, this.g3e = e => {
                ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.CloseActivityView(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.yXu]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            t = (this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem
                .SetCloseCallBack(() => {
                    this.CloseMe()
                }), this.CaptionItem.SetHelpCallBack(() => {
                    ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(GolemHackingGameDefine_1
                        .GOLEM_HACKING_HELP_ID)
                }), []),
            i = (this.EasyItem = new GolemHackingLevelDetailToggle(e.LevelGroup[0]), this.EasyItem
                .OnClickedCallback = this.EXu, t.push(this.EasyItem.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), this.HardItem = new GolemHackingLevelDetailToggleHard(e.LevelGroup[1]), this
                .HardItem.OnClickedCallback = this.EXu, t.push(this.HardItem.CreateThenShowByActorAsync(this
                    .GetItem(2)
                    .GetOwner())), this.GetItem(7)),
            i = (this.UNe = new ActivityRewardList_1.ActivityRewardList, t.push(this.UNe
                    .CreateThenShowByActorAsync(i.GetOwner())), this.UNe.InitGridLayout(this.emu), await Promise
                .all(t), this.UNe.SetTitleByTextId("CollectActivity_reward"), this.SequencePlayer =
                new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), ActivityControllerHolder_1
                .ActivityControllerHolder.GolemHackingController.GetActivityData()
                .GetLevelInfo(e.LevelGroup[1]));
        this.NeedRefreshAfterPlay = i.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackUnlocked
    }
    OnBeforeShow() {
        var e = this.EasyItem.RefreshState();
        this.HardItem.RefreshState(), this.NeedRefreshAfterPlay ? (this.EasyItem.SetSelected(!e), this.HardItem
                .SetSelected(e), e && this.HardItem.SetFocusGamepad()) : this.IsInitShow && (this.IsInitShow = !
                1, this.EasyItem.SetSelected(!0), this.HardItem.SetSelected(!1)), 0 !== this.CurLevelId && this
            .EXu(this.CurLevelId, this.IsHardMode)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCloseRewardView, this.v6e), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCloseRewardView, this.v6e), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    DoAnimLogic() {
        this.SequencePlayer?.IsPlayingSequence("Switch_ToRed") && this.SequencePlayer?.StopSequenceByKey(
                "Switch_ToRed"), this.SequencePlayer?.IsPlayingSequence("Switch_ToBlue") && this.SequencePlayer
            ?.StopSequenceByKey("Switch_ToBlue");
        var e = this.IsHardMode ? "Switch_ToRed" : "Switch_ToBlue";
        this.SequencePlayer?.PlayOrReplaySequenceByName(e)
    }
}
exports.GolemHackingLevelDetailView = GolemHackingLevelDetailView;
class GolemHackingLevelDetailToggle extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.LevelId = e, this.OnClickedCallback = void 0, this.IsHard = !1, this.Yai = e => {
            1 === e && this.OnClickedCallback && this.OnClickedCallback(this.LevelId, this.IsHard)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            ?.OnStateChange.Add(this.Yai)
    }
    OnBeforeDestroy() {
        this.GetExtendToggle(0)
            ?.CanExecuteChange.Unbind(), this.GetExtendToggle(0)
            ?.OnStateChange.Clear()
    }
    SetSelected(e) {
        this.GetExtendToggle(0)
            ?.SetToggleState(e ? 1 : 0, !0)
    }
    SetFocusGamepad() {
        const e = this.GetExtendToggle(0)
            .RootUIComp;
        Info_1.Info.IsInGamepad() && TimerSystem_1.TimerSystem.Next(() => {
            ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e, !
                0)
        })
    }
    RefreshState(e = 0) {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData(),
            t = (this.GetItem(2)
                ?.SetUIActive(t.CheckLevelRedDot(this.LevelId)), t.GetLevelInfo(this.LevelId)),
            t = t.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished;
        return this.GetItem(1)
            ?.SetUIActive(t), t
    }
}
class GolemHackingLevelDetailToggleHard extends GolemHackingLevelDetailToggle {
    constructor() {
        super(...arguments), this.IsHard = !0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    RefreshState(e = 0) {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData(),
            t = (this.GetItem(3)
                ?.SetUIActive(t.CheckLevelRedDot(this.LevelId)), t.GetLevelInfo(this.LevelId)),
            i = t.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished,
            t = t.State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackLocked;
        return this.GetItem(1)
            ?.SetUIActive(i), this.GetItem(2)
            ?.SetUIActive(t), i
    }
}
//# sourceMappingURL=GolemHackingLevelDetailView.js.map
