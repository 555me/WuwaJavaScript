"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LifePointDrawItem = exports.LifePointDrawEntranceView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LifePointDrawViewModel_1 = require("./LifePointDrawViewModel");
class LifePointDrawEntranceView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.DPu = void 0, this.BPu = [], this.lqe = void 0, this.AMo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.DPu = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe
            .SetTitle(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Activity_105600001_Title") ?? ""),
            this.lqe.SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this.AMo);
        var i = [];
        let t = 0;
        for (let e = 2; e <= 8; e++) {
            var r = new LifePointDrawItem,
                s = (r.SetIndex(t), this.GetItem(e));
            i.push(r.CreateThenShowByResourceIdAsync("UiItem_ColorLevelItem", s)), t++, this.BPu.push(r)
        }
        await Promise.all(i)
    }
    OnBeforeShow() {
        this.RefreshView(), this.FNu()
    }
    RefreshView() {
        var i = ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointEntranceById(this.DPu.Id)
            .GroupList,
            t = i.length,
            r = this.BPu.length;
        for (let e = 0; e < r; e++) e < t ? (this.BPu[e].RefreshView(i[e], this.DPu), this.BPu[e].SetUiActive(!
            0), this.BPu[e].PlaySequence("Start")) : this.BPu[e].SetUiActive(!1);
        this.Qbe()
    }
    FNu() {
        var i = ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointEntranceById(this.DPu.Id)
            .GroupList,
            t = i.length;
        let r = 0;
        for (let e = 0; e < t; e++)
            if (!ModelManager_1.ModelManager.LifePointDrawModel.GetGroupRewardState(this.DPu.Id, i[e])) {
                r = e;
                break
            } const e = this.GetScrollViewWithScrollbar(1),
            s = r / t;
        s < 0 || e.OnLateUpdate.Bind(() => {
            e.SetScrollProgress(1 - s), e.OnLateUpdate.Unbind()
        })
    }
    Qbe() {
        var e = ModelManager_1.ModelManager.LifePointDrawModel.GetProgressByActivityId(this.DPu.Id,
            "Colorful_Finish_Progress");
        this.GetText(9)
            ?.SetText(e)
    }
}
exports.LifePointDrawEntranceView = LifePointDrawEntranceView;
class LifePointDrawItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.kPu = !1, this._Dt = 0, this.DPu = void 0, this.YP =
    () => {
            var e = this.DPu.Id,
                i = this._Dt;
            ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i) ? ((e =
                        new LifePointDrawViewModel_1.LifePointDrawDetailViewModel)
                    .GroupId = this._Dt, e.LifePointDrawActivityData = this.DPu, UiManager_1.UiManager
                    .OpenView("LifePointDrawDetailView", e)) : ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId("Colorful_Challenge_LockTime")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UISprite],
            [10, UE.UITexture],
            [11, UE.UITexture],
            [12, UE.UISprite],
            [13, UE.UIText],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIText],
            [19, UE.UIText],
            [20, UE.UISpriteTransition],
            [21, UE.UISpriteTransition],
            [22, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.YP]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.GetButton(0)
            .RootUIComp)
    }
    PlaySequence(e) {
        this.$pt && this.$pt.PlaySequence(e)
    }
    SetIndex(e) {
        this.kPu = e % 2 == 0
    }
    RefreshView(e, i) {
        this._Dt = e, this.DPu = i, this.OPu(i.Id, e), this.qPu(i.Id, e), this.RZu(i.Id, e), this.FPu(i.Id, e),
            this.NPu(i.Id, e), this.VPu(i.Id, e), this.jPu(i.Id, e), this.P5e(e), this.HPu(i.Id, e), this.$Pu(i
                .Id, e), this.WPu(i.Id, e), this.BNe(e)
    }
    BNe(e) {
        RedDotController_1.RedDotController.UnBindGivenUi("LifePointDrawGroupRedDot", this.GetItem(17), e),
            RedDotController_1.RedDotController.BindRedDot("LifePointDrawGroupRedDot", this.GetItem(17), void 0,
                e)
    }
    qPu(e, i) {
        e = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i), i = this.kPu;
        this.GetItem(4)
            .SetUIActive(e && i), this.GetItem(5)
            .SetUIActive(e && !i), this.GetItem(6)
            .SetUIActive(!e && i), this.GetItem(7)
            .SetUIActive(!e && !i)
    }
    async RZu(e, i) {
        e = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i);
        let t = "",
            r = (t = e ? ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointGroupByGroupId(i)
                .HighlightEntranceResource : ConfigManager_1.ConfigManager.LifePointDrawConfig
                .GetLifePointGroupByGroupId(i)
                .LockHighlightEntranceResource, await this.SetSpriteTransitionByPath(t, this
                    .GetUiSpriteTransition(20), 1), await this.SetSpriteTransitionByPath(t, this
                    .GetUiSpriteTransition(20), 2), "");
        r = e ? ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointGroupByGroupId(i)
            .EntracneGroupNumResource : ConfigManager_1.ConfigManager.LifePointDrawConfig
            .GetLifePointGroupByGroupId(i)
            .LockEntracneGroupNumResource, await this.SetSpriteTransitionByPath(r, this.GetUiSpriteTransition(
                20), 0)
    }
    OPu(e, i) {
        e = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i) ? "T_ColorBoardUnLock" :
            "T_ColorBoardLock", i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetTextureByPath(i, this.GetTexture(3))
    }
    NPu(e, i) {
        e = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i);
        this.GetItem(1)
            ?.SetUIActive(e), this.GetItem(2)
            ?.SetUIActive(!e)
    }
    FPu(e, i) {
        e = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i);
        this.GetSprite(9)
            ?.SetChangeColor(e, this.GetSprite(9)
                .changeColor), this.GetTexture(10)
            ?.SetChangeColor(e, this.GetTexture(10)
                .changeColor), this.GetTexture(11)
            ?.SetChangeColor(e, this.GetTexture(10)
                .changeColor)
    }
    VPu(e, i) {
        e = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i);
        this.GetSprite(12)
            .SetUIActive(e), this.GetItem(22)
            .SetUIActive(!e)
    }
    jPu(e, i) {
        e = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i) ? "654A17" : "354061";
        this.GetText(13)
            .outlineColor = UE.Color.FromHex(e)
    }
    P5e(e) {
        e = ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointGroupByGroupId(e)
            .Name;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), e)
    }
    HPu(e, i) {
        var t = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i),
            e = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupRewardState(e, i),
            i = t && e,
            e = t && !e,
            t = !t;
        this.GetItem(14)
            .SetUIActive(i), this.GetItem(15)
            .SetUIActive(e), this.GetItem(16)
            .SetUIActive(t)
    }
    $Pu(e, i) {
        var t = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i),
            r = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupRewardState(e, i);
        t && !r ? (t = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupRewardProgress(e, i), this
                .GetText(18)
                .SetText(t)) : this.GetText(18)
            .SetText("")
    }
    WPu(e, i) {
        ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockState(e, i) ? this.GetText(19)
            .SetText("") : (e = ModelManager_1.ModelManager.LifePointDrawModel.GetGroupUnlockTime(e, i), i =
                TimeUtil_1.TimeUtil.GetRemainTimeDataFormat(e - TimeUtil_1.TimeUtil.GetServerTime()), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(19), "LifePointUnlockText", i.CountDownText))
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("LifePointDrawGroupRedDot", this.GetItem(17), this
            ._Dt)
    }
}
exports.LifePointDrawItem = LifePointDrawItem;
//# sourceMappingURL=LifePointDrawEntranceView.js.map
