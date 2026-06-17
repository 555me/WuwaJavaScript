"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PersonalRootView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    BackgroundCardById_1 = require("../../../../Core/Define/ConfigQuery/BackgroundCardById"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    CameraController_1 = require("../../../Camera/CameraController"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiBehaviorGachaSequence_1 = require("../../../Ui/Base/UiBehaviorGachaSequence"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    CommonInputViewController_1 = require("../../Common/InputView/Controller/CommonInputViewController"),
    PlayerTitleItem_1 = require("../../Common/PlayerTitleItem"),
    QuickRoleSelectView_1 = require("../../RoleSelect/QuickRoleSelectView"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WorldLevelController_1 = require("../../WorldLevel/WorldLevelController"),
    PersonalController_1 = require("../Controller/PersonalController"),
    PersonalRoleDisplayMediumItem_1 = require("./PersonalRoleDisplayMediumItem");
class PersonalRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.hVi = void 0, this._Vi = [], this.nVi = 0, this.p5i = void 0, this.Qma =
            void 0, this.Kma = void 0, this.gKt = void 0, this.Hha = void 0, this.L6e = 0, this.gLt = void 0,
            this.FQc = void 0, this.BA0 = () => {
                var e = this.p5i.IsOtherData ? this.p5i?.ThirdUserId : ModelManager_1.ModelManager
                    .PlayerInfoModel.GetThirdPartyUserId();
                e && ControllerHolder_1.ControllerHolder.KuroSdkController?.OpenProfileCard(e)
            }, this.nFe = () => {
                var e = new PersonalRoleDisplayMediumItem_1.PersonalRoleDisplayMediumItem;
                return e.BindClickItemCallBack(this.OnRoleItemClick), e
            }, this.jha = () => {
                ModelManager_1.ModelManager.PlayerInfoModel.GetId() === this.p5i.PlayerId ? ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode("CopiedMyUid") :
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                    "CopyOtherUID"), UE.LGUIBPLibrary.ClipBoardCopy(this.p5i.PlayerId.toString())
            }, this.OnWorldLevelChange = () => {
                this.yVi()
            }, this.OnSignChange = () => {
                this.pVi()
            }, this.OnNameChange = () => {
                this.vVi()
            }, this.OnBirthChange = () => {
                this.CVi()
            }, this.OnRoleShowListChange = () => {}, this.OnHeadIconChange = () => {
                this.MVi()
            }, this.OnCardChange = () => {
                this.RefreshCard()
            }, this.OnPlayerTitleChange = () => {
                this.RefreshPlayerTitle()
            }, this.OnClickDetailButton = () => {
                this.p5i.IsOtherData || UiManager_1.UiManager.OpenView("PersonalOptionView")
            }, this.OnClickSignButton = () => {
                this.p5i.IsOtherData || CommonInputViewController_1.CommonInputViewController
                    .OpenPersonalSignInputView()
            }, this.OnClickWorldLevelTipsButton = () => {
                WorldLevelController_1.WorldLevelController.OpenWorldLevelInfoView()
            }, this.OnClickCloseButton = () => {
                this.CloseMe()
            }, this.OnClickRenameButton = () => {
                CommonInputViewController_1.CommonInputViewController.OpenSetRoleNameInputView()
            }, this.OnClickShowViewToggle = e => {
                1 === e ? (this.UiViewSequence.StopPrevSequence(!0), this.PlaySequence("CloseView", () => {
                    this.GetItem(20)
                        ?.SetUIActive(!1)
                })) : (this.UiViewSequence.StopPrevSequence(!0), this.PlaySequence("StartView"), this
                    .GetItem(20)
                    .SetUIActive(!0))
            }, this.OnCanShowToggleExecuteChange = () => !this.UiViewSequence.IsInSequence(), this
            .OnClickPersonalCardButton = () => {
                UiManager_1.UiManager.OpenView("PersonalCardView", this.p5i)
            }, this.OnClickExchangePreviewRoleButton = () => {
                var e;
                UiManager_1.UiManager.IsViewOpen("QuickRoleSelectView") || (ModelManager_1.ModelManager
                    .PersonalModel.SetPersonalTipState(!1), this.BNe(), e = ModelManager_1.ModelManager
                    .RoleModel.GetRoleList(), (e = new QuickRoleSelectView_1.QuickRoleSelectViewData(5, this
                        ._Vi, e))
                    .OnWaitLoadingConfirm = this.OnWaitLoadingConfirmCallBack, e.OnRoleSelectFull = this
                    .OnRoleSelectFull, e.OnBack = this.y5t, UiManager_1.UiManager.OpenView(
                        "PersonalQuickRoleSelectView", e))
            }, this.OnWaitLoadingConfirmCallBack = async e => {
                if (await PersonalController_1.PersonalController.SendRoleShowListUpdateRequestAsync(e)) {
                    for (const i of this._Vi) e.includes(i) || i === this.nVi || this.FQc
                        .ReleaseLevelSequenceActor(i);
                    var t = this.nVi;
                    await this.FQc.PreloadLevelSequenceList(e), this.RefreshRoleShowList(e, !1), this.BNe(),
                        e.includes(t) || this.FQc.ReleaseLevelSequenceActor(t)
                }
            }, this.y5t = () => {
                this.BNe()
            }, this.OnRoleItemClick = t => {
                var e;
                this.nVi !== t && this.CheckClickInterval() && (this.nVi = t, e = this._Vi.findIndex(e =>
                        e === t), this.hVi.SelectGridProxy(e), this.FQc.PlayRoleSequence(t), this.L6e =
                    Time_1.Time.Now)
            }, this.OnRoleSelectFull = () => {
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("DisplayFull_text")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIHorizontalLayout],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIButtonComponent],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem],
            [16, UE.UIExtendToggle],
            [17, UE.UIButtonComponent],
            [18, UE.UIButtonComponent],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIText],
            [23, UE.UIItem],
            [24, UE.UISprite],
            [25, UE.UISprite],
            [26, UE.UIItem],
            [27, UE.UITexture],
            [28, UE.UIItem],
            [29, UE.UIButtonComponent],
            [30, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jha],
            [2, this.OnClickDetailButton],
            [11, this.OnClickSignButton],
            [12, this.OnClickWorldLevelTipsButton],
            [13, this.OnClickCloseButton],
            [14, this.OnClickRenameButton],
            [16, this.OnClickShowViewToggle],
            [17, this.OnClickPersonalCardButton],
            [18, this.OnClickExchangePreviewRoleButton],
            [29, this.BA0]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSignChange, this.OnSignChange), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnNameChange, this.OnNameChange), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRoleShowListChange, this.OnRoleShowListChange),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHeadIconChange, this.OnHeadIconChange),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCardChange, this.OnCardChange),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBirthChange, this.OnBirthChange),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CurWorldLevelChange, this
            .OnWorldLevelChange), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerTitleChange,
                this.OnPlayerTitleChange)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSignChange, this.OnSignChange),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNameChange, this.OnNameChange),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleShowListChange, this
                .OnRoleShowListChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnHeadIconChange, this.OnHeadIconChange), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnCardChange, this.OnCardChange), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnBirthChange, this.OnBirthChange), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CurWorldLevelChange, this.OnWorldLevelChange), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnPlayerTitleChange, this.OnPlayerTitleChange)
    }
    OnBeforeCreate() {
        this.FQc = new UiBehaviorGachaSequence_1.UiBehaviorGachaSequence, this.AddUiBehavior(this.FQc)
    }
    async OnBeforeStartAsync() {
        this.p5i = this.OpenParam;
        var e = [];
        for (const t of this.p5i.RoleShowList) e.push(t.Q6n);
        await this.FQc.PreloadLevelSequenceList(e), this.gLt = new PlayerTitleItem_1.PlayerTitleItem, await this
            .gLt.CreateThenShowByActorAsync(this.GetItem(26)
                .GetOwner())
    }
    OnStart() {
        this.hVi = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10), this.nFe), Info_1.Info
            .IsHomeConsolePlatform() && (this.GetButton(0)
                ?.SetSelfInteractive(!1), this.GetSprite(24)
                ?.SetUIActive(!1), this.GetSprite(25)
                ?.SetUIActive(!1)), this.SVi(), this.yVi(), this.IVi(), this.CVi(), this.vVi(), this.pVi(), this
            .MVi(), this.RefreshCard(), this.RefreshPlayerTitle(), this.wA0(), this.RefreshButtonState(), this
            .BNe(), this.GetExtendToggle(16)
            .CanExecuteChange.Bind(this.OnCanShowToggleExecuteChange)
    }
    OnHandleLoadScene() {
        this.gKt = CameraController_1.CameraController.MainModel.CurrentCameraActor, this.Qma = UE
            .KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("SceneCamera1"),
            0), this.FQc.BindSceneSequenceCamera(this.Qma), this.Kma = UE.KuroCollectActorComponent
            .GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("personal"), 0), this.FQc
            .BindEmptySequenceCamera(this.Kma), this.Hha = UE.KuroCollectActorComponent.GetActorWithTag(
                FNameUtil_1.FNameUtil.GetDynamicFName("UpdateInteractBP"), 0), this.Hha.SetTickableWhenPaused(!
                0), this.FQc.BindUpdateInteractBp(this.Hha)
    }
    OnBeforeShow() {
        var e = [];
        for (const t of this.p5i.RoleShowList) e.push(t.Q6n);
        this.RefreshRoleShowList(e, !0), this.K8e()
    }
    RefreshRoleShowList(t, e) {
        var i, s = CommonParamById_1.configCommonParamById.GetIntConfig("role_show_list_max_count");
        this._Vi = [];
        for (let e = 0; e < s; e++) e < t.length ? (i = t[e], this._Vi.push(i)) : this._Vi.push(-1);
        var r = [];
        for (const o of this._Vi) {
            var h = new PersonalRoleDisplayMediumItem_1.PersonalRoleDisplayContentData;
            h.RoleId = o, h.IfOtherData = this.p5i.IsOtherData, r.push(h)
        }
        this.hVi.RefreshByData(r, () => {
            0 < this._Vi.length && 0 < this._Vi[0] ? (this.nVi = this._Vi[0], this.hVi.SelectGridProxy(
                    0), this.FQc.PlayRoleSequence(this.nVi), this.GetItem(15)
                .SetUIActive(!1)) : (this.FQc.PlayEmptySequence(), this.GetItem(15)
                .SetUIActive(!0))
        })
    }
    OnBeforeHide() {
        this.Ovt()
    }
    OnBeforeDestroy() {
        this.gLt?.Destroy()
    }
    OnAfterDestroy() {
        CameraController_1.CameraController.SetViewTarget(this.gKt, "PersonalRootView.OnBeforeDestroy")
    }
    yVi() {
        var e = this.p5i.IsOtherData ? this.p5i.WorldLevel : ModelManager_1.ModelManager.WorldLevelModel
            .CurWorldLevel;
        e && LguiUtil_1.LguiUtil.SetLocalText(this.GetText(8), "WorldLevelNum", e)
    }
    IVi() {
        var e = this.p5i.IsOtherData ? this.p5i.Level : ModelManager_1.ModelManager.FunctionModel
            .GetPlayerLevel();
        e && LguiUtil_1.LguiUtil.SetLocalText(this.GetText(9), "PlayerLevelNum", e)
    }
    CVi() {
        var e, t, i, s = this.GetText(7);
        this.p5i.IsOtherData && !this.p5i.IsBirthdayDisplay || (e = this.p5i.Birthday, t = Math.floor(e / 100),
                i = e % 100, 0 === e) ? LguiUtil_1.LguiUtil.SetLocalText(s, "BirthDay", "--", "--") : LguiUtil_1
            .LguiUtil.SetLocalText(s, "BirthDay", t, i)
    }
    vVi() {
        var e = this.p5i.IsOtherData ? this.p5i.Name : ModelManager_1.ModelManager.FunctionModel
    .GetPlayerName();
        e && this.GetText(5)
            .SetText(e)
    }
    pVi() {
        var e = this.p5i.Signature,
            t = this.p5i.IsOtherData,
            i = this.GetText(6);
        e || t ? i.SetText(e) : LguiUtil_1.LguiUtil.SetLocalText(i, "ClickToSetSign")
    }
    MVi() {
        var e = this.GetTexture(4),
            t = this.p5i.HeadPhotoId,
            i = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(t, !1);
        i ? (this.SetTextureByPath(i.GetRoleHeadIconCircle(), e), e.SetUIActive(!0)) : 0 < t && (i =
            ConfigManager_1.ConfigManager.RoleConfig.GetRoleHeadIcon(t), this.SetRoleIcon(i, e, t))
    }
    SVi() {
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(1), "UserId", (this.p5i.IsOtherData ? this.p5i :
                ModelManager_1.ModelManager.FunctionModel)
            .PlayerId)
    }
    RefreshCard() {
        var e = this.p5i.CurCardId;
        e && (e = BackgroundCardById_1.configBackgroundCardById.GetConfig(e)) && this.SetTextureByPath(e
            .FunctionViewCardPath, this.GetTexture(3))
    }
    wA0() {
        var e;
        ControllerHolder_1.ControllerHolder.KuroSdkController?.NeedShowThirdPartyId() ? (e = "" !== (this.p5i
                .IsOtherData ? this.p5i?.ThirdUserId : ModelManager_1.ModelManager.PlayerInfoModel
                .GetThirdPartyUserId()), this.GetItem(21)
            ?.SetUIActive(!0), this.GetTexture(27)
            ?.SetUIActive(e), this.GetItem(28)
            ?.SetUIActive(!e), this.GetItem(30)
            ?.SetUIActive(e), e ? (e = this.p5i.IsOtherData ? this.p5i?.ThirdOnlineId ?? "" : ModelManager_1
                .ModelManager.PlayerInfoModel.GetThirdPartyOnlineId(), this.GetText(22)
                ?.SetText(e), e = ConfigManager_1.ConfigManager.UiResourceConfig
                .GetThirdPartyLogoTexturePath("36"), this.SetTextureByPath(e, this.GetTexture(27)), e =
                ConfigManager_1.ConfigManager.UiResourceConfig.GetThirdPartyTextColor(0), this.GetText(22)
                ?.SetColor(UE.Color.FromHex(e)), e = Info_1.Info.IsXboxPlatform(), this.GetButton(29)
                ?.RootUIComp.SetUIActive(e)) : this.GetText(22)
            ?.SetText("")) : (this.GetItem(30)
            ?.SetUIActive(!1), this.GetItem(21)
            ?.SetUIActive(!1), this.GetTexture(27)
            ?.SetUIActive(!1), this.GetItem(28)
            ?.SetUIActive(!1))
    }
    RefreshButtonState() {
        var e = !this.p5i.IsOtherData;
        this.GetButton(11)
            .SetSelfInteractive(e), this.GetButton(2)
            .RootUIComp.SetUIActive(e), this.GetButton(12)
            .RootUIComp.SetUIActive(e), this.GetButton(14)
            .RootUIComp.SetUIActive(e), this.GetButton(18)
            .RootUIComp.SetUIActive(e)
    }
    BNe() {
        var e = ModelManager_1.ModelManager.PersonalModel.CheckCanShowPersonalTip() && !this.p5i.IsOtherData;
        this.GetItem(23)
            .SetUIActive(e)
    }
    K8e() {
        this.p5i.IsOtherData || RedDotController_1.RedDotController.BindRedDot("PersonalCard", this.GetItem(19))
    }
    Ovt() {
        this.p5i.IsOtherData || RedDotController_1.RedDotController.UnBindGivenUi("PersonalCard", this.GetItem(
            19))
    }
    CheckClickInterval() {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("IndividualizationRoleSwitchIntervalTime");
        return Time_1.Time.Now - this.L6e >= e
    }
    RefreshPlayerTitle() {
        var e = this.p5i.CurPlayerTitleId,
            t = this.p5i.CurPlayerTitleLevel,
            i = this.p5i.Sex;
        this.gLt?.Refresh(e, t, i)
    }
}
exports.PersonalRootView = PersonalRootView;
//# sourceMappingURL=PersonalRootView.js.map
