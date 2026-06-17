"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineTimeLinePanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    QuestMultiLineDefine_1 = require("../../QuestMultiLineDefine"),
    QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils"),
    QuestMultiLineTimePointItem_1 = require("./QuestMultiLineTimePointItem");
class QuestMultiLineTimeLinePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Lbp = void 0, this.Mwp = void 0, this.Ewp = void 0, this.Iwp = 0, this.xqe =
            void 0, this.eS0 = void 0, this.tS0 = void 0, this.$pt = void 0, this.atv = 0, this.htv = 0, this
            .qLn = () => {
                var i = this.Iwp - 1;
                this.Mwp[i]?.IsUnLock && (this.Iwp = i, this.xqe.ScrollTo(this.xqe.GetScrollItemByIndex(this
                        .Iwp)
                    .GetRootItem()), this.xqe?.SelectGridProxy(this.Iwp, !1), this.Ewp?.(this.Mwp[this
                    .Iwp]), this.RefreshLeftRightBtnState())
            }, this.GLn = () => {
                var i = this.Iwp + 1;
                this.Mwp[i]?.IsUnLock && (this.Iwp = i, this.xqe.ScrollTo(this.xqe.GetScrollItemByIndex(this
                        .Iwp)
                    .GetRootItem()), this.xqe?.SelectGridProxy(this.Iwp, !1), this.Ewp?.(this.Mwp[this
                    .Iwp]), this.RefreshLeftRightBtnState())
            }, this.OnClickTimePoint = i => {
                this.SelectTimePoint(i) && this.Ewp?.(i)
            }, this.Ga_ = () => {
                this.iS0()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.qLn],
            [4, this.GLn]
        ]
    }
    async OnBeforeStartAsync() {}
    OnStart() {
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), () => {
                var i = new QuestMultiLineTimePointItem_1.QuestMultiLineTimePointItem;
                return i.SetFunction(this.OnClickTimePoint), i
            }), this.eS0 = this.GetItem(6), this.tS0 = this.GetItem(7), this.eS0?.SetUIActive(!1), this.tS0
            ?.SetUIActive(!1), this.xqe.BindScrollValueChange(this.Ga_), this.$pt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.GetRootItem());
        var i = this.ltv(),
            i = (i && (this.atv = i.GetWidth()), this.GetRootItem());
        i && (this.htv = i.GetWidth())
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0
    }
    async RefreshTimeLine(i) {
        this.Lbp = i, this.Mwp = QuestMultiLineUtils_1.QuestMultiLineUtils.GetUnlockTimePointData(this.Lbp),
            await this.xqe?.RefreshByDataAsync(this.Mwp), this._tv(), this.RefreshLeftRightBtnState(), this
            .iS0()
    }
    _tv() {
        var i = this.ltv(),
            t = this.GetHorizontalLayout(1),
            e = this.GetRootItem(),
            s = this.Mwp,
            h = this.xqe?.GetItemByIndex(0);
        i && t && e && s && h && !(this.atv <= 0) && 0 !== (s = s.length) && ((s = s * h.GetWidth() + (s - 1) *
                t.GetSpacing() + (h = t.GetPadding())
                .Left + h.Right) <= this.atv ? (t = this.atv - s, i.SetWidth(s), e.SetWidth(this.htv - t)) :
            (i.SetWidth(this.atv), e.SetWidth(this.htv)))
    }
    ltv() {
        return this.GetScrollViewWithScrollbar(0)
            ?.GetOwner()
            ?.K2_GetRootComponent()
    }
    RefreshLeftRightBtnState() {
        var i = this.Mwp ?? [],
            t = this.Iwp <= 0,
            i = !!i[this.Iwp + 1]?.IsUnLock;
        this.GetButton(3)
            .SetSelfInteractive(!t), this.GetButton(4)
            .SetSelfInteractive(i)
    }
    SetTimePointFunction(i) {
        this.Ewp = i
    }
    SelectTimePoint(i) {
        var t;
        return !!i.IsUnLock && !(!(t = this.Mwp)
            ?.length || !this.xqe || (t = t.indexOf(i)) < 0 || (this.Iwp = t, this.xqe.SelectGridProxy(this
                .Iwp, !1), this.RefreshLeftRightBtnState(), this.iS0(), 0))
    }
    GetGuideTimePointUiItem(i) {
        var t = this.Mwp;
        if (t?.length && this.xqe && !(i < 0 || i >= t.length)) {
            t = this.xqe.GetScrollItemByIndex(i)
                ?.GetRootItem();
            if (t) return this.xqe.LateScrollTo(t, void 0, !1), t
        }
    }
    ScrollTimePointToViewportCenter(i) {
        var t = this.Mwp;
        t?.length && this.xqe && ((t = t.indexOf(i)) < 0 || (i = this.xqe.GetScrollItemByIndex(t)
            ?.GetRootItem()) && this.xqe.LateScrollTo(i, void 0, !1))
    }
    iS0() {
        if (this.xqe) {
            var h = this.Mwp ?? [];
            let t = void 0,
                e = void 0;
            var r = ModelManager_1.ModelManager.QuestMultiLineModel;
            for (let i = 0; i < h.length; i++) {
                var n = h[i];
                n.IsUnLock && r?.GetTimePointRedDot(n.Id) && (n = this.xqe.GetItemByIndex(i)) && (t = t || n,
                    e = n)
            }
            let i = !1,
                s = !1;
            t && (i = 1 === this.xqe.IsItemFullyOutOfViewport(t, QuestMultiLineDefine_1
                    .TIME_LINE_SCROLL_TOLERANCE)), e && (s = 2 === this.xqe.IsItemInViewport(e,
                    QuestMultiLineDefine_1.TIME_LINE_SCROLL_TOLERANCE)), this.eS0?.SetUIActive(s), this.tS0
                ?.SetUIActive(i)
        }
    }
    async PlayShowAnimAsync() {
        var i;
        this.RootItem?.SetUIActive(!0), this.$pt && (i = new CustomPromise_1.CustomPromise, await this.$pt
            .PlaySequenceAsync("Start", i))
    }
}
exports.QuestMultiLineTimeLinePanel = QuestMultiLineTimeLinePanel;
//# sourceMappingURL=QuestMultiLineTimeLinePanel.js.map
