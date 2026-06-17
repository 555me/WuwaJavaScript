"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFunPlayView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    HelpController_1 = require("../../../Help/HelpController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivityFunPlayPages_1 = require("./ActivityFunPlayPages"),
    ActivityFunPlayRewardView_1 = require("./ActivityFunPlayRewardView"),
    ActivityFunPlayTabItem_1 = require("./ActivityFunPlayTabItem");
class ActivityFunPlayView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.m3e = void 0, this.C3e = void 0, this.Isd = void 0, this
            .Tsd = void 0, this.bsd = 0, this.Rsd = 0, this.FVd = [], this.Bqe = () =>
            new ActivityFunPlayTabItem_1.ActivityFunPlayTabItem, this.L3e = () => {
                var i = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData()
                    ?.GetChallengeId();
                i && ActivityControllerHolder_1.ActivityControllerHolder.ActivityFunPlayController
                    ?.RequestEnterChallengeAsync(i)
            }, this.wsd = () => {
                var i = this.C3e.GetDisplayGridStartIndex();
                let t = Math.max(i - 1, 0); - 1 !== this.bsd && (t = this.bsd), this.C3e?.ScrollToGridIndex(t, !
                    0)
            }, this.Lsd = () => {
                let i = this.C3e.GetDisplayGridStartIndex() + 1; - 1 !== this.Rsd && (i = this.Rsd), this.C3e
                    ?.ScrollToGridIndex(i, !0)
            }, this.e11 = () => {
                let t = !1,
                    e = !1;
                this.bsd = -1, this.Rsd = -1;
                var s = this.C3e.GetDisplayGridStartIndex(),
                    r = this.C3e.GetDisplayGridEndIndexPurely(),
                    h = ModelManager_1.ModelManager.ActivityFunPlayModel.GetAllChallengeData();
                for (let i = 0; i < h.length; i++) {
                    var n = h[i];
                    !t && n.GetRedPoint() && i < s && (t = !0, this.bsd = i), !e && n.GetRedPoint() && i > r &&
                        (e = !0, this.Rsd = i)
                }
                this.GetItem(5)
                    .SetUIActive(t), this.GetItem(6)
                    .SetUIActive(e), this.GetButton(3)
                    .RootUIComp.SetUIActive(0 < s), this.GetButton(4)
                    .RootUIComp.SetUIActive(r < h.length - 1)
            }, this.AMo = () => {
                this.CloseMe()
            }, this.dpt = () => {
                var i = this.m3e.GetHelpId();
                HelpController_1.HelpController.OpenHelpById(i)
            }, this.Psd = () => {
                this.Asd(), this.Dsd(!0), this.xsd(), this.I3e()
            }, this.Usd = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("ActivityFunPlay", 87, "趣味活动页面信息刷新"), this.A3e(!1), this
                    .Asd(), this.Dsd(!1), this.xsd()
            }, this.e8 = TimeUtil_1.TimeUtil.InverseMillisecond
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.wsd],
            [4, this.Lsd],
            [13, this.L3e]
        ]
    }
    async OnBeforeStartAsync() {
        this.m3e = this.OpenParam, this.U3e(), this.nOi(), this.NVd(), await Promise.all([this.Bsd(), this
        .ksd()])
    }
    async Bsd() {
        this.Isd = new ActivityFunPlayRewardView_1.ActivityFunPlayRewardView, await this.Isd
            .CreateThenShowByActorAsync(this.GetItem(12)
                .GetOwner())
    }
    async ksd() {
        this.Tsd = new ActivityFunPlayPages_1.ActivityFunPlayPages, this.Tsd.SetParentSequence(this
            .UiViewSequence), await this.Tsd.CreateThenShowByActorAsync(this.GetItem(14)
            .GetOwner())
    }
    nOi() {
        var i = this.GetItem(1)
            .GetOwner()
            .GetComponentByClass(UE.UILoopScrollViewComponent.StaticClass());
        this.C3e = new LoopScrollView_1.LoopScrollView(i, this.GetItem(2)
                .GetOwner(), this.Bqe), this.GetItem(2)
            .SetUIActive(!1), this.C3e.BindOnScrollValueChanged(this.e11)
    }
    U3e() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.m3e && this.lqe.SetTitle(this
                .m3e.GetTitle()), this.lqe.SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this.AMo), this.lqe
            .SetHelpCallBack(this.dpt)
    }
    A3e(t) {
        var i = ModelManager_1.ModelManager.ActivityFunPlayModel.GetAllChallengeData();
        this.C3e.RefreshByDataAsync(i)
            .then(() => {
                var i;
                t && (i = ModelManager_1.ModelManager.ActivityFunPlayModel.GetDefaultSelectIndex(), this.C3e
                    .ScrollToGridIndex(i, !0), this.C3e.SelectGridProxy(i, !0))
            })
    }
    OnBeforeShow() {
        ControllerHolder_1.ControllerHolder.ActivityController.CheckIsActivityClose(void 0, this.m3e.Id), this
            .A3e(!0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSelectActivityFunPlayChallengeItem, this.Psd),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityFunPlayInfoRefresh, this.Usd)
    }
    Dsd(i) {
        var t = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
        t && (t = t.GetIsUnlock(), this.GetItem(14)
            .SetUIActive(t), t) && this.Tsd?.Refresh(i)
    }
    Asd() {
        var i, t = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
        t && (i = t.GetIsUnlock(), this.GetItem(7)
            .SetUIActive(!i), i || (i = t.GetLeftTimeText(), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(8), "Activity_105900001_Locktime", i)))
    }
    xsd() {
        var i = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
        i && (i = i.GetIsUnlock(), this.GetItem(9)
            .SetUIActive(i), i) && (this.Osd(), this.Isd?.Refresh())
    }
    Osd() {
        var i, t = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
        t && (i = t.GetTitle(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), i), i = t.GetDesc(),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), i))
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSelectActivityFunPlayChallengeItem, this
            .Psd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityFunPlayInfoRefresh,
            this.Usd)
    }
    I3e() {
        this.UiViewSequence.HasSequenceNameInPlaying("Switch") ? this.UiViewSequence.ReplaySequence("Switch") :
            this.UiViewSequence.PlaySequence("Switch")
    }
    OnTick(i) {
        this.e8 += i, this.e8 >= TimeUtil_1.TimeUtil.InverseMillisecond && void(this.e8 = 0) !== (i = this
                .GetNeedRefreshUnlock()) && (this.Usd(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshActivityFunPlayRedDot, i), void 0 !== (i = this.m3e?.Id)) && EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, i)
    }
    GetNeedRefreshUnlock() {
        var i;
        if (0 !== this.FVd.length) return i = this.FVd[0], ModelManager_1.ModelManager.ActivityFunPlayModel
            .GetChallengeData(i)
            ?.GetIsUnlock() ? (this.FVd.shift(), Log_1.Log.CheckInfo() && Log_1.Log.Info("ActivityFunPlay",
                87, "解锁刷新的关卡id", ["ChallengeId", i]), i) : void 0
    }
    NVd() {
        var i;
        for (const t of ModelManager_1.ModelManager.ActivityFunPlayModel.GetAllChallengeData()) t
        .GetIsUnlock() || (i = t.GetChallengeId(), this.FVd.push(i), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "ActivityFunPlay", 87, "添加未解锁的关卡id", ["ChallengeId", i]))
    }
}
exports.ActivityFunPlayView = ActivityFunPlayView;
//# sourceMappingURL=ActivityFunPlayView.js.map
