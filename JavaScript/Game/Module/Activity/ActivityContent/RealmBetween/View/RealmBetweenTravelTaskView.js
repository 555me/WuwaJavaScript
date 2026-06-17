"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RealmBetweenTravelTaskView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    UiNavigationNewController_1 = require("../../../../UiNavigation/New/UiNavigationNewController"),
    SyncGridProxyAbstract_1 = require("../../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    MultiTemplateScrollView_1 = require("../../../../Util/ScrollView/MultiTemplateScrollView"),
    ActivitySmallItemGrid_1 = require("../../UniversalComponents/ActivitySmallItemGrid"),
    ActivityRealmBetweenController_1 = require("../ActivityRealmBetweenController");
class RealmBetweenTravelTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.b4c = void 0, this.Otl = void 0, this.MVl = void 0, this.l90 = !1, this
            ._90 = -1, this.u90 = [], this.c90 = void 0, this.d90 = [], this.$pt = void 0, this
            .OnRealmBetweenTaskNavigationNext = () => {
                var t = this.m90(),
                    t = this.g90(t, this._90),
                    t = this.c90.GetProxyByGridIndex(t + 1)
                    ?.GetFirstUiItem();
                t && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(t)
            }, this.OnRealmBetweenTaskRefresh = () => {
                this.f90()
            }, this.TVl = () => {
                var t;
                this.l90 || 0 === this.u90.length || 0 === this.d90.length || (t = this.c90.ScrollView
                    .ContentUIItem.GetAnchorOffsetY(), (t = this.C90(t)) !== this._90 && (this.p90(this._90,
                        !1, !1), this.p90(t, !0, !1), this.v90(t)))
            }, this.pVl = (t, i) => {
                i !== this._90 && this.p90(this._90, !1, !1);
                var e = this.m90(),
                    e = this.g90(e, i);
                this._90 = i, this.c90.ScrollView.StopMovement(), this.c90.ScrollView.ScrollToGridIndex(e, !0)
            }, this.IVl = (t, i) => this._90 === i, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.b4c.LocalConfig.HelpId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIMultiTemplateScrollViewComponent]
        ], this.BtnBindInfo = []
    }
    async OnBeforeStartAsync() {
        this.b4c = this.OpenParam;
        var t = [];
        this.Otl = new PopupCaptionItem_1.PopupCaptionItem, this.Otl.SetHelpCallBack(this.pcr), t.push(this.Otl
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.Otl.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.MVl = new RewardPanel(this.b4c), t.push(this.MVl.CreateByActorAsync(this.GetItem(1)
                .GetOwner())), this.AddChild(this.MVl), this.c90 = new MultiTemplateScrollView_1
            .MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(4)), this.c90.ScrollView
            .OnScrollValueChange.Bind(this.TVl), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem), await Promise.all(t), this.bl()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RealmBetweenTaskRefresh, this
            .OnRealmBetweenTaskRefresh), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .RealmBetweenTaskNavigationNext, this.OnRealmBetweenTaskNavigationNext)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RealmBetweenTaskRefresh, this
            .OnRealmBetweenTaskRefresh), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .RealmBetweenTaskNavigationNext, this.OnRealmBetweenTaskNavigationNext)
    }
    async y90(i) {
        var e = this.GetItem(3),
            s = this.GetScrollView(2)
            .ContentUIItem,
            r = (0 === this.u90.length && e.SetUIActive(!1), []);
        for (let t = this.u90.length; t < i.length; t++) {
            var h = LguiUtil_1.LguiUtil.CopyItem(e, s),
                a = new RealmBetweenTabItem(this.b4c);
            a.BindSelectedCallBack(this.pVl), a.BindIsSelectedOn(this.IVl), this.u90.push(a), r.push(a.Init(h))
        }
        await Promise.all(r);
        for (let t = 0; t < this.u90.length; t++) {
            var n = t < i.length;
            this.u90[t].GetRootItem()
                .SetUIActive(n)
        }
    }
    async f90() {
        this.MVl?.Refresh();
        var i = this.m90();
        await this.y90(i);
        for (let t = 0; t < i.length; t++) this.u90[t].Update(i[t], t);
        var t = this.S90(i);
        this.c90.RefreshByData(new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(t))
    }
    async bl() {
        this.l90 = !0;
        var i = this.m90(),
            t = this.M90(),
            e = t ?? 0,
            s = this.S90(i);
        await this.y90(i);
        for (let t = 0; t < i.length; t++) this.u90[t].Update(i[t], t);
        var r = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(s);
        this.c90.RefreshByData(r), this.E90(s), this.I90(s), this.p90(e, !0, !0), this.v90(e), void 0 !== t && (
            r = this.g90(i, e), (this.c90?.GetProxyByGridIndex(r))
            ?.PlayUnlockAnim()), this.l90 = !1
    }
    S90(t) {
        var i = [];
        for (const e of t)
            if (i.push(new AreaTitleGridData(e, this.b4c)), e.IsUnlock)
                for (const s of this.b4c.GetAreaTaskDataList(e.AreaId)) i.push(new AreaTaskGridData(s, e, this
                    .b4c));
        return i
    }
    g90(t, i) {
        let e = i;
        var s = this.S90(t);
        for (let t = 0; t < s.length; t++)
            if (0 === s[t].GetTemplateIndex() && --e < 0) return t;
        return 0
    }
    E90(i) {
        this.d90.length = 0;
        var e = this.c90.ScrollView;
        let s = 0;
        for (let t = 0; t < i.length; t++) 0 === i[t].GetTemplateIndex() && this.d90.push(s), s += e
            .GetLineHeightWhenVertical(t)
    }
    I90(i) {
        var t, e = this.c90.ScrollView,
            s = e.RootUIComp.GetHeight();
        let r = 0;
        for (let t = 0; t < i.length; t++) {
            var h = e.GetLineHeightWhenVertical(t);
            r = 0 < t && 0 === i[t].GetTemplateIndex() ? h : r + h
        }
        r < s && ((t = e.GetContentPadding())
            .Bottom = s - r, e.SetContentPadding(t))
    }
    m90() {
        var t = this.b4c.GetAllAreaData()
            .filter(t => 0 < t.TravelTaskIdSet.size);
        return t.sort((t, i) => t.AreaId - i.AreaId), t
    }
    p90(t, i, e) {
        this._90 = t, this.u90[t]?.SetSelected(i, e)
    }
    M90() {
        var i = this.m90();
        for (let t = 0; t < i.length; t++)
            if (this.b4c.GetAreaNewUnlockState(i[t].AreaId)) return t
    }
    C90(t) {
        let i = 0,
            e = this.d90.length - 1;
        for (; i < e;) {
            var s = i + e + 1 >>> 1;
            this.d90[s] <= t ? i = s : e = s - 1
        }
        return i
    }
    v90(t) {
        var i, e, s, r, h = this.GetScrollView(2),
            t = this.u90[t]?.GetRootItem();
        t && (i = h.RootUIComp.Height, e = h.ContentUIItem.GetHeight(), (e = Math.max(0, e - i)) <= 0 || (t = (
                s = -t.GetAnchorOffsetY()) + t.GetHeight(), (r = h.ContentUIItem.GetAnchorOffsetY()) <=
            s && t <= r + i) || h.SetScrollProgress(Math.max(0, Math.min(1, (s < r ? s : t - i) / e))))
    }
    async PlayStartSequence() {
        this.bl(), await this.$pt.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise, !0)
    }
    async PlayCloseSequence() {
        await this.$pt.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise, !0)
    }
}
exports.RealmBetweenTravelTaskView = RealmBetweenTravelTaskView;
class RewardPanel extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.ActivityBaseData = t, this.gOe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIText]
        ], this.BtnBindInfo = [
            [1, () => {
                ActivityRealmBetweenController_1.ActivityRealmBetweenController
                    .RequestTakeTaskFinalReward()
            }]
        ]
    }
    async OnBeforeStartAsync() {
        var t = new ActivitySmallItemGrid_1.ActivitySmallItemGrid;
        await t.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner()), this.gOe = t
    }
    OnBeforeShow() {
        this.Refresh()
    }
    Refresh() {
        var t = this.ActivityBaseData.GetActivityConfig(),
            i = this.ActivityBaseData.TaskFinalRewardData,
            t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.FinalRewardId)[0],
            e = i.Current === i.Target,
            s = i.IsReceived,
            i = (this.GetSprite(3)
                .SetFillAmount(i.Current / i.Target), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                    "MapTravelAllTaskProgress_Text", i.Current, i.Target), this.GetButton(1)
                .RootUIComp.SetUIActive(e && !s), this.GetItem(4)
                .SetUIActive(!e), this.GetItem(2)
                .SetUIActive(s), {
                    Item: t,
                    HasClaimed: s
                });
        this.gOe.Refresh(i)
    }
}
class RealmBetweenTabItem extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.ActivityBaseData = t, this.Data = void 0, this.Index = 0, this.T90 = void 0, this.IVl =
            void 0, this.AVl = () => {
                this.Data && (this.ActivityBaseData.SaveFirstCheckRedDotState(5, this.Data.AreaId), this.c4e(
                        this.Data, this.Index), this.T90?.(this.Data, this.Index)), this.GetItem(5)
                    .SetUIActive(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.AVl]
        ]
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0)
    }
    OnStart() {}
    BindSelectedCallBack(t) {
        this.T90 = t
    }
    BindIsSelectedOn(t) {
        this.IVl = t
    }
    Update(t, i) {
        this.c4e(t, i);
        t = this.IVl?.(t, i) ?? !1;
        this.SetSelected(t, !1)
    }
    SetSelected(t, i) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleStateForce(t, i)
    }
    c4e(t, i) {
        this.Data = t, this.Index = i;
        var i = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(t.AreaId),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.Title), t.IsUnlock && this
                .ActivityBaseData.IsAreaTaskFinish(t.AreaId)),
            e = t.IsUnlock && this.ActivityBaseData.GetAreaRewardState(t.AreaId),
            s = this.ActivityBaseData.GetAreaNewUnlockState(t.AreaId);
        this.GetItem(2)
            .SetUIActive(i), this.GetItem(3)
            .SetUIActive(!t.IsUnlock), this.GetItem(4)
            .SetUIActive(e && !s), this.GetItem(5)
            .SetUIActive(s)
    }
}
class AreaTitleGridData {
    constructor(t, i) {
        this.Data = t, this.wkt = i
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new AreaTitleItem(this.wkt)
    }
}
class AreaTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor(t) {
        super(), this.ActivityBaseData = t, this.R90 = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.R90 = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(t) {
        var i = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(t.AreaId);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.Title);
        let e = !0;
        for (const r of t.TravelTaskIdSet) {
            var s = this.ActivityBaseData.AreaTaskMap.get(r);
            if (!s || 2 !== s.Status) {
                e = !1;
                break
            }
        }
        i = this.GetText(1);
        i.SetChangeColor(!t.IsUnlock, i.changeColor), this.GetItem(2)
            .SetUIActive(!t.IsUnlock), this.GetItem(3)
            .SetUIActive(e)
    }
    PlayUnlockAnim() {
        this.R90?.PlayLevelSequenceByName("Unlock", !0)
    }
    OnBeforeDestroy() {
        this.R90 && (this.R90.Clear(), this.R90 = void 0)
    }
}
class AreaTaskGridData {
    constructor(t, i, e) {
        this.wkt = e, this.Data = void 0, this.Data = {
            TaskData: t,
            AreaData: i
        }
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        return new AreaTaskItem(this.wkt)
    }
}
class AreaTaskItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor(t) {
        super(), this.ActivityBaseData = t, this.L90 = 0, this.sOn = void 0, this.bOe = void 0, this.hQ0 =
            void 0, this.lQ0 = void 0, this.jWt = () => new ActivitySmallItemGrid_1.ActivitySmallItemGrid, this
            .dxl = () => {
                var t = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetRealmBetweenTaskConfig(this
                    .sOn.Id);
                t.JumpId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.JumpId)
            }, this.g6e = () => {
                var t;
                this.L90 <= 0 || 0 < (t = this.ActivityBaseData.GetAreaTaskDataList(this.L90)
                        .filter(t => 0 === t.Status)
                        .map(t => t.Id))
                    .length && ActivityRealmBetweenController_1.ActivityRealmBetweenController
                    .RequestMultiRealmBetweenTaskReward(t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this
            .jWt), this._Q0(), this.uQ0()
    }
    Refresh(t) {
        this.L90 = t.AreaData.AreaId, this.sOn = t.TaskData;
        var t = ConfigManager_1.ConfigManager.ActivityRealmBetweenConfig.GetRealmBetweenTaskConfig(this.sOn.Id),
            i = 2 === this.sOn.Status,
            e = 0 < t.JumpId && 1 === this.sOn.Status,
            s = 0 === this.sOn.Status;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Name), this.GetText(1)
            .SetText(Math.min(this.sOn.Current, this.sOn.Target) + "/" + this.sOn.Target), this.SVl(t
                .TaskReward), this.SetButtonUiActive(6, e), this.SetButtonUiActive(5, s), this.GetItem(4)
            .SetUIActive(0 === t.JumpId && !i && !s), this.GetItem(7)
            .SetUIActive(i)
    }
    GetFirstUiItem() {
        return this.RootItem
    }
    _Q0() {
        var t = this.GetButton(6)
            .GetOwner();
        this.hQ0 || (this.hQ0 = new AreaTaskBtnProxy, this.hQ0.CreateThenShowByActor(t)), this.hQ0
            .SetClickFunction(this.dxl), this.hQ0.SetTextById("RealmBetweenEnterName_Text")
    }
    uQ0() {
        var t = this.GetButton(5)
            .GetOwner();
        this.lQ0 || (this.lQ0 = new AreaTaskBtnProxy, this.lQ0.CreateThenShowByActor(t)), this.lQ0
            .SetClickFunction(this.g6e), this.lQ0.SetTextById("RealmBetweenGetReward_Text")
    }
    SVl(t) {
        var i = [];
        for (const e of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t)) i.push({
            Item: e,
            HasClaimed: 2 === this.sOn.Status
        });
        this.bOe.RefreshByData(i)
    }
    OnBeforeDestroy() {
        this.bOe = void 0
    }
}
class AreaTaskBtnProxy extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.cQ0 = void 0, this.eTt = () => {
            this.cQ0?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    SetClickFunction(t) {
        this.cQ0 = t
    }
    SetText(t) {
        this.GetText(1)
            ?.SetText(t)
    }
    SetTextById(t, ...i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t, ...i)
    }
    SetBtnUiActive(t) {
        this.SetUiActive(t)
    }
}
//# sourceMappingURL=RealmBetweenTravelTaskView.js.map
