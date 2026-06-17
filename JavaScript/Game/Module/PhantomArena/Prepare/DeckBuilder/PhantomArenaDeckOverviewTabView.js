"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaDeckOverviewTabView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    PhantomArenaController_1 = require("../../PhantomArenaController"),
    PhantomArenaChildViewBase_1 = require("../PhantomArenaChildViewBase"),
    PhantomArenaDeckOverviewItem_1 = require("./PhantomArenaDeckOverviewItem");
class PhantomArenaDeckOverviewTabView extends PhantomArenaChildViewBase_1.PhantomArenaChildViewBase {
    constructor() {
        super(...arguments), this.Hlu = void 0, this.M61 = () => {
            var t = new PhantomArenaDeckOverviewItem_1.PhantomArenaDeckOverviewItem;
            return t.OnToggleSelect = this.E61, t.ActivityId = this.ActivityId, t
        }, this.E61 = t => {
            this.SelectDeckByIndex(t)
        }, this.I61 = () => {
            const e = this.ViewModel.EditableDeckList[this.ViewModel.SelectedDeckIndex];
            var t, i;
            e.GetDeckServerId() < 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                "PhantomBattle_1070") : this.ViewModel && ((t = new ConfirmBoxDefine_1
                    .ConfirmBoxDataNew(315))
                .FunctionMap.set(2, () => {
                    var t = e.GetDeckServerId();
                    PhantomArenaController_1.PhantomArenaController.CardGroupDeleteRequest(t, this
                        .ActivityId, t => {
                            var i = this.ViewModel.UsedDeckIndex;
                            0 <= i && (i === t ? this.ViewModel.UsedDeckIndex = -1 : t < i &&
                                    this.ViewModel.UsedDeckIndex--), this.ViewModel
                                ?.UpdateEditableDeckList(), this.RefreshDeckInfoLayout(), this
                                .ViewModel.ReportDeckDelete(e)
                        })
                }), i = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this
                    .ActivityId), PhantomArenaController_1.PhantomArenaController
                .OpenPhantomArenaConfirmBoxView(t, i))
        }, this.T61 = () => {
            if (this.ViewModel?.RecommendDeck) this.IYm(this.ViewModel.RecommendDeck);
            else {
                var t = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this
                        .ActivityId) ? "PhantomArenaNewDeckBuilderTabView" :
                    "PhantomArenaDeckBuilderTabView",
                    i = this.ViewModel.EditableDeckList[this.ViewModel.SelectedDeckIndex];
                if (i) {
                    const e = this.ViewModel?.CreateTempDeckFromDeck(i);
                    e && (this.ViewModel?.StartEditDeck(e), this.OpenChildView(t))
                } else {
                    const e = this.ViewModel?.CreateEmptyTempDeck();
                    void(e && (this.ViewModel?.StartEditDeck(e), this.OpenChildView(t)))
                }
            }
        }, this.Efu = (t, i) => {
            const e = () => {
                this.ViewModel?.UpdateEditableDeckList(), this.ViewModel.RecommendDeck = void 0, this
                    .RefreshDeckInfoLayout(), this.RefreshButtonAndTip()
            };
            var s;
            i < 0 ? PhantomArenaController_1.PhantomArenaController.CardGroupAddRequest(t.GetName(), t
                .CoverToCardIdList(), this.ActivityId, () => {
                    e(), t && this.ViewModel.ReportDeckCreate(t)
                }) : (s = t.CoverToCardIdList(), PhantomArenaController_1.PhantomArenaController
                .CardGroupUpdateRequest(i, s, this.ActivityId, () => {
                    e(), t && this.ViewModel.ReportDeckCover(t)
                }))
        }, this.tWt = () => {
            var t = this.ViewModel.EditableDeckList[this.ViewModel.SelectedDeckIndex];
            t.GetDeckServerId() < 0 || t.GetTotalCardCount() <= 0 ? ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("PhantomBattle_1069") : (this.ViewModel
                    .DeckSelectedConfirmFlag = !0, this.ViewModel.UsedDeckIndex = this.ViewModel
                    .SelectedDeckIndex, this.CloseMe())
        }, this.AMo = () => {
            this.ViewModel.RecommendDeck = void 0, this.BackToLastView(), this.ViewModel
                .ResetOverrideCloseFunc()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [2, this.I61],
            [3, this.T61],
            [4, this.tWt]
        ]
    }
    OnStart() {
        super.OnStart(), this.Hlu = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this
            .GetItem(1)
            .GetOwner(), this.M61, !0)
    }
    OnBeforeShow() {
        this.ViewModel.SetViewTitle?.("PhantomArenaDeckOverviewTabView_Name");
        var t = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this.ActivityId);
        this.ViewModel.SetViewHelpId?.(t ? 481 : 336), this.ViewModel.SetViewHelpBtnActive?.(!0), this.ViewModel
            .SetViewIcon?.("SP_IconSoundRemnantArena3"), this.ViewModel?.HideRoleTexture?.(!0), this
            .RefreshDeckInfoLayout(), this.RefreshButtonAndTip(), this.ViewModel && this.ViewModel
            .SetOverrideCloseFunc(this.AMo)
    }
    RefreshDeckInfoLayout() {
        this.Hlu.RefreshByData(this.ViewModel.EditableDeckList, !1, () => {
            this.Hlu.ScrollToGridIndex(this.ViewModel.SelectedDeckIndex, !1), this.Hlu.SelectGridProxy(
                this.ViewModel.SelectedDeckIndex)
        })
    }
    RefreshButtonAndTip() {
        var t = void 0 !== this.ViewModel?.RecommendDeck,
            i = (this.GetButton(4)
                .RootUIComp.SetUIActive(!!this.ViewModel?.CanShowSelectBtnInDeckOverviewTabView && !t), t ?
                "PhantomBattle_1140" : "PrefabTextItem_1635688567_Text");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), i), this.GetItem(5)
            ?.SetUIActive(!t), this.GetItem(6)
            ?.SetUIActive(t)
    }
    SelectDeckByIndex(t) {
        t < 0 || t >= this.ViewModel.EditableDeckList.length || (this.ViewModel.SelectedDeckIndex = t, this.Hlu
            .SelectGridProxy(t))
    }
    IYm(t) {
        var i, e;
        const s = this.ViewModel.EditableDeckList[this.ViewModel.SelectedDeckIndex].GetDeckServerId();
        0 <= s ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(414))
            .FunctionMap.set(2, () => {
                this.Efu(t, s)
            }), e = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this
            .ActivityId), PhantomArenaController_1.PhantomArenaController.OpenPhantomArenaConfirmBoxView(i,
                e)) : this.Efu(t, s)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return t && !(t.length <= 0) && "FirstDeck" === t[0] && (t = this.Hlu?.GetGridByDisplayIndex(0)) ? [t,
            t] : void 0
    }
}
exports.PhantomArenaDeckOverviewTabView = PhantomArenaDeckOverviewTabView;
//# sourceMappingURL=PhantomArenaDeckOverviewTabView.js.map
