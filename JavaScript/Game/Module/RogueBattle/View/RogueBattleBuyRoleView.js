"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleBuyRoleView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    MapRoguePanelFetter_1 = require("../../MapRogue/View/Components/MapRoguePanelFetter"),
    MapRogueTitleItem_1 = require("../../MapRogue/View/Components/MapRogueTitleItem"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    RogueBattleBuyRoleItem_1 = require("../Component/RogueBattleBuyRoleItem"),
    RogueBattleBuyRolePreviewPanel_1 = require("../Component/RogueBattleBuyRolePreviewPanel"),
    RogueBattleShopButton_1 = require("../Component/RogueBattleShopButton");
class RogueBattleBuyRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Svu = -1, this.Mvu = !1, this._Xe = 0, this.Evu = void 0, this.lqe = void 0,
            this.Ivu = void 0, this.Tvu = void 0, this.ZGe = void 0, this.c01 = void 0, this.JGn = () => {
                ControllerHolder_1.ControllerHolder.MapRogueController.OpenMapHelpView()
            }, this.d01 = () => {
                var t = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this._Xe);
                t && t.Select(Protocol_1.Aki.Protocol.pd1.Proto_GiveUp)
            }, this.vlo = () => {
                var t, e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this._Xe);
                e && ((t = e.Data.GEc.QEc)
                    .fm1 > ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t.mm1) ?
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "RogueBattle_RefreshItemNotEnough") : t.So1 >= t.yo1 ? ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId("RogueBattle_RefreshCountMax") : e.Select(
                        Protocol_1.Aki.Protocol.pd1.Proto_Refresh))
            }, this.bvu = () => {
                this.Mvu && this.Rvu()
            }, this.UIi = (t, e) => {
                var i, s = this.Svu;
                0 <= this.Svu && (i = this.Lvu(this.Svu), this.c01.IsGridDisplaying(i)) && this.c01
                    .UnsafeGetGridProxy(i)
                    ?.Deselect(this.Svu), this.Svu = t, this.c01.UnsafeGetGridProxy(this.Lvu(this.Svu))
                    ?.Select(t), this.ZGe.SetInteractive(!e.mIc?.O2s), this.Tvu.Refresh(e), this.z3e(!0), -1 ===
                    s ? (this.UiViewSequence?.StopSequenceByKey("Switch02", !1, !0), this.UiViewSequence
                        ?.StopSequenceByKey("Switch", !1, !0), this.UiViewSequence?.PlaySequence("Switch")) :
                    s !== this.Svu && (this.UiViewSequence?.StopSequenceByKey("Switch02", !1, !0), this
                        .UiViewSequence?.StopSequenceByKey("Switch", !1, !0), this.UiViewSequence?.PlaySequence(
                            "Switch02"))
            }, this.vIl = t => this.Svu === t, this.Bqe = () => {
                var t = new RogueBattleBuyRoleItem_1.RogueBattleBuyRoleGroupItem;
                return t.OnSelectCallback = this.UIi, t.IsSelectOn = this.vIl, t
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [9, this.bvu]
        ]
    }
    Lvu(t) {
        return Math.floor(t / 2)
    }
    Rvu() {
        var t;
        0 <= this.Svu && (t = this.Lvu(this.Svu), this.c01.IsGridDisplaying(t)) && this.c01.UnsafeGetGridProxy(
                t)
            ?.Deselect(this.Svu), this.Svu = -1, this.z3e(!1)
    }
    async OnBeforeStartAsync() {
        this._Xe = this.OpenParam;
        var t = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this._Xe),
            t = (t && (t.UpdateViewFunc = () => {
                this.RefreshRoleList()
            }, t.CloseViewFunc = () => {
                this.CloseMe()
            }), []);
        this.Evu = new MapRogueTitleItem_1.MapRogueTitleItem, t.push(this.Evu.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, t.push(this.lqe
                .CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), this.Ivu = new MapRoguePanelFetter_1.MapRoguePanelFetter, t.push(this.Ivu
                .CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner())), this.Tvu = new RogueBattleBuyRolePreviewPanel_1
            .RogueBattleBuyRolePreviewPanel(this._Xe), this.Tvu.BackBtnFunc = this.bvu, t.push(this.Tvu
                .CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner())), this.ZGe = new RogueBattleShopButton_1.RogueBattleShopButton, t.push(this.ZGe
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner())), this.c01 = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(2), this.GetItem(3)
                .GetOwner(), this.Bqe, !0), await Promise.all(t), await this.lqe.SetCurrencyItemList([
                ModelManager_1.ModelManager.MapRogueModel.GetRogueCurrencyItemId()
            ]), this.lqe.SetHelpCallBack(this.JGn), this.lqe.SetCloseCallBack(this.d01), this.lqe
            .SetHelpBtnActive(!0), this.UiViewSequence.AddSequenceFinishEvent("SwClose", () => {
                this.GetItem(7)
                    .SetUIActive(!1)
            }), this.ZGe.SetFunction(this.vlo), this.s7u(), await this.RefreshRoleList()
    }
    s7u() {
        this.Mvu = !1, this.lqe.SetCloseBtnActive(!0), this.lqe.SetHelpBtnActive(!0), this.GetItem(5)
            .SetUIActive(!0), this.GetItem(7)
            .SetUIActive(!1)
    }
    z3e(t) {
        this.Mvu === t || (this.Mvu = t, this.lqe.SetCloseBtnActive(!t), this.lqe.SetHelpBtnActive(!t), this
            .RefreshBtnRefresh(), this.UiViewSequence?.StopSequenceByKey("SwClose", !1, !0), this.GetItem(7)
            .SetUIActive(!0), t) || (this.Ivu.RefreshFetter(), this.UiViewSequence?.PlaySequence("SwClose"))
    }
    async RefreshRoleList() {
        var t = new UiAsyncTask_1.UiAsyncTask("RogueBattleBuyRoleView.RefreshRoleList", async () => {
            var t = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this._Xe);
            if (t) {
                var e = t.Data.GEc.QEc.fIc,
                    t = (this.RefreshBtnRefresh(), this.GetLoopScrollViewComponent(2)),
                    i = this.GetItem(3)
                    .GetWidth(),
                    s = t.GetViewport()
                    .GetUIItem()
                    .GetWidth(),
                    s = 2 * Math.floor(s / (i + t.SpacingHorizontal)),
                    o = Math.max(s, e.length),
                    h = [];
                for (let t = 0; t < o; t += 2) {
                    var r = new RogueBattleBuyRoleItem_1.RoleBuyInfoGroupData;
                    t < e.length && (r.Data1 = e[t]), t + 1 < e.length && (r.Data2 = e[t + 1]), h
                        .push(r)
                }
                await this.c01.RefreshByDataAsync(h, !0), this.Rvu()
            }
        });
        await this.RunAsyncTask(t)
    }
    RefreshBtnRefresh() {
        var t, e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this._Xe);
        e && (t = 0 < (e = e.Data.GEc.QEc)
            .yo1 && !this.Mvu, this.ZGe.SetActive(t), t) && (void 0 !== e.fm1 && (t = ModelManager_1
            .ModelManager.InventoryModel.GetItemCountByConfigId(e.mm1), this.ZGe.SetCostText(e.fm1
                .toString(), t < e.fm1)), this.ZGe.SetText("RogueBattle_BuyRole_RefreshCost", e.So1, e
            .yo1), void 0 !== e.mm1) && this.ZGe.SetCostItem(e.mm1)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var e;
        if (0 !== t.length) return "FirstRole" === (e = t[0]) ? this.c01?.UnsafeGetGridProxy(0)
            ?.GetGuideUiItemAndUiItemForShowEx(t) : "FirstFetter" === e ? this.Ivu
            ?.GetGuideUiItemAndUiItemForShowEx(t) : void 0
    }
}
exports.RogueBattleBuyRoleView = RogueBattleBuyRoleView;
//# sourceMappingURL=RogueBattleBuyRoleView.js.map
