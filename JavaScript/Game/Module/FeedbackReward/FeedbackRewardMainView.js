"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeedbackRewardMainView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../Ui/UiManager"),
    PlayerTitleItem_1 = require("../Common/PlayerTitleItem"),
    SmallItemGrid_1 = require("../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../Util/ScrollView/GenericScrollViewNew");
class FeedbackRewardMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.HFd = [], this.ZOi = [], this._0g = [], this.u0g = 0, this
            .c0g = void 0, this.bOe = void 0, this.qoh = void 0, this.jWt = () => {
                return new RewardItem
            }, this.ou_ = () => {
                return new TaskItem
            }, this.wwe = () => {
                this.u0g <= 0 || (this.UiViewSequence?.PlaySequence("Switch_Left"), this.u0g--)
            }, this.Pwe = () => {
                this.u0g >= this._0g.length - 1 || (this.UiViewSequence?.PlaySequence("Switch_Right"), this
                    .u0g++)
            }, this.i2i = () => {
                var e = this._0g[this.u0g],
                    e = ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardById(e);
                !e || e.SkipParam <= 0 || (3 === e.ShowType ? ControllerHolder_1.ControllerHolder.ItemController
                    .OpenTitleTipsByItemId(e.SkipParam) : 2 === e.ShowType ? UiManager_1.UiManager.OpenView(
                        "FlySkinShowView", e.SkipParam) : ControllerHolder_1.ControllerHolder.ItemController
                    .OpenItemTipsByItemId(e.SkipParam))
            }, this.m0g = () => {
                for (const e of this._0g)
                    if (2 !== ModelManager_1.ModelManager.FeedbackRewardModel.GetFeedbackRewardState(e)) {
                        this.u0g = this._0g.indexOf(e);
                        break
                    } this.d0g(), this.Z3e()
            }, this.AIf = (e, t) => {
                "Sequence_Item_Switch" === t && this.d0g()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [5, UE.UIText],
            [4, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIHorizontalLayout],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIArtText],
            [12, UE.UIVerticalLayout],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIScrollViewWithScrollbarComponent],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.wwe],
            [2, this.Pwe],
            [3, this.i2i]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.c0g = new RewardPanel, t.push(this.c0g.CreateThenShowByResourceIdAsync("PnlFeedbackRewardA", this
            .GetItem(10))), this.ZOi = ModelManager_1.ModelManager.FeedbackRewardModel.GetAllRewardList();
        for (const e of this.ZOi) 1 !== ConfigManager_1.ConfigManager.FeedbackRewardConfig
            .GetGivebackScoreRewardById(e)
            ?.ShowType && this._0g.push(e);
        var i = this._0g.length,
            s = this.GetItem(9),
            r = this.GetHorizontalLayout(8)
            .RootUIComp;
        for (let e = 0; e < i; e++) {
            var a = new PageItem,
                n = LguiUtil_1.LguiUtil.CopyItem(s, r);
            t.push(a.CreateThenShowByActorAsync(n.GetOwner())), this.HFd.push(a)
        }
        s.SetUIActive(!1), t.push(ControllerHolder_1.ControllerHolder.FeedbackRewardController
            .GivebackInfoRequest()), await Promise.all(t), this.RootActor?.OnSequencePlayEvent.Bind(this
            .AIf)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FeedbackRewardRefresh, this.m0g)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FeedbackRewardRefresh, this.m0g)
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(15),
            this.jWt), this.qoh = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), this.ou_);
        for (const e of this._0g)
            if (2 !== ModelManager_1.ModelManager.FeedbackRewardModel.GetFeedbackRewardState(e)) {
                this.u0g = this._0g.indexOf(e);
                break
            } this.d0g(), this.Z3e(), this.f0g()
    }
    d0g() {
        var e = this._0g[this.u0g],
            t = ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardById(e);
        if (t) {
            var i = StringUtils_1.StringUtils.IsEmpty(t.IconLarge) ? void 0 : t.IconLarge;
            this.c0g?.RefreshItem(i, t.PlayerTitleId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t
                    .Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t.DesText), this.GetButton(3)
                .RootUIComp.SetUIActive(1 !== t.ShowType), this.GetButton(2)
                .RootUIComp.SetUIActive(this.u0g < this._0g.length - 1), this.GetButton(1)
                .RootUIComp.SetUIActive(0 < this.u0g);
            for (const s of this.HFd) s.RefreshItem(this.u0g === this.HFd.indexOf(s));
            i = ModelManager_1.ModelManager.FeedbackRewardModel.GetFeedbackRewardState(e), t = (this.GetItem(6)
                .SetUIActive(1 === i), this.GetItem(7)
                .SetUIActive(2 === i), this.bOe?.GetScrollItemList() ?? []);
            for (const r of t) r.SetPreviewVisible(r.RewardId === e)
        }
    }
    Z3e() {
        this.bOe?.RefreshByData(this.ZOi, () => {
                let e = !1;
                for (const t of this.bOe?.GetScrollItemList() ?? []) 0 !== ModelManager_1.ModelManager
                    .FeedbackRewardModel.GetFeedbackRewardState(t.RewardId) || e || (this.bOe?.LateScrollTo(
                        t.GetRootItem()), e = !0), t.SetPreviewVisible(t.RewardId === this._0g[this.u0g])
            }), this.GetText(14)
            .SetText(Math.min(ModelManager_1.ModelManager.FeedbackRewardModel.CurrentPointCount, ModelManager_1
                    .ModelManager.FeedbackRewardModel.MaxShowScore)
                .toString())
    }
    f0g() {
        this.GetArtText(11)
            .SetText(ModelManager_1.ModelManager.FeedbackRewardModel.CurrentLoginDayCount.toString());
        var e = ModelManager_1.ModelManager.FeedbackRewardModel.GetFeedbackTaskList();
        this.qoh?.RefreshByData(e)
    }
}
exports.FeedbackRewardMainView = FeedbackRewardMainView;
class RewardPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.rhc = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.rhc = new PlayerTitleItem_1.PlayerTitleItem, await this.rhc.CreateByActorAsync(this.GetItem(1)
            .GetOwner())
    }
    RefreshItem(e, t) {
        var i = this.GetTexture(0);
        e ? (this.rhc?.SetUiActive(!1), i.SetUIActive(!0), this.SetTextureByPath(e, i)) : (this.rhc
            ?.SetUiActive(!0), i.SetUIActive(!1), e = ModelManager_1.ModelManager.PlayerInfoModel
            .GetPlayerGender(), this.rhc?.Refresh(t, void 0, e))
    }
}
class RewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.RewardId = 0, this.i4i = void 0, this.q3e = () => {
            var e;
            1 !== ModelManager_1.ModelManager.FeedbackRewardModel.GetFeedbackRewardState(this.RewardId) ? (
                    e = ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardById(this
                        .RewardId)) && (3 === e.ShowType ? ControllerHolder_1.ControllerHolder
                    .ItemController.OpenTitleTipsByItemId(e.SkipParam) : ControllerHolder_1.ControllerHolder
                    .ItemController.OpenItemTipsByItemId(e.SkipParam)) : ControllerHolder_1.ControllerHolder
                .FeedbackRewardController.GivebackRewardRequest()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.i4i = new SmallItemGrid_1.SmallItemGrid, await this.i4i.CreateThenShowByActorAsync(this.GetItem(2)
            .GetOwner()), this.i4i.BindOnCanExecuteChange(() => !1), this.i4i.BindOnExtendToggleClicked(this
            .q3e)
    }
    Refresh(e, t, i) {
        var s = ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackScoreRewardById(e);
        if (s) {
            this.RewardId = e, this.GetText(3)
                .SetText(s.Target.toString());
            var r = ModelManager_1.ModelManager.FeedbackRewardModel.GetFeedbackRewardState(e),
                e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(s.DropId);
            if (e && 0 < e.DropPreview.size)
                for (var [a, n] of e.DropPreview) {
                    a = {
                        Data: a,
                        Type: 4,
                        ItemConfigId: a,
                        BottomText: 0 < n ? n.toString() : void 0,
                        IsStarReceivableVisible: 1 === r,
                        IsReceivedVisible: 2 === r
                    };
                    this.i4i?.Apply(a);
                    break
                }
            this.GetItem(0)
                .SetUIActive(0 < i), this.GetItem(1)
                .SetUIActive(1 <= r)
        }
    }
    SetPreviewVisible(e) {
        this.i4i?.SetPreviewVisible(e)
    }
}
class PageItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    RefreshItem(e) {
        this.GetItem(1)
            .SetUIActive(e)
    }
}
class TaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.t5e = 0, this.pcr = () => {
            this.t5e && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.t5e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.pcr]
        ]
    }
    Refresh(e, t, i) {
        var s = ConfigManager_1.ConfigManager.FeedbackRewardConfig.GetGivebackTaskById(e);
        s && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.TaskName), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(2), s.TaskDes), e = ModelManager_1.ModelManager
            .FeedbackRewardModel.GetFeedbackTaskCurrentPoint(e), this.GetText(4)
            .SetText(e.toString()), this.GetText(5)
            .SetText("/" + s.MaxScore.toString()), this.GetSprite(3)
            .SetFillAmount(e / s.MaxScore), this.GetItem(6)
            .SetUIActive(e >= s.MaxScore), this.t5e = s.HelpBtn, this.GetButton(0)
            .RootUIComp.SetUIActive(0 < this.t5e))
    }
}
//# sourceMappingURL=FeedbackRewardMainView.js.map
