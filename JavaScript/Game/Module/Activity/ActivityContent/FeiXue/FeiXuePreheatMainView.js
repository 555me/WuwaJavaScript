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
        super(...arguments), this.lqe = void 0, this.sfm = void 0, this.yvC = void 0, this.n$g = void 0, this.s$g = void 0, this.a$g = void 0, this.h$g = void 0, this.l$g = void 0, this._$g = void 0, this.u$g = void 0, this.c$g = void 0, this.d$g = void 0, this.m$g = void 0, this.f$g = void 0, this.g$g = void 0, this.C$g = void 0, this.p$g = void 0, this.v$g = [], this.y$g = [], this.S$g = [], this.CNe = void 0, this.SPe = void 0, this.BMC = ["Done_1", "Done_2", "Done_3", "Done_4", "Done_5", "Done_6", "Done_7"], this.AIf = (i, e) => {}, this.wNe = i => {
            this.CNe && i === this.CNe.Id && (this.M$g(), this.E$g())
        }, this.lRo = () => {
            UiManager_1.UiManager.OpenView("FeiXuePreheatRewardView", this.CNe)
        }, this.x4t = () => {
            this.CloseMe()
        }, this.SY_ = () => {
            var i = this.CNe.GetHelpId();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(i)
        }, this.SvC = () => {
            this.UiViewSequence.HideSequenceName = "HideView_02", ControllerHolder_1.ControllerHolder.InfoDisplayController.OpenInfoDisplay(FeiXueDefine_1.FEIXUE_JUMP_ITEM_ID)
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
            [29, this.SvC]
        ]
    }
    OnBeforeShow() {
        this.UiViewSequence.HideSequenceName = "HideView_01"
    }
    async OnBeforeStartAsync() {
        this.n$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.s$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.a$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.h$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.l$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this._$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.u$g = new FeiXueDayLeftPanel_1.FeiXueDayLeftPanel, this.c$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.d$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.m$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.f$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.g$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.C$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.p$g = new FeiXueDayRightPanel_1.FeiXueDayRightPanel, this.sfm = new FeiXueGoBtnItem_1.FeiXueGoBtnItem, this.yvC = new FeiXueCheckDetailItem_1.FeiXueCheckDetailItem, await Promise.all([this.n$g.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.s$g.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()), this.a$g.CreateThenShowByActorAsync(this.GetItem(8).GetOwner()), this.h$g.CreateThenShowByActorAsync(this.GetItem(11).GetOwner()), this.l$g.CreateThenShowByActorAsync(this.GetItem(14).GetOwner()), this._$g.CreateThenShowByActorAsync(this.GetItem(17).GetOwner()), this.u$g.CreateThenShowByActorAsync(this.GetItem(20).GetOwner()), this.c$g.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), this.d$g.CreateThenShowByActorAsync(this.GetItem(6).GetOwner()), this.m$g.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()), this.f$g.CreateThenShowByActorAsync(this.GetItem(12).GetOwner()), this.g$g.CreateThenShowByActorAsync(this.GetItem(15).GetOwner()), this.C$g.CreateThenShowByActorAsync(this.GetItem(18).GetOwner()), this.p$g.CreateThenShowByActorAsync(this.GetItem(21).GetOwner()), this.sfm.CreateThenShowByActorAsync(this.GetItem(26).GetOwner()), this.yvC.CreateThenShowByActorAsync(this.GetButton(29).GetOwner())]), this.v$g = [this.n$g, this.s$g, this.a$g, this.h$g, this.l$g, this._$g, this.u$g], this.S$g = [this.c$g, this.d$g, this.m$g, this.f$g, this.g$g, this.C$g, this.p$g], this.y$g = [this.GetSprite(1), this.GetSprite(4), this.GetSprite(7), this.GetSprite(10), this.GetSprite(13), this.GetSprite(16), this.GetSprite(19)], this.RootActor?.OnSequencePlayEvent.Bind(this.AIf)
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.x4t), this.lqe.SetHelpBtnActive(!0), this.lqe.SetHelpCallBack(this.SY_), this.CNe = this.OpenParam, this.CNe && (this.M$g(), this.E$g(), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe))
    }
    OnAfterPlayStartSequence() {
        this.kMC()
    }
    async kMC() {
        var i, e;
        this.CNe && (i = this.CNe.GetLastFinishedTaskIndex(), e = this.CNe.GetFirstDoingTaskIndex(), 0 <= i && !this.CNe.GetHasPlayFinishAnimation(i) && (this.CNe.SetHasPlayFinishAnimation(i), await this.qMC(i)), 0 <= e && !this.CNe.GetHasPlaySearchInAnimation(e) && (this.CNe.SetHasPlaySearchInAnimation(e), await this.OMC(e)), 0 <= e && this.GMC(e), this.CNe.IsAllTaskDone()) && !this.CNe.GetHasPlayAllDoneAnimation() && (this.CNe.SetHasPlayAllDoneAnimation(), await this.FMC())
    }
    async FMC() {
        await this.SPe.PlaySequenceAsync("Done_All", new CustomPromise_1.CustomPromise)
    }
    NMC(i) {
        return this.BMC[i] ?? "Done_1"
    }
    async qMC(i) {
        var e = this.NMC(i),
            e = (await this.SPe.PlaySequenceAsync(e, new CustomPromise_1.CustomPromise), this.CNe.GetTaskDataList());
        this.v$g[i].SetPanelItemActive(!0), this.T$g(e), await this.S$g[i].PlayDoneSequence()
    }
    async OMC(i) {
        await this.S$g[i].PlaySearchInSequence()
    }
    async GMC(i) {
        await this.S$g[i].PlaySearchingLoopSequence()
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    M$g() {
        var i = this.CNe.GetTaskDataList();
        this.I$g(i), this.T$g(i), this.R$g(i)
    }
    I$g(i) {
        if (i.length === this.v$g.length) {
            const t = this.CNe.GetLastFinishedTaskIndex();
            var e = 0 <= t && !this.CNe.GetHasPlayFinishAnimation(t);
            this.CNe.IsAllTaskDone() && !e ? this.v$g.forEach(i => {
                i.SetAllFinishState()
            }) : i.forEach((i, e) => {
                e === t && !this.CNe.GetHasPlayFinishAnimation(t) ? this.v$g[e].SetPanelItemActive(!1) : this.v$g[e].SetPanelItemActive(i.IsUnclaimed || i.IsFinished)
            })
        }
    }
    T$g(i) {
        if (i.length === this.y$g.length) {
            const t = this.CNe.GetLastFinishedTaskIndex();
            i.forEach((i, e) => {
                e === t && !this.CNe.GetHasPlayFinishAnimation(t) ? this.y$g[e].SetUIActive(!1) : this.y$g[e].SetUIActive(i.IsUnclaimed || i.IsFinished)
            })
        }
    }
    R$g(t) {
        if (t.length === this.S$g.length) {
            var s = this.CNe.GetLastFinishedTaskIndex(),
                h = this.CNe.GetFirstDoingTaskIndex();
            for (let e = 0; e < t.length; e++) {
                var n = t[e];
                let i = n.IsDoing ? 1 : n.IsUnclaimed || n.IsFinished ? 2 : 0;
                (e !== s || this.CNe.GetHasPlayFinishAnimation(s)) && (e !== h || this.CNe.GetHasPlaySearchInAnimation(h)) || (i -= 1), this.S$g[e].SetPanelItemActive(i)
            }
        }
    }
    E$g() {
        var i = this.CNe.IsAllTaskDone(),
            e = (this.GetItem(24).SetUIActive(this.CNe.IsExistClaimableTask()), this.GetText(25).SetText(this.CNe.GetFinishedTaskNum() + "/" + this.CNe.GetTotalTaskNum()), i && this.CNe.GetHasPlayAllDoneAnimation());
        e ? this.GetItem(26).SetUIActive(!1) : (this.GetItem(26).SetUIActive(!0), (i = i ? this.CNe.GetLastTaskData() : this.CNe.GetBtnGoShowTaskData()) && this.sfm.RefreshBtnView(i, this.CNe)), this.yvC?.SetUiActive(e), this.GetItem(30).SetUIActive(!e), this.GetItem(27).SetUIActive(e), this.GetItem(28).SetUIActive(!e)
    }
}
exports.FeiXuePreheatMainView = FeiXuePreheatMainView;
//# sourceMappingURL=FeiXuePreheatMainView.js.map