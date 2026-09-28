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
        this.cuM = new PhotoJoystickOwnerController_1.PhotoJoystickOwnerController;
        this.iF1 = void 0;
        this.tf0 = void 0;
        this.JAu = void 0;
        this.zaM = void 0;
        this.vTM = void 0;
        this.peM = void 0;
        this.veM = !1;
        this.JuM = !1;
        this.ZuM = !1;
        this.yeM = void 0;
        this.duM = 0;
        this.muM = 0;
        this.bzt = !1;
        this.m_y = 0;
        this.g_y = 0;
        this.c_y = 0;
        this.d_y = 0;
        this.MeM = 0;
        this.cSl = !1;
        this.mSl = !0;
        this.Q_t = Vector2D_1.Vector2D.Create();
        this.LlM = 0;
        this.PlM = 0;
        this.blM = !0;
        this.DlM = 0;
        this.AlM = 0;
        this.UlM = 0;
        this.BlM = 0;
        this.EeM = 0;
        this.IeM = !1;
        this.TeM = !1;
        this.ReM = t =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.OnCameraTiltRollChanged(t)
        };
        this.weM = (t, i) =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.OnTemplateDepthOfFieldChanged(t, i)
        };
        this.xlM = () =>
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
            0 === i || !Info_1.Info.IsInGamepad() || this.SeM || (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i); this.JAu?.SyncFovFromCamera())
        };
        this.k8i = (t, i) =>
        {
            0 === i || !Info_1.Info.IsInGamepad() || this.SeM || (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i); this.JAu?.SyncFovFromCamera())
        };
        this.vWi = (t, i) =>
        {
            switch (this.cuM.Current)
            {
                case 2:
                    this.muM = i;
                    break;
                case 0:
                    0 !== i && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, i)
            }
        };
        this.MWi = (t, i) =>
        {
            switch (this.cuM.Current)
            {
                case 2:
                    this.duM = i;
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
            t && (this.bzt = !0; this.cSl = !1; this.m_y = t.pointerPosition.X; this.g_y = t.pointerPosition.Y)
        };
        this.bQi = t =>
        {
            t && this.bzt && (this.cSl = !0; t = t.pointerPosition, 1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() || (this.c_y += -(t.Y - this.g_y) * DRAG_ROTATE_RATE; this.d_y += -(this.m_y - t.X) * DRAG_ROTATE_RATE); this.m_y = t.X; this.g_y = t.Y)
        };
        this.xgt = t =>
        {
            this.bzt = !1;
            this.cSl || (this.RlM || this.dSl(!0); this.SeM ? this.PeM() : t && (t = t.pointerPosition; t = new UE.Vector2D(t.X, t.Y), ControllerHolder_1.ControllerHolder.PhotographController.FocusAtScreenPosition(t); this.beM(t)))
        };
        this.DeM = t =>
        {
            t ? this.JaM() : this.GetItem(8)?.SetUIActive(!1)
        };
        this.ZaM = async t =>
        {
            3 === t ? AudioSystem_1.AudioSystem.PostEvent("play_ui_camera_zoom_out") : (t = new CustomPromise_1.CustomPromise; this.zaM = t; this.RootActor?.OnSequencePlayEvent.Bind(this.ehM); this.UiViewSequence?.RemoveSequenceFinishEvent("Switch3"; this.yTM); this.UiViewSequence?.AddSequenceFinishEvent("Switch3"; this.yTM); this.PlayOrReplaySequence("Switch3", !0), await t.Promise; this.zaM === t && (this.zaM = void 0; this.RootActor?.OnSequencePlayEvent.Unbind()))
        };
        this.STM = async t =>
        {
            3 !== t && this.UiViewSequence?.HasSequenceNameInPlaying("Switch3") && (t = new CustomPromise_1.CustomPromise, await (this.vTM = t).Promise; this.vTM === t) && (this.vTM = void 0)
        };
        this.yTM = () =>
        {
            this.vTM?.SetResult(!0)
        };
        this.ehM = (t, i) =>
        {
            i === SWITCH_MODE_BLACK_SCREEN_EVENT && this.zaM?.SetResult(!0)
        };
        this.AeM = () =>
        {
            this.PlayOrReplaySequence("Close1")
        };
        this.UeM = () =>
        {
            this.PlayOrReplaySequence("BaseStart")
        };
        this.Eqt = (t, i) =>
        {
            2 === i.TouchType && this.Egt()
        };
        this.vWd = t =>
        {
            t && 0 !== t.scrollAxisValue && (this.MeM += t.scrollAxisValue)
        };
        this.klM = (t, i) =>
        {
            Info_1.Info.IsInGamepad() && (0 === i ? this.GlM() : 1 !== i || this.KMM(t) || this.OlM())
        };
        this.qlM = (t, i) =>
        {
            this.RlM && (this.LlM = i)
        };
        this.FlM = (t, i) =>
        {
            this.RlM && (this.PlM = i)
        };
        this.NlM = () =>
        {
            var t;
            this.RlM && (t = this.GetButton(12)?.RootUIComp) && (t = this.VlM(t.GetLGUISpaceAbsolutePosition()), ControllerHolder_1.ControllerHolder.PhotographController.FocusAtScreenPosition(t); this.beM(t))
        };
        this.Etl = (t, i) =>
        {
            2 !== i && (this.OlM(); this.oTM())
        };
        this.BeM = () =>
        {
            this.dSl(!1)
        };
        this.E_y = t =>
        {
            this.OdM();
            this.CvM()
        };
        this.NEl = () =>
        {
            this.dSl(!0)
        };
        this.Tvv = (t, i) =>
        {
            t ? (this.dSl(!1); this.PeM(); this.iF1?.SetUiActive(i); this.IeM = !0; this.oTM(); this.GetItem(8)?.SetUIActive(!1); this.GetItem(7)?.SetUIActive(!1)) : (this.dSl(!0); this.iF1?.SetUiActive(!1); this.IeM = !1; this.oTM(); this.keM(ControllerHolder_1.ControllerHolder.PhotographController.IsAuxiliaryLineOn()));
            this.xeM(this.yil.CurrentFrameId)
        };
        this.keM = t =>
        {
            this.GetItem(7)?.SetUIActive(t)
        };
        this.GeM = () =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.ClosePhotoCamera()
        };
        this.FeM = t =>
        {
            this.yil.SetStickerId(t.Id);
            this.peM ? (this.peM.SetData(t); this.ecM(!0); this.NeM(this.peM)) : (this.yeM = t; this.veM ? this.JuM = !1 : this.VeM())
        };
        this.NeM = t =>
        {
            this.peM === t && this.ZuM && this.HeM(!0)
        };
        this.jeM = t =>
        {
            if (this.peM === t && this.ZuM)
            {
                this.HeM(!1);
                this.ecM(!1);
                this.yil.SetStickerId(0);
                for (const i of this.yil.OnStickerRemoved) i()
            }
        };
        this.tcM = () =>
        {
            this.peM && (this.veM ? this.JuM = !0 : this.jeM(this.peM))
        };
        this.$eM = t =>
        {
            this.tf0?.SetStickerEditing(t);
            this.JAu?.SetStickerEditing(t)
        };
        this.HlM = () =>
        {
            this.peM && this.ZuM && this.NeM(this.peM)
        };
        this.jlM = () =>
        {
            this.PeM()
        };
        this.$lM = t =>
        {
            this.SeM && this.peM && this.ZuM && this.peM.ChangeScaleByDelta(t * (CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoStickerScaleStep") ?? .01))
        };
        this.guM = () =>
        {
            this.cuM.OnNavigationFocusChanged()
        };
        this._uM = (t, i) =>
        {
            switch (t)
            {
                case 2:
                    this.duM = 0;
                    this.muM = 0;
                    this.peM?.SetSelected(!1);
                    for (const e of this.yil.OnStickerSelectedChanged) e(!1);
                    this.GetItem(20)?.SetUIActive(this.mSl);
                    break;
                case 3:
                    this.LlM = 0;
                    this.PlM = 0;
                    this.GetButton(12)?.RootUIComp?.SetUIActive(!1);
                    this.dSl(!0, !0)
            }
            switch (i)
            {
                case 2:
                    this.peM?.SetSelected(!0);
                    for (const s of this.yil.OnStickerSelectedChanged) s(!0);
                    this.GetItem(20)?.SetUIActive(!1);
                    break;
                case 3:
                    this.GetButton(12)?.RootUIComp?.SetUIActive(!0);
                    this.dSl(!1, !0)
            }
            this.oTM()
        };
        this.WeM = t =>
        {
            this.xeM(t)
        };
        this.ZL1 = () =>
        {
            this.blM = !0;
            this.xeM(this.yil.CurrentFrameId)
        }
    }
    get SeM()
    {
        return 2 === this.cuM.Current
    }
    get RlM()
    {
        return 3 === this.cuM.Current
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIDraggableComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UITexture], [12, UE.UIButtonComponent], [13, UE.UIText], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem]];
        this.BtnBindInfo = [[12;
this.NlM]]
    }
    async OnBeforeStartAsync()
    {
        ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner = this.cuM;
        this.cuM.OnOwnerChanged.add(this._uM);
        this.cuM.InitNavigationFocusState(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.KuroEnableScreenFilter 1"), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.EnterPhotoCamera(0, void 0), ControllerHolder_1.ControllerHolder.PhotographController.ApplyModeSetupOptions(0, void 0);
        this.yil.SetMode(0), ControllerHolder_1.ControllerHolder.PhotographController.CloseBlackScreen();
        this.iF1 = new PhotoSaveMarkItem_1.PhotoSaveMarkItem;
        var t = this.iF1.CreateByActorAsync(this.GetItem(1).GetOwner());
        i = (this.tf0 = new PhotoLeftPanel_1.PhotoLeftPanel; this.tf0.SetViewModel(this.yil); this.tf0.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()));
        e = (this.JAu = new PhotoRightPanel_1.PhotoRightPanel; this.JAu.SetViewModel(this.yil); this.JAu.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()));
        await Promise.all([t, i, e]);
        this.GetItem(14)?.SetUIActive(!1);
        this.OdM()
    }
    OnStart()
    {
        this.yil.OnRequestClose.add(this.GeM);
        this.yil.OnRequestHideUi.add(this.BeM);
        this.yil.OnRequestCreateSticker.add(this.FeM);
        this.yil.OnRequestRemoveSticker.add(this.tcM);
        this.yil.OnStickerSelectedChanged.add(this.$eM);
        this.yil.OnFrameSelected.add(this.WeM);
        this.yil.OnRequestPlaySwitchModeAnim = this.ZaM;
        this.yil.OnRequestWaitSwitchModeAnimEnd = this.STM;
        this.yil.OnDetailPanelClosed.add(this.AeM);
        this.yil.OnDetailPanelOpened.add(this.UeM);
        this.yil.OnModeChanged.add(this.E_y), ControllerHolder_1.ControllerHolder.PhotographController.OnAuxiliaryLineChanged.add(this.keM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestOpenLastDetailPanel.add(this.xlM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestSelectSticker.add(this.HlM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestDeselectSticker.add(this.jlM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestChangeStickerScale.add(this.$lM), ControllerHolder_1.ControllerHolder.PhotographController.OnManualFocusChanged.add(this.DeM);
        this.keM(ControllerHolder_1.ControllerHolder.PhotographController.IsAuxiliaryLineOn());
        this.GetItem(8)?.SetUIActive(!1);
        var t = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera();
        t?.OnTiltRollChanged.add(this.ReM), t?.OnTemplateDepthOfFieldChanged.add(this.weM)
    }
    OnAfterPlayStartSequence()
    {
        super.OnAfterPlayStartSequence(), ControllerHolder_1.ControllerHolder.PhotographController.GetManualFocusOn() && this.JaM()
    }
    OnBeforeShow()
    {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(this.Info.Name), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt)
    }
    OnAddEventListener()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate2; this.tIv), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB; this.klM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.CameraFocusHor; this.qlM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.CameraFocusVer; this.FlM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt);
        var t = this.GetDraggable(0);
        t.OnPointerBeginDragCallBack.Bind(this.Pgt), t.OnPointerDownCallBack.Bind(this.Pgt), t.OnPointerDragCallBack.Bind(this.bQi), t.OnPointerEndDragCallBack.Bind(this.xgt), t.OnPointerUpCallBack.Bind(this.xgt), t.OnPointerScrollCallBack.Bind(this.vWd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhotographViewCaptureMode; this.Tvv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdateNavigationListener; this.guM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.Rvv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.Lvv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhotographSetVisible; this.NEl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl)
    }
    OnTick(t)
    {
        var i = this.yil.FovInputValue + this.MeM;
        0 !== i && (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i); this.JAu?.SyncFovFromCamera(); this.MeM = 0), 0 !== this.yil.MoveForwardInputValue && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward; this.yil.MoveForwardInputValue), 0 !== this.yil.MoveRightInputValue && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight; this.yil.MoveRightInputValue), 0 !== this.yil.MoveUpInputValue && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp; this.yil.MoveUpInputValue);
        0 === this.c_y && 0 === this.d_y || (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoPitch; this.c_y), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoYaw; this.d_y); this.c_y = 0; this.d_y = 0), !this.RlM || 0 === this.LlM && 0 === this.PlM || this.WlM(t), !this.SeM || 0 === this.duM && 0 === this.muM || this.fuM(t);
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
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate2; this.tIv), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB; this.klM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.CameraFocusHor; this.qlM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.CameraFocusVer; this.FlM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt);
        var t = this.GetDraggable(0);
        t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDownCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerUpCallBack.Unbind(), t.OnPointerScrollCallBack.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhotographViewCaptureMode; this.Tvv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdateNavigationListener; this.guM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.Rvv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.Lvv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhotographSetVisible; this.NEl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl);
        this.P_y();
        this.OlM()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy(), ControllerHolder_1.ControllerHolder.PhotographController.ResetPhotoCamera();
        this.GetItem(8)?.SetUIActive(!1);
        this.yil.OnRequestClose.delete(this.GeM);
        this.yil.OnRequestHideUi.delete(this.BeM);
        this.yil.OnRequestCreateSticker.delete(this.FeM);
        this.yil.OnRequestRemoveSticker.delete(this.tcM);
        this.yil.OnStickerSelectedChanged.delete(this.$eM);
        this.yil.OnFrameSelected.delete(this.WeM);
        this.yil.OnRequestPlaySwitchModeAnim = void 0;
        this.zaM?.SetResult(!0);
        this.zaM = void 0;
        this.yil.OnRequestWaitSwitchModeAnimEnd = void 0;
        this.vTM?.SetResult(!0);
        this.vTM = void 0;
        this.yil.OnDetailPanelClosed.delete(this.AeM);
        this.yil.OnDetailPanelOpened.delete(this.UeM);
        this.yil.OnModeChanged.delete(this.E_y), ControllerHolder_1.ControllerHolder.PhotographController.OnAuxiliaryLineChanged.delete(this.keM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestOpenLastDetailPanel.delete(this.xlM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestSelectSticker.delete(this.HlM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestDeselectSticker.delete(this.jlM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestChangeStickerScale.delete(this.$lM), ControllerHolder_1.ControllerHolder.PhotographController.OnManualFocusChanged.delete(this.DeM);
        var t = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera();
        t?.OnTiltRollChanged.delete(this.ReM), t?.OnTemplateDepthOfFieldChanged.delete(this.weM);
        this.OlM();
        this.peM?.Destroy();
        this.peM = void 0;
        this.ZuM = !1;
        this.PeM();
        this.cuM.OnOwnerChanged.delete(this._uM);
        ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner = void 0, ControllerHolder_1.ControllerHolder.PhotoSnapshotController.ClearSession()
    }
    P_y()
    {
        this.c_y = 0;
        this.d_y = 0;
        this.MeM = 0;
        this.yil.FovInputValue = 0;
        this.yil.MoveForwardInputValue = 0;
        this.yil.MoveRightInputValue = 0;
        this.yil.MoveUpInputValue = 0;
        this.duM = 0;
        this.muM = 0, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0)
    }
    JaM()
    {
        var t, i;
        this.IeM || (t = this.GetItem(8)) && (i = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World); t.SetUIActive(!0); t.SetLGUISpaceAbsolutePosition(this.KeM(new UE.Vector2D(i.X / 2, i.Y / 2))); this.PlayOrReplaySequence("Focus"))
    }
    beM(t)
    {
        var i;
        !this.IeM && ControllerHolder_1.ControllerHolder.PhotographController.GetManualFocusOn() && (i = this.GetItem(8)) && (i.SetUIActive(!0); i.SetLGUISpaceAbsolutePosition(this.KeM(t)); t = (i = ControllerHolder_1.ControllerHolder.PhotographController.GetHasFocusPoint()) ? "Success" : "Fail"; this.UiViewSequence?.StopSequenceByKey(i ? "Fail" : "Success"); this.PlayOrReplaySequence(t))
    }
    KeM(t)
    {
        return this.Q_t.Set(t.X, t.Y);
        this.Q_t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromViewportToLGUICanvas(this.Q_t.ToUeVector2D(!0))), new UE.Vector(this.Q_t.X; this.Q_t.Y, 0)
    }
    VlM(t)
    {
        return this.Q_t.Set(t.X, t.Y);
        this.Q_t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromLGUICanvasToViewport(this.Q_t.ToUeVector2D(!0))), new UE.Vector2D(this.Q_t.X; this.Q_t.Y)
    }
    Egt()
    {
        var t;
        TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() <= 1 || ((t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1.EFingerIndex.One))?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && ((t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1.EFingerIndex.Two))?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && (t = TouchFingerManager_1.TouchFingerManager.GetFingerExpandCloseValue(TouchFingerDefine_1.EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two); t = MathUtils_1.MathUtils.RangeClamp(t, PhotographDefine_1.MIN_TOUCH_MOVE_DIFFERENCE, PhotographDefine_1.MAX_TOUCH_MOVE_DIFFERENCE, -1, 1); this.SeM ? this.$lM(t) : this.JAu?.ChangeFovByDelta(t))
    }
    KMM(t)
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
    WlM(t)
    {
        var i, e, s;
        h = this.GetButton(12)?.RootUIComp;
        h && (this.blM && this.KlM(); s = CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoCursorMoveSpeed") ?? 1; i = h.GetLGUISpaceAbsolutePosition(); e = MathUtils_1.MathUtils.Clamp(i.X + this.LlM * s * t; this.DlM; this.AlM); s = MathUtils_1.MathUtils.Clamp(i.Y + this.PlM * s * t; this.UlM; this.BlM); h.SetLGUISpaceAbsolutePosition(new UE.Vector(e, s, i.Z)))
    }
    KlM()
    {
        this.blM = !1;
        var t = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        i = this.KeM(new UE.Vector2D(0, 0));
        t = this.KeM(new UE.Vector2D(t.X, t.Y));
        this.DlM = Math.min(i.X, t.X);
        this.AlM = Math.max(i.X, t.X);
        this.UlM = Math.min(i.Y, t.Y);
        this.BlM = Math.max(i.Y, t.Y)
    }
    GlM()
    {
        this.cuM.Request(3)
    }
    OlM()
    {
        this.cuM.Release(3)
    }
    dSl(t; i = !1)
    {
        this.mSl !== t && (this.GetItem(2)?.SetUIActive(t); this.GetItem(14)?.SetUIActive(!t); this.GetItem(20)?.SetUIActive(t || i); this.mSl = t)
    }
    OdM()
    {
        var t = this.yil.CurrentMode;
        i = this.RlM;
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
    oTM()
    {
        this.peM?.SetHotKeyVisible(this.ZuM && !this.IeM && !this.RlM)
    }
    CvM()
    {
        var t;
        i = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8);
        !i || (t = i.GetCurrentLightId()) <= 0 || (this.yil.CurrentLightId = t; t = PhotoLightById_1.configPhotoLightById.GetConfig(t); this.yil.CurrentLightDirection = t?.IsDefault ? 0 : Math.trunc(i.GetCurrentLightDirection()))
    }
    async VeM()
    {
        this.veM = !0;
        var t = new PhotoStickerItem_1.PhotoStickerItem;
        t.OnSelectMe = this.NeM;
        t.OnDeleteMe = this.jeM;
        t.SetBoundActor(this.GetItem(6).GetOwner()), await (this.peM = t).CreateThenShowByResourceIdAsync(STICKER_RES_ID; this.GetItem(6));
        this.veM = !1;
        this.yeM && (t.SetData(this.yeM); this.yeM = void 0);
        this.ecM(!0);
        this.JuM ? (this.JuM = !1; this.jeM(t)) : this.NeM(this.peM)
    }
    ecM(t)
    {
        this.peM && (this.ZuM = t; this.peM.SetUiActive(t); this.peM.SetEditable(t); this.oTM())
    }
    PeM()
    {
        this.HeM(!1)
    }
    HeM(t)
    {
        t ? this.cuM.Request(2, !0) : this.cuM.Release(2)
    }
    fuM(t)
    {
        var i;
        this.peM && (i = CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoStickerMoveSpeed") ?? 1; this.peM.MoveByDelta(this.duM * i * t; this.muM * i * t))
    }
    xeM(t)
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
                ++this.EeM;
                var e = ModelManager_1.ModelManager.FightPhotoModel.CalcFrameRect(i.AspectRatio, i.ScreenRatio);
                s = (ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8)?.ApplyFrame(i, e.WidthRatio, e.HeightRatio, !this.IeM); this.GetItem(10));
                s?.SetUIActive(2 === t);
                2 === t && s && (s.SetWidth(e.WidthPixel); s.SetHeight(e.HeightPixel); s.SetUIRelativeRotation(new UE.Rotator(0, 360 * i.RotationAngle, 0)));
                const h = this.GetTexture(11);
                if (5 !== t) h?.SetUIActive(!1);
                else if (h)
                {
                    const r = ++this.EeM;
                    o = e.WidthPixel * i.LengthRatio;
                    n = e.HeightPixel * i.WidthRatio;
                    _ = 360 * i.RotationAngle;
                    this.SetTextureByPath(i.TexturePath, h, void 0; t =>
                    {
                        t && r === this.EeM && (h.SetWidth(o); h.SetHeight(n); h.SetUIRelativeRotation(new UE.Rotator(0, _, 0)); h.SetUIActive(!0))
                    })
                }
                this.TeM = !0
            }
        }
    }
    J6_()
    {
        this.yil.ResetFrameId();
        this.TeM && (this.TeM = !1, ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8)?.ResetFrame(), ++this.EeM; this.GetItem(10)?.SetUIActive(!1); this.GetTexture(11)?.SetUIActive(!1))
    }
    IJo()
    {
        var t, i, e, s, h, r, o, n, _, l;
        a = this.GetText(13);
        a && (t = !Info_1.Info.IsBuildShipping && ControllerHolder_1.ControllerHolder.PhotographController.ShowPhotoDebugInfo; a.SetUIActive(t), t) && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.yil.CurrentMode); i = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache; e = FilterSettingById_1.configFilterSettingById.GetConfig(i); s = PhotoLightById_1.configPhotoLightById.GetConfig(this.yil.CurrentLightId); h = PhotoWindDirectionById_1.configPhotoWindDirectionById.GetConfig(this.yil.CurrentWindId); o = (r = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8))?.GetCurrentWeatherId() ?? 0; n = ModelManager_1.ModelManager.AreaModel.AreaInfo; _ = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(225); l = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(0)?.GetLensState(); a.SetText(`拍照调试信息(引擎下默认打开)
输入GM ShowPhotoDebugInfo#0 可关闭
模式:${this.ldM(t?.Name)},FOV:${ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()?.VirtualCamera.Fov.toFixed(1)??"-"}
${this.pvM(l)}
滤镜:${this.ldM(e?.NameTextId)}(${this._dM(this.udM(i))}),强度:${this.cdM(i)}
灯光:${this.ldM(s?.Name)}(${this._dM(this.ddM(s))}),方向:${this.yil.CurrentLightDirection}
时间(拍照停留):${r?.GetPhotoTime().toFixed(1)??"-"},真实时间:${ModelManager_1.ModelManager.TimeOfDayModel.GameTime.HourMinuteString}
天气(PPV盒子):${this.mdM(o)}(${this._dM(0<o)}),天气Id:${o},大世界天气Id:${ModelManager_1.ModelManager.WeatherModel.CurrentWeatherId},天气禁用:${ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor().IsWeatherForbidden}
区域Id:${n?.AreaId??"-"},天气库Id:${n?.WeatherGroupId??"-"}
植被风向:${this.ldM(h?.Name)}(${this._dM(this.gdM(h))}),强度:${this.yil.CurrentWindStrength}
禁用休闲动作:` + (_?.HasTag(698343876) ?? !1)))
    }
    pvM(t)
    {
        return t ? `偏移:前后 ${t.MoveOffsetX.toFixed(1)},左右 ${t.MoveOffsetY.toFixed(1)},上下 ${t.MoveOffsetZ.toFixed(1)}
旋转:俯仰 ${t.Pitch.toFixed(1)},偏航 ${t.Yaw.toFixed(1)},翻滚 ` + t.Roll.toFixed(1) : `偏移:前后 -,左右 -,上下 -
旋转:俯仰 -,偏航 -,翻滚 -`
    }
    udM(t)
    {
        return ModelManager_1.ModelManager.MenuModel.FilterChangedMap.get(t) ?? !1
    }
    cdM(t)
    {
        t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        return !t || t.length <= 2 ? 0 : Math.round(100 * t[2])
    }
    ddM(t)
    {
        return !(!t || t.IsDefault) && this.yil.CurrentLightDirection !== t.Direction
    }
    gdM(t)
    {
        return !(!t || t.IsDefault) && this.yil.CurrentWindStrength !== t.DefaultStrength
    }
    mdM(t)
    {
        return 0 === t ? this.ldM(PhotoWeatherById_1.configPhotoWeatherById.GetConfig(0)?.Name) : (t = WeatherById_1.configWeatherById.GetConfig(t)) ? this.ldM(PhotoWeatherById_1.configPhotoWeatherById.GetConfig(t.PhotoWeatherType)?.Name) : ""
    }
    _dM(t)
    {
        return t ? "已修改" : "默认"
    }
    ldM(t)
    {
        return t ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? t : ""
    }
}
exports.PhotoMainView = PhotoMainView;
//# sourceMappingURL=PhotoMainView.js.map
