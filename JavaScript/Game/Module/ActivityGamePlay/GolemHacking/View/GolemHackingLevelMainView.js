"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingLevelMainView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    GolemHackingGameDefine_1 = require("../GolemHackingGameDefine"),
    GolemHackingLevelGroupTab_1 = require("./Item/GolemHackingLevelGroupTab");
class GolemHackingLevelMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CaptionItem = void 0, this.LevelLayout = void 0, this.ActivityData = void 0,
            this.CurSelected = -1, this.HasFirstInit = !1, this.J2i = () => {
                this.CloseMe()
            }, this.oft = (e, i) => {
                var [t] = this.ActivityData.GetGroupState(e.Group);
                0 === t ? this.ActivityData.GetGroupLockTips(e.Group) : (this.CurSelected = i, UiManager_1
                    .UiManager.OpenView("GolemHackingLevelDetailView", e))
            }, this.QPp = () => {
                var e = new GolemHackingLevelGroupTab_1.GolemHackingLevelGroupTab;
                return e.OnClickedCallback = this.oft, e
            }, this.g3e = e => {
                ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.CloseActivityView(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnStart() {
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem
            .SetCloseCallBack(this.J2i), this.CaptionItem.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(GolemHackingGameDefine_1
                    .GOLEM_HACKING_HELP_ID)
            }), this.LevelLayout = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(3), this.QPp), this.ActivityData = ActivityControllerHolder_1
            .ActivityControllerHolder.GolemHackingController.GetActivityData(), this.RefreshCurSelected()
    }
    RefreshCurSelected() {
        var i = this.ActivityData.GetLevelGroupList();
        for (let e = i.length - 1; 0 <= e; e--) {
            var t = i[e],
                [t] = this.ActivityData.GetGroupState(t.Group);
            if (1 === t) {
                this.CurSelected = e;
                break
            }
        } - 1 === this.CurSelected && (this.CurSelected = i.length - 1)
    }
    OnBeforeShow() {
        var [e, i] = this.ActivityData.GetGroupProgressState(), e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(2), "IntrusionProtocolActivity_Progress", e, i), this.LevelLayout
            .GetScrollItemList()
            .length), i = this.ActivityData.GetLevelGroupList();
        e !== i.length && 0 < e && (this.CurSelected = i.length - 1, this.HasFirstInit = !1), this.LevelLayout
            .RefreshByData(i, () => {
                var e = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController
                    .CacheRewardFocus;
                this.HasFirstInit && !e || (e && (this.RefreshCurSelected(), ActivityControllerHolder_1
                        .ActivityControllerHolder.GolemHackingController.CacheRewardFocus = !1),
                    TimerSystem_1.TimerSystem.Next(() => {
                        this.OnLateUpdate()
                    }))
            }, !0)
    }
    OnTick(e) {
        for (const i of this.LevelLayout.GetScrollItemList()) i.OnTick()
    }
    OnLateUpdate() {
        this.GetScrollViewWithScrollbar(3)
            .OnLateUpdate.Bind(() => {
                this.HasFirstInit = !0, TimerSystem_1.TimerSystem.Next(() => {
                        var e = this.ActivityData.GetLevelGroupList(),
                            e = this.CurSelected + 2 < e.length ? this.CurSelected + 2 : e.length - 1,
                            e = this.LevelLayout.GetItemByIndex(e);
                        e && (this.LevelLayout.ScrollTo(e, !0), Info_1.Info.IsInGamepad()) && (e = this
                            .LevelLayout.GetItemByIndex(this.CurSelected), ControllerHolder_1
                            .ControllerHolder.UiNavigationNewController
                            .SetNavigationFocusForViewByRootItem(e, "Group1", !0))
                    }), this.GetScrollViewWithScrollbar(3)
                    .OnLateUpdate.Unbind()
            })
    }
}
exports.GolemHackingLevelMainView = GolemHackingLevelMainView;
//# sourceMappingURL=GolemHackingLevelMainView.js.map
