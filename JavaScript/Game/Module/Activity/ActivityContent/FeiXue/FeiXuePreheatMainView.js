"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeiXuePreheatMainView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    FeiXueDefine_1 = require("./FeiXueDefine"),
    FeiXueCheckDetailItem_1 = require("./FeiXueItems/FeiXueCheckDetailItem"),
    FeiXueDayLeftPanel_1 = require("./FeiXueItems/FeiXueDayLeftPanel"),
    FeiXueDayRightPanel_1 = require("./FeiXueItems/FeiXueDayRightPanel"),
    FeiXueGoBtnItem_1 = require("./FeiXueItems/FeiXueGoBtnItem");
class FeiXuePreheatMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.sfm = void 0, this.JPC = void 0, this.U$g = void 0, this
            .x$g = void 0, this.B$g = void 0, this.k$g = void 0, this.q$g = void 0, this.O$g = void 0, this
            .G$g = void 0, this.F$g = void 0, this.N$g = void 0, this.V$g = void 0, this.H$g = void 0, this
            .j$g = void 0, this.$$g = void 0, this.W$g = void 0, this.K$g = [], this.Q$g = [], this.X$g = [],
            this.CNe = void 0, this.SPe = void 0, this.gGC = ["Done_1", "Done_2", "Done_3", "Done_4", "Done_5",
                "Done_6", "Done_7"
            ], this.AIf = (i, e) => {}, this.wNe = i => {
                this.CNe && i === this.CNe.Id && (this.Y$g(), this.J$g())
            }, this.lRo = () => {
                UiManager_1.UiManager.OpenView("FeiXuePreheatRewardView", this.CNe)
            }, this.x4t = () => {
                this.CloseMe()
            }, this.SY_ = () => {
                var i = this.CNe.GetHelpId();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(i)
            }, this.ZPC = () => {
                this.UiViewSequence.HideSequenceName = "HideView_02", ControllerHolder_1.ControllerHolder
                    .InfoDisplayController.OpenInfoDisplay(FeiXueDefine_1.FEIXUE_JUMP_ITEM_ID)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UISprite],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UISprite],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UISprite],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UISprite],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UITexture],
            [23, UE.UIButtonComponent],
            [24, UE.UIItem],
            [25, UE.UIText],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIButtonComponent],
            [30, UE.UIItem]
        ], this.BtnBindInfo = [
            [23, this.lRo],
            [29, this.ZPC]
        ]
    }
    OnBeforeShow() {
        this.UiViewSequence.HideSequenceName = "HideView_01"
    }
    async OnBeforeStartAsync() {
        this.U$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.x$g = new FeiXueDayLeftPanel_1
            .FeiXueDayLeftPanel, this.B$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.k$g =
            new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.q$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel,
            this.O$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.G$g = new FeiXueDayLeftPanel_1
            .FeiXueDayLeftPanel, this.F$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.N$g =
            new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.V$g = new FeiXueDayRightPanel_1
            .FeiXueDayRightPanel, this.H$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.j$g =
            new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.$$g = new FeiXueDayRightPanel_1
            .FeiXueDayRightPanel, this.W$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.sfm =
            new FeiXueGoBtnItem_1.FeiXueGoBtnItem, this.JPC = new FeiXueCheckDetailItem_1.FeiXueCheckDetailItem,
            await Promise.all([this.U$g.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.x$g.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.B$g.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner()), this.k$g.CreateThenShowByActorAsync(this.GetItem(11)
                .GetOwner()), this.q$g.CreateThenShowByActorAsync(this.GetItem(14)
                .GetOwner()), this.O$g.CreateThenShowByActorAsync(this.GetItem(17)
                .GetOwner()), this.G$g.CreateThenShowByActorAsync(this.GetItem(20)
                .GetOwner()), this.F$g.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.N$g.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner()), this.V$g.CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner()), this.H$g.CreateThenShowByActorAsync(this.GetItem(12)
                .GetOwner()), this.j$g.CreateThenShowByActorAsync(this.GetItem(15)
                .GetOwner()), this.$$g.CreateThenShowByActorAsync(this.GetItem(18)
                .GetOwner()), this.W$g.CreateThenShowByActorAsync(this.GetItem(21)
                .GetOwner()), this.sfm.CreateThenShowByActorAsync(this.GetItem(26)
                .GetOwner()), this.JPC.CreateThenShowByActorAsync(this.GetButton(29)
                .GetOwner())]), this.K$g = [this.U$g, this.x$g, this.B$g, this.k$g, this.q$g, this.O$g, this
                .G$g], this.X$g = [this.F$g, this.N$g, this.V$g, this.H$g, this.j$g, this.$$g, this.W$g], this
            .Q$g = [this.GetSprite(1), this.GetSprite(4), this.GetSprite(7), this.GetSprite(10), this.GetSprite(
                13), this.GetSprite(16), this.GetSprite(19)], this.RootActor?.OnSequencePlayEvent.Bind(this.AIf)
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .x4t), this.lqe.SetHelpBtnActive(!0), this.lqe.SetHelpCallBack(this.SY_), this.CNe = this.OpenParam,
            this.CNe && (this.Y$g(), this.J$g(), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .GetRootItem()), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .RefreshCommonActivityRedDot, this.wNe))
    }
    OnAfterPlayStartSequence() {
        this.fGC()
    }
    async fGC() {
        var i, e;
        this.CNe && (i = this.CNe.GetLastFinishedTaskIndex(), e = this.CNe.GetFirstDoingTaskIndex(), 0 <= i && !
            this.CNe.GetHasPlayFinishAnimation(i) && (this.CNe.SetHasPlayFinishAnimation(i), await this.CGC(
                i)), 0 <= e && !this.CNe.GetHasPlaySearchInAnimation(e) && (this.CNe
                .SetHasPlaySearchInAnimation(e), await this.pGC(e)), 0 <= e && this.vGC(e), this.CNe
            .IsAllTaskDone()) && !this.CNe.GetHasPlayAllDoneAnimation() && (this.CNe
            .SetHasPlayAllDoneAnimation(), await this.yGC())
    }
    async yGC() {
        await this.SPe.PlaySequenceAsync("Done_All", new CustomPromise_1.CustomPromise)
    }
    SGC(i) {
        return this.gGC[i] ?? "Done_1"
    }
    async CGC(i) {
        var e = this.SGC(i),
            e = (await this.SPe.PlaySequenceAsync(e, new CustomPromise_1.CustomPromise), this.CNe
                .GetTaskDataList());
        this.K$g[i].SetPanelItemActive(!0), this.Z$g(e), await this.X$g[i].PlayDoneSequence()
    }
    async pGC(i) {
        await this.X$g[i].PlaySearchInSequence()
    }
    async vGC(i) {
        await this.X$g[i].PlaySearchingLoopSequence()
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    Y$g() {
        var i = this.CNe.GetTaskDataList();
        this.z$g(i), this.Z$g(i), this.eWg(i)
    }
    z$g(i) {
        if (i.length === this.K$g.length) {
            const t = this.CNe.GetLastFinishedTaskIndex();
            var e = 0 <= t && !this.CNe.GetHasPlayFinishAnimation(t);
            this.CNe.IsAllTaskDone() && !e ? this.K$g.forEach(i => {
                i.SetAllFinishState()
            }) : i.forEach((i, e) => {
                e === t && !this.CNe.GetHasPlayFinishAnimation(t) ? this.K$g[e].SetPanelItemActive(!1) :
                    this.K$g[e].SetPanelItemActive(i.IsUnclaimed || i.IsFinished)
            })
        }
    }
    Z$g(i) {
        if (i.length === this.Q$g.length) {
            const t = this.CNe.GetLastFinishedTaskIndex();
            i.forEach((i, e) => {
                e === t && !this.CNe.GetHasPlayFinishAnimation(t) ? this.Q$g[e].SetUIActive(!1) : this
                    .Q$g[e].SetUIActive(i.IsUnclaimed || i.IsFinished)
            })
        }
    }
    eWg(t) {
        if (t.length === this.X$g.length) {
            var s = this.CNe.GetLastFinishedTaskIndex(),
                h = this.CNe.GetFirstDoingTaskIndex();
            for (let e = 0; e < t.length; e++) {
                var n = t[e];
                let i = n.IsDoing ? 1 : n.IsUnclaimed || n.IsFinished ? 2 : 0;
                (e !== s || this.CNe.GetHasPlayFinishAnimation(s)) && (e !== h || this.CNe
                    .GetHasPlaySearchInAnimation(h)) || (i -= 1), this.X$g[e].SetPanelItemActive(i)
            }
        }
    }
    J$g() {
        var i = this.CNe.IsAllTaskDone(),
            e = (this.GetItem(24)
                .SetUIActive(this.CNe.IsExistClaimableTask()), this.GetText(25)
                .SetText(this.CNe.GetFinishedTaskNum() + "/" + this.CNe.GetTotalTaskNum()), i && this.CNe
                .GetHasPlayAllDoneAnimation());
        e ? this.GetItem(26)
            .SetUIActive(!1) : (this.GetItem(26)
                .SetUIActive(!0), (i = i ? this.CNe.GetLastTaskData() : this.CNe.GetBtnGoShowTaskData()) && this
                .sfm.RefreshBtnView(i, this.CNe)), this.JPC?.SetUiActive(e), this.GetItem(30)
            .SetUIActive(!e), this.GetItem(27)
            .SetUIActive(e), this.GetItem(28)
            .SetUIActive(!e)
    }
}
exports.FeiXuePreheatMainView = FeiXuePreheatMainView;
//# sourceMappingURL=FeiXuePreheatMainView.js.map
