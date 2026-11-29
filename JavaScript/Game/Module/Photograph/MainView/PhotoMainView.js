"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoMainView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
FilterSettingById_1 = require("../../../../Core/Define/ConfigQuery/FilterSettingById");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
PhotoFrameById_1 = require("../../../../Core/Define/ConfigQuery/PhotoFrameById");
PhotoLightById_1 = require("../../../../Core/Define/ConfigQuery/PhotoLightById");
PhotoWeatherById_1 = require("../../../../Core/Define/ConfigQuery/PhotoWeatherById");
PhotoWindDirectionById_1 = require("../../../../Core/Define/ConfigQuery/PhotoWindDirectionById");
WeatherById_1 = require("../../../../Core/Define/ConfigQuery/WeatherById");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../GlobalData");
InputSettings_1 = require("../../../InputSettings/InputSettings");
InputSettingsManager_1 = require("../../../InputSettings/InputSettingsManager");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
UiTimeDilation_1 = require("../../../Ui/Base/UiTimeDilation");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
TouchFingerDefine_1 = require("../../../Ui/TouchFinger/TouchFingerDefine");
TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager");
UiLayer_1 = require("../../../Ui/UiLayer");
FormationDataController_1 = require("../../Abilities/FormationDataController");
PhotographDefine_1 = require("../PhotographDefine");
PhotoJoystickOwnerController_1 = require("../PhotoJoystickOwnerController");
PhotoSaveMarkItem_1 = require("../View/PhotoSaveMarkItem");
PhotoLeftPanel_1 = require("./Item/PhotoLeftPanel");
PhotoRightPanel_1 = require("./Item/PhotoRightPanel");
PhotoStickerItem_1 = require("./Item/PhotoStickerItem");
PhotoMainViewModel_1 = require("./PhotoMainViewModel");
STICKER_RES_ID = "UiItem_StickerScreenItem";
DRAG_ROTATE_RATE = .1;
SWITCH_MODE_BLACK_SCREEN_EVENT = "Sequence_Switch";
class PhotoMainView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.yil = new PhotoMainViewModel_1.PhotoMainViewModel;
        this.T5M = new PhotoJoystickOwnerController_1.PhotoJoystickOwnerController;
        this.iF1 = void 0;
        this.tf0 = void 0;
        this.JAu = void 0;
        this.EOM = void 0;
        this.OaE = void 0;
        this.QDM = void 0;
        this.XDM = !1;
        this.f6M = !1;
        this.C6M = !1;
        this.YDM = void 0;
        this.R5M = 0;
        this.w5M = 0;
        this.bzt = !1;
        this.idy = 0;
        this.rdy = 0;
        this.edy = 0;
        this.tdy = 0;
        this.JDM = 0;
        this.cSl = !1;
        this.mSl = !0;
        this.Q_t = Vector2D_1.Vector2D.Create();
        this.cNM = 0;
        this.dNM = 0;
        this.mNM = !0;
        this.gNM = 0;
        this.fNM = 0;
        this.CNM = 0;
        this.pNM = 0;
        this.ZDM = 0;
        this.eAM = !1;
        this.tAM = !1;
        this.iAM = t =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.OnCameraTiltRollChanged(t)
        };
        this.rAM = (t, i) =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.OnTemplateDepthOfFieldChanged(t, i)
        };
        this.vNM = () =>
        {
            this.tf0?.OpenLastDetailPanel()
        };
        this.Rvv = t =>
        {
            "PhotoSaveView" === t && UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(this.Info.Name)
        };
        this.Lvv = t =>
        {
            "PhotoSaveView" === t && UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(this.Info.Name)
        };
        this.O8i = (t, i) =>
        {
            0 === i || !Info_1.Info.IsInGamepad() || this.zDM || (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i); this.JAu?.SyncFovFromCamera())
        };
        this.k8i = (t, i) =>
        {
            0 === i || !Info_1.Info.IsInGamepad() || this.zDM || (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i); this.JAu?.SyncFovFromCamera())
        };
        this.vWi = (t, i) =>
        {
            switch (this.T5M.Current)
            {
                case 2:
                    this.w5M = i;
                    break;
                case 0:
                    0 !== i && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, i)
            }
        };
        this.MWi = (t, i) =>
        {
            switch (this.T5M.Current)
            {
                case 2:
                    this.R5M = i;
                    break;
                case 0:
                    0 !== i && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, i)
            }
        };
        this.lYp = (t, i) =>
        {
            0 !== i && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, i)
        };
        this.q8i = (t, i) =>
        {
            0 !== i && Info_1.Info.IsInGamepad() && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoPitch, -i)
        };
        this.G8i = (t, i) =>
        {
            0 !== i && Info_1.Info.IsInGamepad() && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoYaw, i)
        };
        this.tIv = (t, i) =>
        {
            0 !== i && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoRoll, i)
        };
        this.Pgt = t =>
        {
            t && (this.bzt = !0; this.cSl = !1; this.idy = t.pointerPosition.X; this.rdy = t.pointerPosition.Y)
        };
        this.bQi = t =>
        {
            t && this.bzt && (this.cSl = !0; t = t.pointerPosition, 1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() || (this.edy += -(t.Y - this.rdy) * DRAG_ROTATE_RATE; this.tdy += -(this.idy - t.X) * DRAG_ROTATE_RATE); this.idy = t.X; this.rdy = t.Y)
        };
        this.xgt = t =>
        {
            this.bzt = !1;
            this.cSl || (this.uNM || this.dSl(!0); this.zDM ? this.nAM() : t && (t = t.pointerPosition; t = new UE.Vector2D(t.X, t.Y), ControllerHolder_1.ControllerHolder.PhotographController.FocusAtScreenPosition(t); this.sAM(t)))
        };
        this.aAM = t =>
        {
            t ? this.IOM() : this.GetItem(8)?.SetUIActive(!1)
        };
        this.TOM = async t =>
        {
            3 === t ? AudioSystem_1.AudioSystem.PostEvent("play_ui_camera_zoom_out") : (t = new CustomPromise_1.CustomPromise; this.EOM = t; this.RootActor?.OnSequencePlayEvent.Bind(this.ROM); this.UiViewSequence?.RemoveSequenceFinishEvent("Switch3"; this.qaE); this.UiViewSequence?.AddSequenceFinishEvent("Switch3"; this.qaE); this.PlayOrReplaySequence("Switch3", !0), await t.Promise; this.EOM === t && (this.EOM = void 0; this.RootActor?.OnSequencePlayEvent.Unbind()))
        };
        this.FaE = async t =>
        {
            3 !== t && this.UiViewSequence?.HasSequenceNameInPlaying("Switch3") && (t = new CustomPromise_1.CustomPromise, await (this.OaE = t).Promise; this.OaE === t) && (this.OaE = void 0)
        };
        this.qaE = () =>
        {
            this.OaE?.SetResult(!0)
        };
        this.ROM = (t, i) =>
        {
            i === SWITCH_MODE_BLACK_SCREEN_EVENT && this.EOM?.SetResult(!0)
        };
        this.hAM = () =>
        {
            this.PlayOrReplaySequence("Close1")
        };
        this.lAM = () =>
        {
            this.PlayOrReplaySequence("BaseStart")
        };
        this.Eqt = (t, i) =>
        {
            2 === i.TouchType && this.Egt()
        };
        this.vWd = t =>
        {
            t && 0 !== t.scrollAxisValue && (this.JDM += t.scrollAxisValue)
        };
        this.yNM = (t, i) =>
        {
            Info_1.Info.IsInGamepad() && (0 === i ? this.SNM() : 1 !== i || this.ciE(t) || this.MNM())
        };
        this.ENM = (t, i) =>
        {
            this.uNM && (this.cNM = i)
        };
        this.INM = (t, i) =>
        {
            this.uNM && (this.dNM = i)
        };
        this.TNM = () =>
        {
            var t;
            this.uNM && (t = this.GetButton(12)?.RootUIComp) && (t = this.RNM(t.GetLGUISpaceAbsolutePosition()), ControllerHolder_1.ControllerHolder.PhotographController.FocusAtScreenPosition(t); this.sAM(t))
        };
        this.Etl = (t, i) =>
        {
            2 !== i && (this.MNM(); this.CaE())
        };
        this._AM = () =>
        {
            this.dSl(!1)
        };
        this._dy = t =>
        {
            this.c9M();
            this.SXM()
        };
        this.NEl = () =>
        {
            this.dSl(!0)
        };
        this.Tvv = (t, i) =>
        {
            t ? (this.dSl(!1); this.nAM(); this.iF1?.SetUiActive(i); this.eAM = !0; this.CaE(); this.GetItem(8)?.SetUIActive(!1); this.GetItem(7)?.SetUIActive(!1)) : (this.dSl(!0); this.iF1?.SetUiActive(!1); this.eAM = !1; this.CaE(); this.cAM(ControllerHolder_1.ControllerHolder.PhotographController.IsAuxiliaryLineOn()));
            this.uAM(this.yil.CurrentFrameId)
        };
        this.cAM = t =>
        {
            this.GetItem(7)?.SetUIActive(t)
        };
        this.dAM = () =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.ClosePhotoCamera()
        };
        this.fAM = t =>
        {
            this.yil.SetStickerId(t.Id);
            this.QDM ? (this.QDM.SetData(t); this.p6M(!0); this.CAM(this.QDM)) : (this.YDM = t; this.XDM ? this.f6M = !1 : this.pAM())
        };
        this.CAM = t =>
        {
            this.QDM === t && this.C6M && this.vAM(!0)
        };
        this.yAM = t =>
        {
            if (this.QDM === t && this.C6M)
            {
                this.vAM(!1);
                this.p6M(!1);
                this.yil.SetStickerId(0);
                for (const i of this.yil.OnStickerRemoved) i()
            }
        };
        this.v6M = () =>
        {
            this.QDM && (this.XDM ? this.f6M = !0 : this.yAM(this.QDM))
        };
        this.SAM = t =>
        {
            this.tf0?.SetStickerEditing(t);
            this.JAu?.SetStickerEditing(t)
        };
        this.wNM = () =>
        {
            this.QDM && this.C6M && this.CAM(this.QDM)
        };
        this.LNM = () =>
        {
            this.nAM()
        };
        this.PNM = t =>
        {
            this.zDM && this.QDM && this.C6M && this.QDM.ChangeScaleByDelta(t * (CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoStickerScaleStep") ?? .01))
        };
        this.L5M = () =>
        {
            this.T5M.OnNavigationFocusChanged()
        };
        this.u5M = (t, i) =>
        {
            switch (t)
            {
                case 2:
                    this.R5M = 0;
                    this.w5M = 0;
                    this.QDM?.SetSelected(!1);
                    for (const e of this.yil.OnStickerSelectedChanged) e(!1);
                    this.GetItem(20)?.SetUIActive(this.mSl);
                    break;
                case 3:
                    this.cNM = 0;
                    this.dNM = 0;
                    this.GetButton(12)?.RootUIComp?.SetUIActive(!1);
                    this.dSl(!0, !0)
            }
            switch (i)
            {
                case 2:
                    this.QDM?.SetSelected(!0);
                    for (const s of this.yil.OnStickerSelectedChanged) s(!0);
                    this.GetItem(20)?.SetUIActive(!1);
                    break;
                case 3:
                    this.GetButton(12)?.RootUIComp?.SetUIActive(!0);
                    this.dSl(!1, !0)
            }
            this.CaE()
        };
        this.MAM = t =>
        {
            this.uAM(t)
        };
        this.ZL1 = () =>
        {
            this.mNM = !0;
            this.uAM(this.yil.CurrentFrameId)
        }
    }
    get zDM()
    {
        return 2 === this.T5M.Current
    }
    get uNM()
    {
        return 3 === this.T5M.Current
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIDraggableComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UITexture], [12, UE.UIButtonComponent], [13, UE.UIText], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem]];
        this.BtnBindInfo = [[12;
this.TNM]]
    }
    async OnBeforeStartAsync()
    {
        ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner = this.T5M;
        this.T5M.OnOwnerChanged.add(this.u5M);
        this.T5M.InitNavigationFocusState(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.KuroEnableScreenFilter 1");
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        t = (FormationDataController_1.FormationDataController.AddPlayerTag(t, -1305636340), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.EnterPhotoCamera(0, void 0), ControllerHolder_1.ControllerHolder.PhotographController.ApplyModeSetupOptions(0, void 0); this.yil.SetMode(0), ControllerHolder_1.ControllerHolder.PhotographController.CloseBlackScreen(); this.iF1 = new PhotoSaveMarkItem_1.PhotoSaveMarkItem; this.iF1.CreateByActorAsync(this.GetItem(1).GetOwner()));
        i = (this.tf0 = new PhotoLeftPanel_1.PhotoLeftPanel; this.tf0.SetViewModel(this.yil); this.tf0.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()));
        e = (this.JAu = new PhotoRightPanel_1.PhotoRightPanel; this.JAu.SetViewModel(this.yil); this.JAu.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()));
        await Promise.all([t, i, e]);
        this.GetItem(14)?.SetUIActive(!1);
        this.c9M()
    }
    OnStart()
    {
        this.yil.OnRequestClose.add(this.dAM);
        this.yil.OnRequestHideUi.add(this._AM);
        this.yil.OnRequestCreateSticker.add(this.fAM);
        this.yil.OnRequestRemoveSticker.add(this.v6M);
        this.yil.OnStickerSelectedChanged.add(this.SAM);
        this.yil.OnFrameSelected.add(this.MAM);
        this.yil.OnRequestPlaySwitchModeAnim = this.TOM;
        this.yil.OnRequestWaitSwitchModeAnimEnd = this.FaE;
        this.yil.OnDetailPanelClosed.add(this.hAM);
        this.yil.OnDetailPanelOpened.add(this.lAM);
        this.yil.OnModeChanged.add(this._dy), ControllerHolder_1.ControllerHolder.PhotographController.OnAuxiliaryLineChanged.add(this.cAM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestOpenLastDetailPanel.add(this.vNM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestSelectSticker.add(this.wNM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestDeselectSticker.add(this.LNM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestChangeStickerScale.add(this.PNM), ControllerHolder_1.ControllerHolder.PhotographController.OnManualFocusChanged.add(this.aAM);
        this.cAM(ControllerHolder_1.ControllerHolder.PhotographController.IsAuxiliaryLineOn());
        this.GetItem(8)?.SetUIActive(!1);
        var t = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera();
        t?.OnTiltRollChanged.add(this.iAM), t?.OnTemplateDepthOfFieldChanged.add(this.rAM)
    }
    OnAfterPlayStartSequence()
    {
        super.OnAfterPlayStartSequence(), ControllerHolder_1.ControllerHolder.PhotographController.GetManualFocusOn() && this.IOM()
    }
    OnBeforeShow()
    {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(this.Info.Name), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt)
    }
    OnAddEventListener()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate2; this.tIv), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB; this.yNM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.CameraFocusHor; this.ENM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.CameraFocusVer; this.INM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt);
        var t = this.GetDraggable(0);
        t.OnPointerBeginDragCallBack.Bind(this.Pgt), t.OnPointerDownCallBack.Bind(this.Pgt), t.OnPointerDragCallBack.Bind(this.bQi), t.OnPointerEndDragCallBack.Bind(this.xgt), t.OnPointerUpCallBack.Bind(this.xgt), t.OnPointerScrollCallBack.Bind(this.vWd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhotographViewCaptureMode; this.Tvv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdateNavigationListener; this.L5M), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.Rvv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.Lvv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhotographSetVisible; this.NEl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl)
    }
    OnTick(t)
    {
        var i = this.yil.FovInputValue + this.JDM;
        0 !== i && (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i); this.JAu?.SyncFovFromCamera(); this.JDM = 0), 0 !== this.yil.MoveForwardInputValue && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward; this.yil.MoveForwardInputValue), 0 !== this.yil.MoveRightInputValue && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight; this.yil.MoveRightInputValue), 0 !== this.yil.MoveUpInputValue && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp; this.yil.MoveUpInputValue);
        0 === this.edy && 0 === this.tdy || (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoPitch; this.edy), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoYaw; this.tdy); this.edy = 0; this.tdy = 0), !this.uNM || 0 === this.cNM && 0 === this.dNM || this.bNM(t), !this.zDM || 0 === this.R5M && 0 === this.w5M || this.P5M(t);
        this.tf0?.TickCurrentDetail(t);
        this.tf0?.TickMoveCtrl(t);
        this.IJo()
    }
    OnAfterHide()
    {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(this.Info.Name), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt)
    }
    OnRemoveEventListener()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate2; this.tIv), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB; this.yNM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.CameraFocusHor; this.ENM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.CameraFocusVer; this.INM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt);
        var t = this.GetDraggable(0);
        t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDownCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerUpCallBack.Unbind(), t.OnPointerScrollCallBack.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhotographViewCaptureMode; this.Tvv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdateNavigationListener; this.L5M), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.Rvv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.Lvv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhotographSetVisible; this.NEl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl);
        this.Cdy();
        this.MNM()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        t = (FormationDataController_1.FormationDataController.RemovePlayerTag(t, -1305636340), ControllerHolder_1.ControllerHolder.PhotographController.ResetPhotoCamera(); this.GetItem(8)?.SetUIActive(!1); this.yil.OnRequestClose.delete(this.dAM); this.yil.OnRequestHideUi.delete(this._AM); this.yil.OnRequestCreateSticker.delete(this.fAM); this.yil.OnRequestRemoveSticker.delete(this.v6M); this.yil.OnStickerSelectedChanged.delete(this.SAM); this.yil.OnFrameSelected.delete(this.MAM); this.yil.OnRequestPlaySwitchModeAnim = void 0; this.EOM?.SetResult(!0); this.EOM = void 0; this.yil.OnRequestWaitSwitchModeAnimEnd = void 0; this.OaE?.SetResult(!0); this.OaE = void 0; this.yil.OnDetailPanelClosed.delete(this.hAM); this.yil.OnDetailPanelOpened.delete(this.lAM); this.yil.OnModeChanged.delete(this._dy), ControllerHolder_1.ControllerHolder.PhotographController.OnAuxiliaryLineChanged.delete(this.cAM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestOpenLastDetailPanel.delete(this.vNM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestSelectSticker.delete(this.wNM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestDeselectSticker.delete(this.LNM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestChangeStickerScale.delete(this.PNM), ControllerHolder_1.ControllerHolder.PhotographController.OnManualFocusChanged.delete(this.aAM), ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera());
        t?.OnTiltRollChanged.delete(this.iAM), t?.OnTemplateDepthOfFieldChanged.delete(this.rAM);
        this.MNM();
        this.QDM?.Destroy();
        this.QDM = void 0;
        this.C6M = !1;
        this.nAM();
        this.T5M.OnOwnerChanged.delete(this.u5M);
        ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner = void 0, ControllerHolder_1.ControllerHolder.PhotoSnapshotController.ClearSession()
    }
    Cdy()
    {
        this.edy = 0;
        this.tdy = 0;
        this.JDM = 0;
        this.yil.FovInputValue = 0;
        this.yil.MoveForwardInputValue = 0;
        this.yil.MoveRightInputValue = 0;
        this.yil.MoveUpInputValue = 0;
        this.R5M = 0;
        this.w5M = 0, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0)
    }
    IOM()
    {
        var t, i;
        this.eAM || (t = this.GetItem(8)) && (i = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World); t.SetUIActive(!0); t.SetLGUISpaceAbsolutePosition(this.EAM(new UE.Vector2D(i.X / 2, i.Y / 2))); this.PlayOrReplaySequence("Focus"))
    }
    sAM(t)
    {
        var i;
        !this.eAM && ControllerHolder_1.ControllerHolder.PhotographController.GetManualFocusOn() && (i = this.GetItem(8)) && (i.SetUIActive(!0); i.SetLGUISpaceAbsolutePosition(this.EAM(t)); t = (i = ControllerHolder_1.ControllerHolder.PhotographController.GetHasFocusPoint()) ? "Success" : "Fail"; this.UiViewSequence?.StopSequenceByKey(i ? "Fail" : "Success"); this.PlayOrReplaySequence(t))
    }
    EAM(t)
    {
        return this.Q_t.Set(t.X, t.Y);
        this.Q_t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromViewportToLGUICanvas(this.Q_t.ToUeVector2D(!0))), new UE.Vector(this.Q_t.X; this.Q_t.Y, 0)
    }
    RNM(t)
    {
        return this.Q_t.Set(t.X, t.Y);
        this.Q_t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromLGUICanvasToViewport(this.Q_t.ToUeVector2D(!0))), new UE.Vector2D(this.Q_t.X; this.Q_t.Y)
    }
    Egt()
    {
        var t;
        TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() <= 1 || ((t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1.EFingerIndex.One))?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && ((t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1.EFingerIndex.Two))?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && (t = TouchFingerManager_1.TouchFingerManager.GetFingerExpandCloseValue(TouchFingerDefine_1.EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two); t = MathUtils_1.MathUtils.RangeClamp(t, PhotographDefine_1.MIN_TOUCH_MOVE_DIFFERENCE, PhotographDefine_1.MAX_TOUCH_MOVE_DIFFERENCE, -1, 1); this.zDM ? this.PNM(t) : this.JAu?.ChangeFovByDelta(t))
    }
    ciE(t)
    {
        t = InputSettingsManager_1.InputSettingsManager.GetActionBinding(t);
        if (t)
        {
            var e = [];
            t.GetCurrentPlatformKeyNameList(e);
            for (let t = 0; i = e.length; t < i;
                ++t)
                if (InputSettings_1.InputSettings.IsInputKeyDown(e[t])) return !0
        }
        return !1
    }
    bNM(t)
    {
        var i, e, s;
        h = this.GetButton(12)?.RootUIComp;
        h && (this.mNM && this.DNM(); s = CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoCursorMoveSpeed") ?? 1; i = h.GetLGUISpaceAbsolutePosition(); e = MathUtils_1.MathUtils.Clamp(i.X + this.cNM * s * t; this.gNM; this.fNM); s = MathUtils_1.MathUtils.Clamp(i.Y + this.dNM * s * t; this.CNM; this.pNM); h.SetLGUISpaceAbsolutePosition(new UE.Vector(e, s, i.Z)))
    }
    DNM()
    {
        this.mNM = !1;
        var t = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        i = this.EAM(new UE.Vector2D(0, 0));
        t = this.EAM(new UE.Vector2D(t.X, t.Y));
        this.gNM = Math.min(i.X, t.X);
        this.fNM = Math.max(i.X, t.X);
        this.CNM = Math.min(i.Y, t.Y);
        this.pNM = Math.max(i.Y, t.Y)
    }
    SNM()
    {
        this.T5M.Request(3)
    }
    MNM()
    {
        this.T5M.Release(3)
    }
    dSl(t; i = !1)
    {
        this.mSl !== t && (this.GetItem(2)?.SetUIActive(t); this.GetItem(14)?.SetUIActive(!t); this.GetItem(20)?.SetUIActive(t || i); this.mSl = t)
    }
    c9M()
    {
        var t = this.yil.CurrentMode;
        i = this.uNM;
        e = 0 === t || 3 === t;
        s = 2 === t;
        t = 1 === t;
        this.GetItem(5)?.SetUIActive(e && !i);
        this.GetItem(15)?.SetUIActive(e && i);
        this.GetItem(16)?.SetUIActive(s && !i);
        this.GetItem(17)?.SetUIActive(s && i);
        this.GetItem(18)?.SetUIActive(t && !i);
        this.GetItem(19)?.SetUIActive(t && i)
    }
    CaE()
    {
        this.QDM?.SetHotKeyVisible(this.C6M && !this.eAM && !this.uNM)
    }
    SXM()
    {
        var t;
        i = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8);
        !i || (t = i.GetCurrentLightId()) <= 0 || (this.yil.CurrentLightId = t; t = PhotoLightById_1.configPhotoLightById.GetConfig(t); this.yil.CurrentLightDirection = t?.IsDefault ? 0 : Math.trunc(i.GetCurrentLightDirection()))
    }
    async pAM()
    {
        this.XDM = !0;
        var t = new PhotoStickerItem_1.PhotoStickerItem;
        t.OnSelectMe = this.CAM;
        t.OnDeleteMe = this.yAM;
        t.SetBoundActor(this.GetItem(6).GetOwner()), await (this.QDM = t).CreateThenShowByResourceIdAsync(STICKER_RES_ID; this.GetItem(6));
        this.XDM = !1;
        this.YDM && (t.SetData(this.YDM); this.YDM = void 0);
        this.p6M(!0);
        this.f6M ? (this.f6M = !1; this.yAM(t)) : this.CAM(this.QDM)
    }
    p6M(t)
    {
        this.QDM && (this.C6M = t; this.QDM.SetUiActive(t); this.QDM.SetEditable(t); this.CaE())
    }
    nAM()
    {
        this.vAM(!1)
    }
    vAM(t)
    {
        t ? this.T5M.Request(2, !0) : this.T5M.Release(2)
    }
    P5M(t)
    {
        var i;
        this.QDM && (i = CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoStickerMoveSpeed") ?? 1; this.QDM.MoveByDelta(this.R5M * i * t; this.w5M * i * t))
    }
    uAM(t)
    {
        var i = PhotoFrameById_1.configPhotoFrameById.GetConfig(t);
        if (!i || i.Mode < 0 || 5 < i.Mode) i && Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照画幅:配表 Mode 非法", ["frameId", t], ["mode", i.Mode]);
        this.J6_();
        else
        {
            t = i.Mode;
            if (0 === t) this.J6_();
            else
            {
                ++this.ZDM;
                var e = ModelManager_1.ModelManager.FightPhotoModel.CalcFrameRect(i.AspectRatio, i.ScreenRatio);
                s = (ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8)?.ApplyFrame(i, e.WidthRatio, e.HeightRatio, !this.eAM); this.GetItem(10));
                s?.SetUIActive(2 === t);
                2 === t && s && (s.SetWidth(e.WidthPixel); s.SetHeight(e.HeightPixel); s.SetUIRelativeRotation(new UE.Rotator(0, 360 * i.RotationAngle, 0)));
                const h = this.GetTexture(11);
                if (5 !== t) h?.SetUIActive(!1);
                else if (h)
                {
                    const r = ++this.ZDM;
                    o = e.WidthPixel * i.LengthRatio;
                    n = e.HeightPixel * i.WidthRatio;
                    _ = 360 * i.RotationAngle;
                    this.SetTextureByPath(i.TexturePath, h, void 0; t =>
                    {
                        t && r === this.ZDM && (h.SetWidth(o); h.SetHeight(n); h.SetUIRelativeRotation(new UE.Rotator(0, _, 0)); h.SetUIActive(!0))
                    })
                }
                this.tAM = !0
            }
        }
    }
    J6_()
    {
        this.yil.ResetFrameId();
        this.tAM && (this.tAM = !1, ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8)?.ResetFrame(), ++this.ZDM; this.GetItem(10)?.SetUIActive(!1); this.GetTexture(11)?.SetUIActive(!1))
    }
    IJo()
    {
        var t, i, e, s, h, r, o, n, _, l;
        a = this.GetText(13);
        a && (t = !Info_1.Info.IsBuildShipping && ControllerHolder_1.ControllerHolder.PhotographController.ShowPhotoDebugInfo; a.SetUIActive(t), t) && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.yil.CurrentMode); i = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache; e = FilterSettingById_1.configFilterSettingById.GetConfig(i); s = PhotoLightById_1.configPhotoLightById.GetConfig(this.yil.CurrentLightId); h = PhotoWindDirectionById_1.configPhotoWindDirectionById.GetConfig(this.yil.CurrentWindId); o = (r = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8))?.GetCurrentWeatherId() ?? 0; n = ModelManager_1.ModelManager.AreaModel.AreaInfo; _ = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(229); l = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(0)?.GetLensState(); a.SetText(`拍照调试信息(引擎下默认打开)
输入GM ShowPhotoDebugInfo#0 可关闭
模式:${this.G7M(t?.Name)},FOV:${ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()?.VirtualCamera.Fov.toFixed(1)??"-"}
${this.MXM(l)}
滤镜:${this.G7M(e?.NameTextId)}(${this.O7M(this.q7M(i))}),强度:${this.F7M(i)}
灯光:${this.G7M(s?.Name)}(${this.O7M(this.N7M(s))}),方向:${this.yil.CurrentLightDirection}
时间(拍照停留):${r?.GetPhotoTime().toFixed(1)??"-"},真实时间:${ModelManager_1.ModelManager.TimeOfDayModel.GameTime.HourMinuteString}
天气(PPV盒子):${this.V7M(o)}(${this.O7M(0<o)}),天气Id:${o},大世界天气Id:${ModelManager_1.ModelManager.WeatherModel.CurrentWeatherId},天气禁用:${ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor().IsWeatherForbidden}
区域Id:${n?.AreaId??"-"},天气库Id:${n?.WeatherGroupId??"-"}
植被风向:${this.G7M(h?.Name)}(${this.O7M(this.H7M(h))}),强度:${this.yil.CurrentWindStrength}
禁用休闲动作:` + (_?.HasTag(698343876) ?? !1)))
    }
    MXM(t)
    {
        return t ? `偏移:前后 ${t.MoveOffsetX.toFixed(1)},左右 ${t.MoveOffsetY.toFixed(1)},上下 ${t.MoveOffsetZ.toFixed(1)}
旋转:俯仰 ${t.Pitch.toFixed(1)},偏航 ${t.Yaw.toFixed(1)},翻滚 ` + t.Roll.toFixed(1) : `偏移:前后 -,左右 -,上下 -
旋转:俯仰 -,偏航 -,翻滚 -`
    }
    q7M(t)
    {
        return ModelManager_1.ModelManager.MenuModel.FilterChangedMap.get(t) ?? !1
    }
    F7M(t)
    {
        t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        return !t || t.length <= 2 ? 0 : Math.round(100 * t[2])
    }
    N7M(t)
    {
        return !(!t || t.IsDefault) && this.yil.CurrentLightDirection !== t.Direction
    }
    H7M(t)
    {
        return !(!t || t.IsDefault) && this.yil.CurrentWindStrength !== t.DefaultStrength
    }
    V7M(t)
    {
        return 0 === t ? this.G7M(PhotoWeatherById_1.configPhotoWeatherById.GetConfig(0)?.Name) : (t = WeatherById_1.configWeatherById.GetConfig(t)) ? this.G7M(PhotoWeatherById_1.configPhotoWeatherById.GetConfig(t.PhotoWeatherType)?.Name) : ""
    }
    O7M(t)
    {
        return t ? "已修改" : "默认"
    }
    G7M(t)
    {
        return t ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? t : ""
    }
}
exports.PhotoMainView = PhotoMainView;
//# sourceMappingURL=PhotoMainView.js.map
