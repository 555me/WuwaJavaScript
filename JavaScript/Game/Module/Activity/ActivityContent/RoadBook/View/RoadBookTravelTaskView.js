"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AreaLayoutItemData = exports.RoadBookTravelTaskView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    UiNavigationNewController_1 = require("../../../../UiNavigation/New/UiNavigationNewController"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    DynScrollView_1 = require("../../../../Util/ScrollView/DynScrollView"),
    ActivityRoadBookDefine_1 = require("../../RoadBook/ActivityRoadBookDefine"),
    ActivitySmallItemGrid_1 = require("../../UniversalComponents/ActivitySmallItemGrid"),
    ActivityRoadBookController_1 = require("../ActivityRoadBookController"),
    RoadBookTabDynamicItem_1 = require("./RoadBookTabDynamicItem"),
    RoadBookTabDynamicScrollItem_1 = require("./RoadBookTabDynamicScrollItem"),
    RoadBookTaskItem_1 = require("./RoadBookTaskItem");
class RoadBookTravelTaskView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Otl = void 0, this.b4c = void 0, this.AreaLayoutList = void 0, this
            .LevelSequencePlayer = void 0, this.TabLayout = void 0, this.MVl = void 0, this.EVl = [], this
            .fVl = -1, this.B5l = !1, this.wAf = 0, this.Nzf = [], this.Vzf = (t, i, e) => {
                return new AreaLayout(this.b4c)
            }, this.Hwn = (t, i, e) => {
                var s = new RoadBookTabDynamicScrollItem_1.RoadBookTabDynamicScrollItem(this.b4c);
                return s.BindSelectedCallBack(this.pVl), s.BindIsSelectedOn(this.IVl), s
            }, this.OnRoadBookTaskNavigationNext = () => {
                var t = this.AreaLayoutList.GetScrollItemFromIndex(this.fVl)
                    ?.GetFirstItem();
                t && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(t)
            }, this.RefreshCurrent = () => {
                this.MVl?.Refresh();
                var t = this.b4c.GetAllAreaData()
                    .filter(t => 0 < t.TravelTaskIdSet.size),
                    t = (this.TabLayout.RefreshByData(t), this.Hzf(t));
                this.AreaLayoutList.RefreshByData(t)
            }, this.TVl = () => {
                var t, i, e, s, h, r, o, a;
                this.B5l || (a = this.TabLayout.GetDisplayGridStartIndex(), t = this.TabLayout
                    .GetDisplayGridEndIndex(), -1 !== (i = this.RAf()) && (this.XN(this.fVl, !1, !1), h = (
                            s = (e = this.GetUIDynScrollViewComponent(2))
                            .ContentUIItem.GetAnchorOffsetY()) + e.RootUIComp.Height, o = (r = this
                            .TabLayout.GetGrid(i))
                        .GetAnchorOffsetY(), (i < a || t < i || -o + r.GetHeight() > h || -o < s) && (a =
                            0 === i ? 0 : (i + 1) / (this.EVl.length - 1), e.SetScrollProgress(a)), this
                        .fVl = i, this.XN(this.fVl, !0, !1)))
            }, this.pVl = (t, i) => {
                i !== this.fVl && this.XN(this.fVl, !1, !1), this.fVl = i, this.GetUIDynScrollViewComponent(4)
                    .StopMovement(), this.q5l(i)
            }, this.IVl = (t, i) => this.fVl === i, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.b4c.LocalConfig.HelpId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIDynScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIDynScrollViewComponent],
            [5, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    async OnBeforeStartAsync() {
        this.b4c = this.OpenParam;
        var t = [],
            i = (this.Otl = new PopupCaptionItem_1.PopupCaptionItem, this.Otl.SetHelpCallBack(this.pcr), t.push(
                    this.Otl.CreateThenShowByActorAsync(this.GetItem(0)
                        .GetOwner())), this.Otl.SetCloseCallBack(() => {
                    this.CloseMe()
                }), this.MVl = new RewardPanel(this.b4c), t.push(this.MVl.CreateByActorAsync(this.GetItem(1)
                    .GetOwner())), this.AddChild(this.MVl), this.AreaLayoutList = new DynScrollView_1
                .DynamicScrollView(this.GetUIDynScrollViewComponent(4), this.GetItem(5), new AreaLayoutBaseItem,
                    this.Vzf), t.push(this.AreaLayoutList.Init()), this.GetUIDynScrollViewComponent(4));
        i && i.OnScrollValueChange.Bind(this.TVl), this.TabLayout = new DynScrollView_1.DynamicScrollView(this
                .GetUIDynScrollViewComponent(2), this.GetItem(3), new RoadBookTabDynamicItem_1
                .RoadBookTabDynamicItem, this.Hwn), t.push(this.TabLayout.Init()), this.LevelSequencePlayer =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), await Promise.all(t), this.bl()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoadBookTaskRefresh, this.RefreshCurrent),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoadBookTaskNavigationNext, this
                .OnRoadBookTaskNavigationNext)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoadBookTaskRefresh, this.RefreshCurrent),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoadBookTaskNavigationNext, this
                .OnRoadBookTaskNavigationNext)
    }
    OnStart() {}
    async bl() {
        var i = this.b4c.GetAllAreaData()
            .filter(t => 0 < t.TravelTaskIdSet.size);
        let e = 0,
            s = !1;
        for (let t = 0; t < i.length; t++) this.b4c.GetAreaNewUnlockState(i[t].AreaId) && (this.b4c
            .SaveFirstCheckRedDotState(5, i[t].AreaId), s || (e = t, s = !0));
        this.TabLayout.RefreshByData(i);
        var h = this.Hzf(i);
        this.Nzf = [];
        for (let t = 0; t < h.length; t++) h[t].IsTitle && this.Nzf.push(t);
        this.bVl(h), this.AreaLayoutList.RefreshByData(h, !1, !1), await this.AreaLayoutList.WaitForInit();
        var t = 0 === (this.fVl = e) ? 0 : (e + 1) / (this.EVl.length - 1);
        this.GetUIDynScrollViewComponent(2)
            .SetScrollProgress(t), this.XN(e, !0, !1), this.AreaLayoutList.BindLateUpdate(() => {
                var t;
                this.q5l(e), s && (t = this.Nzf[e], t = this.AreaLayoutList?.GetScrollItemFromIndex(t)) && t
                    .PlayUnlockAnim(), this.AreaLayoutList.UnBindLateUpdate()
            })
    }
    Hzf(t) {
        var i = [];
        for (const e of t)
            if (i.push(new AreaLayoutItemData(!0, e)), e.IsUnlock)
                for (const s of this.b4c.GetAreaTaskDataList(e.AreaId)) i.push(new AreaLayoutItemData(!1, e,
                s));
        return i
    }
    bVl(i) {
        this.EVl.length = 0;
        var t, e = this.GetUIDynScrollViewComponent(4)
            .RootUIComp.GetHeight(),
            s = this.GetUIDynScrollViewComponent(4)
            .SpacingVertical;
        let h = 0,
            r = 0;
        this.EVl.push(-MathUtils_1.MathUtils.Int32Max);
        for (let t = 0; t < i.length; t++) {
            var o = this.AreaLayoutList.GetItemSizeFromData(i[t])
                .Y;
            t === i.length - 1 ? (h += o, r += o) : (h += o + s, r += o + s), 0 < t && i[t].IsTitle && (this.EVl
                .push(h - o), r = o)
        }
        this.EVl.push(MathUtils_1.MathUtils.Int32Max), r < e && (t = e - r, i[i.length - 1].ExtraHeight = t),
            this.wAf = e
    }
    XN(t, i, e) {
        this.TabLayout.GetScrollItemFromIndex(t)
            ?.SetSelected(i, e)
    }
    RAf() {
        var i = this.GetUIDynScrollViewComponent(4)
            .ContentUIItem.GetAnchorOffsetY();
        if (this.EVl[this.fVl] < i + this.wAf && this.EVl[this.fVl + 1] > i) return -1;
        let e = -1;
        if (0 < (i > this.EVl[this.fVl] ? 1 : -1)) {
            for (let t = this.fVl + 1; t < this.EVl.length; t++)
                if (this.EVl[t] <= i + this.wAf && i < this.EVl[t + 1]) {
                    e = t;
                    break
                }
        } else
            for (let t = this.fVl - 1; 0 <= t; t--)
                if (this.EVl[t] <= i + this.wAf && i < this.EVl[t + 1]) {
                    e = t;
                    break
                } return e
    }
    q5l(t) {
        t = this.Nzf[t];
        this.GetUIDynScrollViewComponent(4)
            .ScrollToItemIndex(t)
    }
    async PlayStartSequence() {
        this.B5l = !0, this.bl(), await this.LevelSequencePlayer.PlaySequenceAsync("Start", new CustomPromise_1
            .CustomPromise, !0), this.B5l = !1
    }
    async PlayCloseSequence() {
        await this.LevelSequencePlayer.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise, !0), this
            .yjl()
    }
    yjl() {
        this.XN(this.fVl, !1, !1), this.fVl = -1
    }
}
exports.RoadBookTravelTaskView = RoadBookTravelTaskView;
class RewardPanel extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.ActivityBaseData = t, this.gOe = void 0, this.UFe = () => {
            ActivityRoadBookController_1.ActivityRoadBookController.RequestTakeTaskFinalReward()
        }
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
            [1, this.UFe]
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
class AreaLayoutItemData {
    constructor(t, i, e) {
        this.IsTitle = !1, this.AreaData = void 0, this.TaskData = void 0, this.ExtraHeight = void 0, this.IsTitle =
            t, this.AreaData = i, this.TaskData = e
    }
}
exports.AreaLayoutItemData = AreaLayoutItemData;
class AreaLayoutBaseItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.IGe = void 0
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0), this.IGe = new Vector2D_1.Vector2D
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIVerticalLayout]
        ]
    }
    GetItemSize(t) {
        var i = this.RootItem.Width;
        return t.IsTitle ? (this.IGe.Set(i, this.GetVerticalLayout(4)
            .RootUIComp.Height), t.AreaData.IsUnlock || (this.IGe.Y += this.GetItem(3)
            .GetHeight() + this.GetVerticalLayout(4)
            .GetSpacing())) : this.IGe.Set(i, this.GetItem(1)
            .GetHeight()), this.IGe.Y += t.ExtraHeight ?? 0, this.IGe.ToUeVector2D(!0)
    }
    ClearItem() {}
}
class AreaLayout extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(t) {
        super(), this.ActivityBaseData = t, this.TaskLayout = void 0, this.LevelSequencePlayer = void 0, this
            .fuo = void 0, this.JZ = void 0, this.xOl = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UITexture]
        ]
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0), this.fuo = new RoadBookTaskItem_1
            .RoadBookTaskLockItem(this.ActivityBaseData), this.JZ = new RoadBookTaskItem_1
            .RoadBookTaskNormalItem(this.ActivityBaseData), await Promise.all([this.fuo.CreateByActorAsync(this
                .GetItem(3)
                .GetOwner()), this.JZ.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())]), this.JZ.SetBtnClickCallback(() => {
                var t = this.ActivityBaseData.GetAreaTaskDataList(this.xOl.AreaId)
                    .filter(t => 0 === t.Status)
                    .map(t => t.Id);
                t && ActivityRoadBookController_1.ActivityRoadBookController.RequestMultiRoadBookTaskReward(
                    t)
            }), this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Update(t, i) {
        this.Refresh(t)
    }
    Refresh(t) {
        this.xOl = t.AreaData, t.IsTitle ? this.mGe(t.AreaData) : this.iOe(t.TaskData)
    }
    mGe(t) {
        var i = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(t.AreaId);
        this.GetItem(4)
            .SetUIActive(!0), this.GetVerticalLayout(1)
            .RootUIComp.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.Title);
        let e = !0;
        for (const s of t.TravelTaskIdSet)
            if (2 !== this.ActivityBaseData.AreaTaskMap.get(s)
                .Status) {
                e = !1;
                break
            } this.GetText(0)
            .SetChangeColor(!t.IsUnlock, this.GetText(0)
                .changeColor), this.GetTexture(7)
            .SetChangeColor(!t.IsUnlock, this.GetTexture(7)
                .changeColor), this.GetItem(3)
            .SetUIActive(!t.IsUnlock), this.GetItem(6)
            .SetUIActive(e), t.IsUnlock || (i = new ActivityRoadBookDefine_1.RoadBookLockAreaData(t.AreaId), t =
                ConfigManager_1.ConfigManager.ActivityRoadBookConfig.GetAreaConfig(t.AreaId), i
                .ConditionGroupId = t.UnLockCondition, i.JumpId = t.UnlockAccessId, this.fuo.Refresh(i))
    }
    iOe(t) {
        this.GetItem(4)
            .SetUIActive(!1), this.GetVerticalLayout(1)
            .RootUIComp.SetUIActive(!0), this.JZ.Refresh(t)
    }
    PlayUnlockAnim() {
        this.LevelSequencePlayer.PlayLevelSequenceByName("Unlock", !0)
    }
    GetFirstItem() {
        return this.TaskLayout.GetItemByIndex(0)
    }
    GetUsingItem(t) {
        return (t.IsTitle ? this.GetItem(4) : this.GetRootItem())
            .GetOwner()
    }
    ClearItem() {}
    OnBeforeDestroy() {
        this.LevelSequencePlayer?.Clear(), this.LevelSequencePlayer = void 0, this.fuo = void 0, this.JZ =
            void 0, this.xOl = void 0
    }
}
//# sourceMappingURL=RoadBookTravelTaskView.js.map
