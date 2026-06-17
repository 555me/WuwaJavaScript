"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PersonalCardView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    BackgroundCardById_1 = require("../../../../Core/Define/ConfigQuery/BackgroundCardById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    PersonalController_1 = require("../Controller/PersonalController"),
    PersonalCardItem_1 = require("./PersonalCardItem");
class PersonalCardView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.xqe = void 0, this.m8t = void 0, this.E6d = void 0, this.p5i = void 0, this
            .lqe = void 0, this.uHt = () => {
                var t = this.fwd();
                this.xqe.RefreshByData(t), this.xqe.SelectGridProxy(0), this.xqe.ScrollToGridIndex(0), this.I6d(
                        this.E6d), ControllerHolder_1.ControllerHolder.UiNavigationNewController
                    .SetNavigationFocusForView(this.xqe.GetGridByDisplayIndex(0), !0)
            }, this.p5t = () => {
                PersonalController_1.PersonalController.SendChangeCardRequest(this.E6d.CardId), UiManager_1
                    .UiManager.CloseView("PersonalEditView"), UiManager_1.UiManager.CloseView(
                        "PersonalOptionView")
            }, this.Jvt = () => {
                this.CloseMe()
            }, this.qha = () => {
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.E6d.CardId)
            }, this.Y5i = () => {
                var t = new PersonalCardItem_1.PersonalCardItem;
                return t.SetToggleCallBack(this.Oha), t.SetNeedShowRedDot(!1), t.SetIsOtherCardItem(this.p5i
                    ?.IsOtherData ?? !1), t
            }, this.Oha = (t, e) => {
                this.E6d = e;
                var i = this.p5i.CardDataList,
                    r = i.length;
                for (let t = 0; t < r; t++) {
                    var s = i[t];
                    if (s.CardId === this.E6d.CardId && s.IsUnLock && !s.IsRead) {
                        PersonalController_1.PersonalController.SendReadCardRequest(this.E6d.CardId);
                        break
                    }
                }
                this.xqe.SelectGridProxy(t), this.RefreshCardInfo(this.E6d), this.I6d(this.E6d)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [9, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [10, UE.UIInteractionGroup]
        ], this.BtnBindInfo = [
            [8, this.qha]
        ]
    }
    OnStart() {
        var t;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(7)), this.lqe.SetCloseCallBack(this
            .Jvt), this.p5i = this.OpenParam, this.p5i ? (this.m8t = new ButtonItem_1.ButtonItem(this.GetButton(
                        9)
                    .RootUIComp), this.xqe = new LoopScrollView_1.LoopScrollView(this
                    .GetLoopScrollViewComponent(0), this.GetItem(1)
                    .GetOwner(), this.Y5i), t = this.fwd(), this.GetItem(6)
                .SetUIActive(0 < t.length), this.xqe.RefreshByData(t), 0 < t.length && (this.xqe
                    .SelectGridProxy(0), this.E6d = t[0], this.RefreshCardInfo(this.E6d)), this.p5i
                .IsOtherData ? this.m8t.SetUiActive(!1) : (this.m8t.SetUiActive(!0), this.I6d(this.E6d), this
                    .m8t.SetFunction(this.p5t))) : Log_1.Log.CheckError() && Log_1.Log.Error("Personal", 58,
                "PersonalCardView Invalid OpenParam")
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCardChange, this.uHt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCardChange, this.uHt)
    }
    RefreshCardInfo(t) {
        t = BackgroundCardById_1.configBackgroundCardById.GetConfig(t.CardId);
        this.SetTextureByPath(t.CardPath, this.GetTexture(2)), this.GetText(3)
            .ShowTextNew(t.Title), this.GetText(4)
            .ShowTextNew(t.AttributesDescription), this.GetText(5)
            .ShowTextNew(t.Tips)
    }
    I6d(t) {
        var e = t.CardId === this.p5i.CurCardId,
            t = t.IsUnLock && !e,
            t = (this.m8t.SetEnableClick(t), this.GetInteractionGroup(10)
                .SetInteractable(t), e ? "Text_InUse_Text" : "ConfirmBox_173_ButtonText_1");
        this.m8t.SetLocalTextNew(t)
    }
    fwd() {
        var e = [...this.p5i.GetCardList(!0)],
            i = e.findIndex(t => t.CardId === this.p5i.CurCardId);
        if (!(i <= 0 || e.length <= i)) {
            var t = e[i];
            for (let t = i; 0 < t; t--) e[t] = e[t - 1];
            e[0] = t
        }
        return e
    }
    OnBeforeDestroy() {
        this.xqe && (this.xqe.ClearGridProxies(), this.xqe = void 0)
    }
}
exports.PersonalCardView = PersonalCardView;
//# sourceMappingURL=PersonalCardView.js.map
