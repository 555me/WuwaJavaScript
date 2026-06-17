"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksSelectRoleView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    UiCameraAnimationController_1 = require("../../../UiCameraAnimation/UiCameraAnimationController"),
    UiCameraAnimationManager_1 = require("../../../UiCameraAnimation/UiCameraAnimationManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    DrinksDefine_1 = require("../DrinksDefine"),
    DrinksRoleSelectItem_1 = require("./Item/DrinksRoleSelectItem"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation");
class DrinksSelectRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CaptionItem = void 0, this.tFe = void 0, this.bOe = void 0, this.wVl = void 0,
            this.QZt = -1, this.d3f = void 0, this.yZf = !0, this.m8t = void 0, this.sXg = !1, this.Yai = e => {
                this.QZt = e, this.tFe.RefreshWithoutDataSync(), this.RefreshRoleSelect()
            }, this.gDf = e => this.QZt === e, this.JGe = () => new CommonItemSmallItemGrid_1
            .CommonItemSmallItemGrid, this.uyi = () => {
                var e = new DrinksRoleSelectItem_1.DrinksRoleSelectItem;
                return e.IsSelectOnCb = this.gDf, e.OnToggleStateChangeFunction = this.Yai, e
            }, this.J2i = () => {
                ModelManager_1.ModelManager.DrinksModel.GetSceneController()
                    .ShowNpc(), ModelManager_1.ModelManager.DrinksModel.EntityHideOnCloseInviteView(),
                    UiManager_1.UiManager.ResetToBattleView()
            }, this.iGu = () => {
                this.yZf = !1, UiLayer_1.UiLayer.SetShowMaskLayer("DrinksSelectRoleView", !0);
                var e = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(this.QZt),
                    i = this.OpenParam;
                ControllerHolder_1.ControllerHolder.DrinksController.SelectRoleAndPlaySeq(e.RoleId, i)
                    .then(e => {
                        this.sXg = e
                    })
            }, this.Dzf = () => {
                var e = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(this.QZt),
                    i = ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkMix(e.DrinksFavor),
                    t = ModelManager_1.ModelManager.DrinksModel.GetDrinksConfigById(i.MixArray[0]),
                    i = ModelManager_1.ModelManager.DrinksModel.GetDrinksConfigById(i.MixArray[1]),
                    t = {
                        Data: {
                            RequireId: 0,
                            DrinkBase: [t.GetMenuBaseId(), i.GetMenuBaseId()],
                            Batching: e.DrinksFavorBatching,
                            Ornament: e.DrinksFavorOrnament
                        },
                        RoleId: e.RoleId,
                        IsGamePlay: !1
                    };
                UiManager_1.UiManager.OpenView("DrinksShowView", t)
            }, this.K4g = () => {
                var e = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(this.QZt);
                ControllerHolder_1.ControllerHolder.DrinksController.RequestMixDrinkRoleReward(this.QZt, e
                        .RoleId)
                    .then(e => {
                        e && this.jqe()
                    })
            }, this.djo = () => {
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewChange, this.djo), UiLayer_1
                    .UiLayer.SetShowMaskLayer("DrinksSelectRoleView", !1)
            }, this.ERf = () => {
                var e = [];
                for (const i of ConfigManager_1.ConfigManager.DrinksConfig.GetAllInvite()) e.push(i.Id);
                this.tFe.RefreshByData(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.UIScrollViewWithScrollbarComponent],
            [11, UE.UIItem],
            [12, UE.UISprite],
            [13, UE.UISprite],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIButtonComponent],
            [17, UE.UINiagara],
            [18, UE.UIButtonComponent],
            [19, UE.UIItem]
        ], this.BtnBindInfo = [
            [16, this.Dzf],
            [18, this.K4g]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotViewChange, this.djo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnDrinksUnlockClickedNotify, this.ERf), this.yZf = !0
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDrinksUnlockClickedNotify, this.ERf), this
            .yZf && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotViewChange, this.djo)
    }
    async OnBeforeStartAsync() {
        this.wVl = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, await this.wVl
            .CreateThenShowByActorAsync(this.GetItem(15)
                .GetOwner()), this.wVl.SetButtonVisible(!1), this.CaptionItem = new PopupCaptionItem_1
            .PopupCaptionItem(this.GetItem(0)), this.CaptionItem.SetCloseCallBack(this.J2i), this.CaptionItem
            .SetHelpBtnActive(!0), this.CaptionItem.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(DrinksDefine_1
                    .DRINKS_HELP_ID)
            }), this.tFe = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.uyi), this.bOe =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(10), this.JGe)
    }
    OnStart() {
        this.m8t = new ButtonItem_1.ButtonItem(this.GetItem(14)), this.m8t.SetFunction(this.iGu), this
            .InitRoleSelect();
        var e = ModelManager_1.ModelManager.DrinksModel.GetCameraNameByLevelId(this.QZt);
        this.d3f = e
    }
    OnBeforeShow() {
        this.PauseTimeDilation(), ModelManager_1.ModelManager.DrinksModel.GetSceneController()
            .HideNpc(), UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor(), this.ERf(),
            this.RefreshRoleSelect(!0), ModelManager_1.ModelManager.DrinksModel.EntityShowOnOpenInviteView()
    }
    OnBeforeHide() {
        this.sXg ? this.sXg = !1 : UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor(), this
            .ResumeTimeDilation()
    }
    PauseTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("DrinksSelectRoleView")
    }
    ResumeTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("DrinksSelectRoleView")
    }
    InitRoleSelect() {
        var e = [];
        for (const i of ConfigManager_1.ConfigManager.DrinksConfig.GetAllInvite()) ModelManager_1.ModelManager
            .DrinksModel.CheckLevelIsUnlock(i.Id) && (this.QZt = i.Id), e.push(i.Id); - 1 === this.QZt && (this
            .QZt = e[0]), this.tFe.RefreshByData(e, void 0, !0)
    }
    RefreshRoleSelect(e = !1) {
        var i = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(this.QZt),
            t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i.RoleId),
            n = ModelManager_1.ModelManager.DrinksModel.GetCameraNameByLevelId(this.QZt),
            n = (this.d3f = n, e || this.f3f(), this.GetText(3)
                .ShowTextNew(t.Name), ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkMix(i.DrinksFavor)),
            e = ModelManager_1.ModelManager.DrinksModel.CheckLevelIsUnlock(this.QZt);
        let r = !1;
        var t = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetDrinksProgressMap(),
            a = (e ? (a = t.get(i.RoleId), r = a?.MaxLike ?? !1, this.iBg()) : this.wVl.SetTextByTextId(i
                    .LockTxt), this.GetText(6)
                .changeColor),
            a = (this.GetText(6)
                ?.SetChangeColor(r, a), this.GetItem(8)
                ?.SetUIActive(!r), this.GetTexture(9)
                ?.SetUIActive(r), this.GetSprite(4)
                ?.SetUIActive(!r), this.GetItem(5)
                ?.SetUIActive(r), this.GetButton(16)
                ?.RootUIComp.SetUIActive(r), this.m8t.SetUiActive(e), t.has(i.RoleId) ? "Drinks_Button_Next" :
                "Drinks_Button_First");
        this.m8t.SetLocalTextNew(a), this.wVl.SetUiActive(!e), r ? (this.SetTextureByPath(n.Icon, this
                .GetTexture(9)), this.GetText(6)
            .ShowTextNew(n.Name), this.GetText(7)
            .ShowTextNew(i.DrinksUnlock)) : (this.GetText(6)
            .SetText("???"), this.GetText(7)
            .ShowTextNew(i.DrinksLock)), this.jqe()
    }
    jqe() {
        var e = ModelManager_1.ModelManager.DrinksModel.CheckLevelIsUnlock(this.QZt),
            i = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfig(this.QZt);
        let t = !1,
            n = !1;
        e && (e = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetDrinksProgressMap()
            .get(i.RoleId), t = e?.FirstPass ?? !1, n = e?.RewardGet ?? !1, this.iBg());
        e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(i.FirstAward);
        this.GetSprite(12)
            ?.SetUIActive(!t), this.GetItem(19)
            ?.SetUIActive(t && !n), this.GetButton(18)
            ?.RootUIComp.SetUIActive(t && !n), this.GetSprite(13)
            ?.SetUIActive(n), this.bOe.RefreshByData(e, () => {
                this.bOe.GetScrollItemList()
                    .forEach(e => {
                        e.SetReceivedVisible(n)
                    })
            })
    }
    PushCameraHandle(e, i, t) {
        this.d3f && UiCameraAnimationController_1.UiCameraAnimationController.PushCameraHandle(this.d3f, i, t)
    }
    PopCameraHandle(e, i, t, n) {
        this.d3f && UiCameraAnimationController_1.UiCameraAnimationController.PopCameraHandle(this.d3f, i, t, n)
    }
    f3f() {
        this.d3f && UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByOpenView(this.d3f)
    }
    iBg() {
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .DrinksUnlockLevelClicked);
        let i = !1;
        if (e && e.has(this.QZt) || (i = !0), e) {
            if (e.has(this.QZt)) return;
            e.add(this.QZt), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .DrinksUnlockLevelClicked, e)
        } else LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .DrinksUnlockLevelClicked, new Set([this.QZt]));
        i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDrinksUnlockClickedNotify)
    }
}
exports.DrinksSelectRoleView = DrinksSelectRoleView;
//# sourceMappingURL=DrinksSelectRoleView.js.map
