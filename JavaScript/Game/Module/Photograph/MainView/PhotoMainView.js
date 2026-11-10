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
        this.tbM = new PhotoJoystickOwnerController_1.PhotoJoystickOwnerController;
        this.iF1 = void 0;
        this.tf0 = void 0;
        this.JAu = void 0;
        this.pIM = void 0;
        this.o6M = void 0;
        this.HCM = void 0;
        this.jCM = !1;
        this.qbM = !1;
        this.FbM = !1;
        this.$CM = void 0;
        this.ibM = 0;
        this.rbM = 0;
        this.bzt = !1;
        this.idy = 0;
        this.rdy = 0;
        this.edy = 0;
        this.tdy = 0;
        this.KCM = 0;
        this.cSl = !1;
        this.mSl = !0;
        this.Q_t = Vector2D_1.Vector2D.Create();
        this.JTM = 0;
        this.ZTM = 0;
        this.eRM = !0;
        this.tRM = 0;
        this.iRM = 0;
        this.rRM = 0;
        this.oRM = 0;
        this.QCM = 0;
        this.XCM = !1;
        this.YCM = !1;
        this.zCM = t =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.OnCameraTiltRollChanged(t)
        };
        this.JCM = (t, i) =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.OnTemplateDepthOfFieldChanged(t, i)
        };
        this.nRM = () =>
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
            0 === i || !Info_1.Info.IsInGamepad() || this.WCM || (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i); this.JAu?.SyncFovFromCamera())
        };
        this.k8i = (t, i) =>
        {
            0 === i || !Info_1.Info.IsInGamepad() || this.WCM || (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i); this.JAu?.SyncFovFromCamera())
        };
        this.vWi = (t, i) =>
        {
            switch (this.tbM.Current)
            {
                case 2:
                    this.rbM = i;
                    break;
                case 0:
                    0 !== i && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, i)
            }
        };
        this.MWi = (t, i) =>
        {
            switch (this.tbM.Current)
            {
                case 2:
                    this.ibM = i;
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
            this.cSl || (this.zTM || this.dSl(!0); this.WCM ? this.e0M() : t && (t = t.pointerPosition; t = new UE.Vector2D(t.X, t.Y), ControllerHolder_1.ControllerHolder.PhotographController.FocusAtScreenPosition(t); this.t0M(t)))
        };
        this.i0M = t =>
        {
            t ? this.vIM() : this.GetItem(8)?.SetUIActive(!1)
        };
        this.yIM = async t =>
        {
            3 === t ? AudioSystem_1.AudioSystem.PostEvent("play_ui_camera_zoom_out") : (t = new CustomPromise_1.CustomPromise; this.pIM = t; this.RootActor?.OnSequencePlayEvent.Bind(this.SIM); this.UiViewSequence?.RemoveSequenceFinishEvent("Switch3"; this.n6M); this.UiViewSequence?.AddSequenceFinishEvent("Switch3"; this.n6M); this.PlayOrReplaySequence("Switch3", !0), await t.Promise; this.pIM === t && (this.pIM = void 0; this.RootActor?.OnSequencePlayEvent.Unbind()))
        };
        this.s6M = async t =>
        {
            3 !== t && this.UiViewSequence?.HasSequenceNameInPlaying("Switch3") && (t = new CustomPromise_1.CustomPromise, await (this.o6M = t).Promise; this.o6M === t) && (this.o6M = void 0)
        };
        this.n6M = () =>
        {
            this.o6M?.SetResult(!0)
        };
        this.SIM = (t, i) =>
        {
            i === SWITCH_MODE_BLACK_SCREEN_EVENT && this.pIM?.SetResult(!0)
        };
        this.r0M = () =>
        {
            this.PlayOrReplaySequence("Close1")
        };
        this.o0M = () =>
        {
            this.PlayOrReplaySequence("BaseStart")
        };
        this.Eqt = (t, i) =>
        {
            2 === i.TouchType && this.Egt()
        };
        this.vWd = t =>
        {
            t && 0 !== t.scrollAxisValue && (this.KCM += t.scrollAxisValue)
        };
        this.sRM = (t, i) =>
        {
            Info_1.Info.IsInGamepad() && (0 === i ? this.aRM() : 1 !== i || this.j3M(t) || this.hRM())
        };
        this.lRM = (t, i) =>
        {
            this.zTM && (this.JTM = i)
        };
        this._RM = (t, i) =>
        {
            this.zTM && (this.ZTM = i)
        };
        this.uRM = () =>
        {
            var t;
            this.zTM && (t = this.GetButton(12)?.RootUIComp) && (t = this.cRM(t.GetLGUISpaceAbsolutePosition()), ControllerHolder_1.ControllerHolder.PhotographController.FocusAtScreenPosition(t); this.t0M(t))
        };
        this.Etl = (t, i) =>
        {
            2 !== i && (this.hRM(); this.v5M())
        };
        this.n0M = () =>
        {
            this.dSl(!1)
        };
        this._dy = t =>
        {
            this.DAM();
            this.uOM()
        };
        this.NEl = () =>
        {
            this.dSl(!0)
        };
        this.Tvv = (t, i) =>
        {
            t ? (this.dSl(!1); this.e0M(); this.iF1?.SetUiActive(i); this.XCM = !0; this.v5M(); this.GetItem(8)?.SetUIActive(!1); this.GetItem(7)?.SetUIActive(!1)) : (this.dSl(!0); this.iF1?.SetUiActive(!1); this.XCM = !1; this.v5M(); this.a0M(ControllerHolder_1.ControllerHolder.PhotographController.IsAuxiliaryLineOn()));
            this.s0M(this.yil.CurrentFrameId)
        };
        this.a0M = t =>
        {
            this.GetItem(7)?.SetUIActive(t)
        };
        this.h0M = () =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.ClosePhotoCamera()
        };
        this.u0M = t =>
        {
            this.yil.SetStickerId(t.Id);
            this.HCM ? (this.HCM.SetData(t); this.NbM(!0); this.c0M(this.HCM)) : (this.$CM = t; this.jCM ? this.qbM = !1 : this.d0M())
        };
        this.c0M = t =>
        {
            this.HCM === t && this.FbM && this.m0M(!0)
        };
        this.g0M = t =>
        {
            if (this.HCM === t && this.FbM)
            {
                this.m0M(!1);
                this.NbM(!1);
                this.yil.SetStickerId(0);
                for (const i of this.yil.OnStickerRemoved) i()
            }
        };
        this.VbM = () =>
        {
            this.HCM && (this.jCM ? this.qbM = !0 : this.g0M(this.HCM))
        };
        this.f0M = t =>
        {
            this.tf0?.SetStickerEditing(t);
            this.JAu?.SetStickerEditing(t)
        };
        this.dRM = () =>
        {
            this.HCM && this.FbM && this.c0M(this.HCM)
        };
        this.mRM = () =>
        {
            this.e0M()
        };
        this.gRM = t =>
        {
            this.WCM && this.HCM && this.FbM && this.HCM.ChangeScaleByDelta(t * (CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoStickerScaleStep") ?? .01))
        };
        this.obM = () =>
        {
            this.tbM.OnNavigationFocusChanged()
        };
        this.$PM = (t, i) =>
        {
            switch (t)
            {
                case 2:
                    this.ibM = 0;
                    this.rbM = 0;
                    this.HCM?.SetSelected(!1);
                    for (const e of this.yil.OnStickerSelectedChanged) e(!1);
                    this.GetItem(20)?.SetUIActive(this.mSl);
                    break;
                case 3:
                    this.JTM = 0;
                    this.ZTM = 0;
                    this.GetButton(12)?.RootUIComp?.SetUIActive(!1);
                    this.dSl(!0, !0)
            }
            switch (i)
            {
                case 2:
                    this.HCM?.SetSelected(!0);
                    for (const s of this.yil.OnStickerSelectedChanged) s(!0);
                    this.GetItem(20)?.SetUIActive(!1);
                    break;
                case 3:
                    this.GetButton(12)?.RootUIComp?.SetUIActive(!0);
                    this.dSl(!1, !0)
            }
            this.v5M()
        };
        this.C0M = t =>
        {
            this.s0M(t)
        };
        this.ZL1 = () =>
        {
            this.eRM = !0;
            this.s0M(this.yil.CurrentFrameId)
        }
    }
    get WCM()
    {
        return 2 === this.tbM.Current
    }
    get zTM()
    {
        return 3 === this.tbM.Current
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIDraggableComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UITexture], [12, UE.UIButtonComponent], [13, UE.UIText], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem]];
        this.BtnBindInfo = [[12;
this.uRM]]
    }
    async OnBeforeStartAsync()
    {
        ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner = this.tbM;
        this.tbM.OnOwnerChanged.add(this.$PM);
        this.tbM.InitNavigationFocusState(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.KuroEnableScreenFilter 1");
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        t = (FormationDataController_1.FormationDataController.AddPlayerTag(t, -1305636340), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.EnterPhotoCamera(0, void 0), ControllerHolder_1.ControllerHolder.PhotographController.ApplyModeSetupOptions(0, void 0); this.yil.SetMode(0), ControllerHolder_1.ControllerHolder.PhotographController.CloseBlackScreen(); this.iF1 = new PhotoSaveMarkItem_1.PhotoSaveMarkItem; this.iF1.CreateByActorAsync(this.GetItem(1).GetOwner()));
        i = (this.tf0 = new PhotoLeftPanel_1.PhotoLeftPanel; this.tf0.SetViewModel(this.yil); this.tf0.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()));
        e = (this.JAu = new PhotoRightPanel_1.PhotoRightPanel; this.JAu.SetViewModel(this.yil); this.JAu.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()));
        await Promise.all([t, i, e]);
        this.GetItem(14)?.SetUIActive(!1);
        this.DAM()
    }
    OnStart()
    {
        this.yil.OnRequestClose.add(this.h0M);
        this.yil.OnRequestHideUi.add(this.n0M);
        this.yil.OnRequestCreateSticker.add(this.u0M);
        this.yil.OnRequestRemoveSticker.add(this.VbM);
        this.yil.OnStickerSelectedChanged.add(this.f0M);
        this.yil.OnFrameSelected.add(this.C0M);
        this.yil.OnRequestPlaySwitchModeAnim = this.yIM;
        this.yil.OnRequestWaitSwitchModeAnimEnd = this.s6M;
        this.yil.OnDetailPanelClosed.add(this.r0M);
        this.yil.OnDetailPanelOpened.add(this.o0M);
        this.yil.OnModeChanged.add(this._dy), ControllerHolder_1.ControllerHolder.PhotographController.OnAuxiliaryLineChanged.add(this.a0M), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestOpenLastDetailPanel.add(this.nRM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestSelectSticker.add(this.dRM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestDeselectSticker.add(this.mRM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestChangeStickerScale.add(this.gRM), ControllerHolder_1.ControllerHolder.PhotographController.OnManualFocusChanged.add(this.i0M);
        this.a0M(ControllerHolder_1.ControllerHolder.PhotographController.IsAuxiliaryLineOn());
        this.GetItem(8)?.SetUIActive(!1);
        var t = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera();
        t?.OnTiltRollChanged.add(this.zCM), t?.OnTemplateDepthOfFieldChanged.add(this.JCM)
    }
    OnAfterPlayStartSequence()
    {
        super.OnAfterPlayStartSequence(), ControllerHolder_1.ControllerHolder.PhotographController.GetManualFocusOn() && this.vIM()
    }
    OnBeforeShow()
    {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag(this.Info.Name), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt)
    }
    OnAddEventListener()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate2; this.tIv), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB; this.sRM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.CameraFocusHor; this.lRM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.CameraFocusVer; this._RM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt);
        var t = this.GetDraggable(0);
        t.OnPointerBeginDragCallBack.Bind(this.Pgt), t.OnPointerDownCallBack.Bind(this.Pgt), t.OnPointerDragCallBack.Bind(this.bQi), t.OnPointerEndDragCallBack.Bind(this.xgt), t.OnPointerUpCallBack.Bind(this.xgt), t.OnPointerScrollCallBack.Bind(this.vWd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhotographViewCaptureMode; this.Tvv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UpdateNavigationListener; this.obM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.Rvv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.Lvv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhotographSetVisible; this.NEl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl)
    }
    OnTick(t)
    {
        var i = this.yil.FovInputValue + this.KCM;
        0 !== i && (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i); this.JAu?.SyncFovFromCamera(); this.KCM = 0), 0 !== this.yil.MoveForwardInputValue && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward; this.yil.MoveForwardInputValue), 0 !== this.yil.MoveRightInputValue && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight; this.yil.MoveRightInputValue), 0 !== this.yil.MoveUpInputValue && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp; this.yil.MoveUpInputValue);
        0 === this.edy && 0 === this.tdy || (ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoPitch; this.edy), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoYaw; this.tdy); this.edy = 0; this.tdy = 0), !this.zTM || 0 === this.JTM && 0 === this.ZTM || this.fRM(t), !this.WCM || 0 === this.ibM && 0 === this.rbM || this.nbM(t);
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
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate2; this.tIv), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.UI键盘Q手柄LB; this.sRM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.CameraFocusHor; this.lRM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.CameraFocusVer; this._RM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2]; this.Eqt);
        var t = this.GetDraggable(0);
        t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDownCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerUpCallBack.Unbind(), t.OnPointerScrollCallBack.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhotographViewCaptureMode; this.Tvv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.ZL1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UpdateNavigationListener; this.obM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.Rvv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.Lvv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhotographSetVisible; this.NEl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl);
        this.Cdy();
        this.hRM()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        t = (FormationDataController_1.FormationDataController.RemovePlayerTag(t, -1305636340), ControllerHolder_1.ControllerHolder.PhotographController.ResetPhotoCamera(); this.GetItem(8)?.SetUIActive(!1); this.yil.OnRequestClose.delete(this.h0M); this.yil.OnRequestHideUi.delete(this.n0M); this.yil.OnRequestCreateSticker.delete(this.u0M); this.yil.OnRequestRemoveSticker.delete(this.VbM); this.yil.OnStickerSelectedChanged.delete(this.f0M); this.yil.OnFrameSelected.delete(this.C0M); this.yil.OnRequestPlaySwitchModeAnim = void 0; this.pIM?.SetResult(!0); this.pIM = void 0; this.yil.OnRequestWaitSwitchModeAnimEnd = void 0; this.o6M?.SetResult(!0); this.o6M = void 0; this.yil.OnDetailPanelClosed.delete(this.r0M); this.yil.OnDetailPanelOpened.delete(this.o0M); this.yil.OnModeChanged.delete(this._dy), ControllerHolder_1.ControllerHolder.PhotographController.OnAuxiliaryLineChanged.delete(this.a0M), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestOpenLastDetailPanel.delete(this.nRM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestSelectSticker.delete(this.dRM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestDeselectSticker.delete(this.mRM), ControllerHolder_1.ControllerHolder.PhotographController.OnRequestChangeStickerScale.delete(this.gRM), ControllerHolder_1.ControllerHolder.PhotographController.OnManualFocusChanged.delete(this.i0M), ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera());
        t?.OnTiltRollChanged.delete(this.zCM), t?.OnTemplateDepthOfFieldChanged.delete(this.JCM);
        this.hRM();
        this.HCM?.Destroy();
        this.HCM = void 0;
        this.FbM = !1;
        this.e0M();
        this.tbM.OnOwnerChanged.delete(this.$PM);
        ControllerHolder_1.ControllerHolder.PhotographController.CurrentJoystickOwner = void 0, ControllerHolder_1.ControllerHolder.PhotoSnapshotController.ClearSession()
    }
    Cdy()
    {
        this.edy = 0;
        this.tdy = 0;
        this.KCM = 0;
        this.yil.FovInputValue = 0;
        this.yil.MoveForwardInputValue = 0;
        this.yil.MoveRightInputValue = 0;
        this.yil.MoveUpInputValue = 0;
        this.ibM = 0;
        this.rbM = 0, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, 0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0)
    }
    vIM()
    {
        var t, i;
        this.XCM || (t = this.GetItem(8)) && (i = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World); t.SetUIActive(!0); t.SetLGUISpaceAbsolutePosition(this.p0M(new UE.Vector2D(i.X / 2, i.Y / 2))); this.PlayOrReplaySequence("Focus"))
    }
    t0M(t)
    {
        var i;
        !this.XCM && ControllerHolder_1.ControllerHolder.PhotographController.GetManualFocusOn() && (i = this.GetItem(8)) && (i.SetUIActive(!0); i.SetLGUISpaceAbsolutePosition(this.p0M(t)); t = (i = ControllerHolder_1.ControllerHolder.PhotographController.GetHasFocusPoint()) ? "Success" : "Fail"; this.UiViewSequence?.StopSequenceByKey(i ? "Fail" : "Success"); this.PlayOrReplaySequence(t))
    }
    p0M(t)
    {
        return this.Q_t.Set(t.X, t.Y);
        this.Q_t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromViewportToLGUICanvas(this.Q_t.ToUeVector2D(!0))), new UE.Vector(this.Q_t.X; this.Q_t.Y, 0)
    }
    cRM(t)
    {
        return this.Q_t.Set(t.X, t.Y);
        this.Q_t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler().ConvertPositionFromLGUICanvasToViewport(this.Q_t.ToUeVector2D(!0))), new UE.Vector2D(this.Q_t.X; this.Q_t.Y)
    }
    Egt()
    {
        var t;
        TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() <= 1 || ((t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1.EFingerIndex.One))?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && ((t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1.EFingerIndex.Two))?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && (t = TouchFingerManager_1.TouchFingerManager.GetFingerExpandCloseValue(TouchFingerDefine_1.EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two); t = MathUtils_1.MathUtils.RangeClamp(t, PhotographDefine_1.MIN_TOUCH_MOVE_DIFFERENCE, PhotographDefine_1.MAX_TOUCH_MOVE_DIFFERENCE, -1, 1); this.WCM ? this.gRM(t) : this.JAu?.ChangeFovByDelta(t))
    }
    j3M(t)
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
    fRM(t)
    {
        var i, e, s;
        h = this.GetButton(12)?.RootUIComp;
        h && (this.eRM && this.CRM(); s = CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoCursorMoveSpeed") ?? 1; i = h.GetLGUISpaceAbsolutePosition(); e = MathUtils_1.MathUtils.Clamp(i.X + this.JTM * s * t; this.tRM; this.iRM); s = MathUtils_1.MathUtils.Clamp(i.Y + this.ZTM * s * t; this.rRM; this.oRM); h.SetLGUISpaceAbsolutePosition(new UE.Vector(e, s, i.Z)))
    }
    CRM()
    {
        this.eRM = !1;
        var t = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        i = this.p0M(new UE.Vector2D(0, 0));
        t = this.p0M(new UE.Vector2D(t.X, t.Y));
        this.tRM = Math.min(i.X, t.X);
        this.iRM = Math.max(i.X, t.X);
        this.rRM = Math.min(i.Y, t.Y);
        this.oRM = Math.max(i.Y, t.Y)
    }
    aRM()
    {
        this.tbM.Request(3)
    }
    hRM()
    {
        this.tbM.Release(3)
    }
    dSl(t; i = !1)
    {
        this.mSl !== t && (this.GetItem(2)?.SetUIActive(t); this.GetItem(14)?.SetUIActive(!t); this.GetItem(20)?.SetUIActive(t || i); this.mSl = t)
    }
    DAM()
    {
        var t = this.yil.CurrentMode;
        i = this.zTM;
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
    v5M()
    {
        this.HCM?.SetHotKeyVisible(this.FbM && !this.XCM && !this.zTM)
    }
    uOM()
    {
        var t;
        i = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8);
        !i || (t = i.GetCurrentLightId()) <= 0 || (this.yil.CurrentLightId = t; t = PhotoLightById_1.configPhotoLightById.GetConfig(t); this.yil.CurrentLightDirection = t?.IsDefault ? 0 : Math.trunc(i.GetCurrentLightDirection()))
    }
    async d0M()
    {
        this.jCM = !0;
        var t = new PhotoStickerItem_1.PhotoStickerItem;
        t.OnSelectMe = this.c0M;
        t.OnDeleteMe = this.g0M;
        t.SetBoundActor(this.GetItem(6).GetOwner()), await (this.HCM = t).CreateThenShowByResourceIdAsync(STICKER_RES_ID; this.GetItem(6));
        this.jCM = !1;
        this.$CM && (t.SetData(this.$CM); this.$CM = void 0);
        this.NbM(!0);
        this.qbM ? (this.qbM = !1; this.g0M(t)) : this.c0M(this.HCM)
    }
    NbM(t)
    {
        this.HCM && (this.FbM = t; this.HCM.SetUiActive(t); this.HCM.SetEditable(t); this.v5M())
    }
    e0M()
    {
        this.m0M(!1)
    }
    m0M(t)
    {
        t ? this.tbM.Request(2, !0) : this.tbM.Release(2)
    }
    nbM(t)
    {
        var i;
        this.HCM && (i = CommonParamById_1.configCommonParamById.GetFloatConfig("PhotoStickerMoveSpeed") ?? 1; this.HCM.MoveByDelta(this.ibM * i * t; this.rbM * i * t))
    }
    s0M(t)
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
                ++this.QCM;
                var e = ModelManager_1.ModelManager.FightPhotoModel.CalcFrameRect(i.AspectRatio, i.ScreenRatio);
                s = (ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8)?.ApplyFrame(i, e.WidthRatio, e.HeightRatio, !this.XCM); this.GetItem(10));
                s?.SetUIActive(2 === t);
                2 === t && s && (s.SetWidth(e.WidthPixel); s.SetHeight(e.HeightPixel); s.SetUIRelativeRotation(new UE.Rotator(0, 360 * i.RotationAngle, 0)));
                const h = this.GetTexture(11);
                if (5 !== t) h?.SetUIActive(!1);
                else if (h)
                {
                    const r = ++this.QCM;
                    o = e.WidthPixel * i.LengthRatio;
                    n = e.HeightPixel * i.WidthRatio;
                    _ = 360 * i.RotationAngle;
                    this.SetTextureByPath(i.TexturePath, h, void 0; t =>
                    {
                        t && r === this.QCM && (h.SetWidth(o); h.SetHeight(n); h.SetUIRelativeRotation(new UE.Rotator(0, _, 0)); h.SetUIActive(!0))
                    })
                }
                this.YCM = !0
            }
        }
    }
    J6_()
    {
        this.yil.ResetFrameId();
        this.YCM && (this.YCM = !1, ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8)?.ResetFrame(), ++this.QCM; this.GetItem(10)?.SetUIActive(!1); this.GetTexture(11)?.SetUIActive(!1))
    }
    IJo()
    {
        var t, i, e, s, h, r, o, n, _, l;
        a = this.GetText(13);
        a && (t = !Info_1.Info.IsBuildShipping && ControllerHolder_1.ControllerHolder.PhotographController.ShowPhotoDebugInfo; a.SetUIActive(t), t) && (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.yil.CurrentMode); i = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache; e = FilterSettingById_1.configFilterSettingById.GetConfig(i); s = PhotoLightById_1.configPhotoLightById.GetConfig(this.yil.CurrentLightId); h = PhotoWindDirectionById_1.configPhotoWindDirectionById.GetConfig(this.yil.CurrentWindId); o = (r = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(8))?.GetCurrentWeatherId() ?? 0; n = ModelManager_1.ModelManager.AreaModel.AreaInfo; _ = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.GetComponent(227); l = ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCameraComponent(0)?.GetLensState(); a.SetText(`拍照调试信息(引擎下默认打开)
输入GM ShowPhotoDebugInfo#0 可关闭
模式:${this.iAM(t?.Name)},FOV:${ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()?.VirtualCamera.Fov.toFixed(1)??"-"}
${this.cOM(l)}
滤镜:${this.iAM(e?.NameTextId)}(${this.rAM(this.oAM(i))}),强度:${this.nAM(i)}
灯光:${this.iAM(s?.Name)}(${this.rAM(this.sAM(s))}),方向:${this.yil.CurrentLightDirection}
时间(拍照停留):${r?.GetPhotoTime().toFixed(1)??"-"},真实时间:${ModelManager_1.ModelManager.TimeOfDayModel.GameTime.HourMinuteString}
天气(PPV盒子):${this.aAM(o)}(${this.rAM(0<o)}),天气Id:${o},大世界天气Id:${ModelManager_1.ModelManager.WeatherModel.CurrentWeatherId},天气禁用:${ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor().IsWeatherForbidden}
区域Id:${n?.AreaId??"-"},天气库Id:${n?.WeatherGroupId??"-"}
植被风向:${this.iAM(h?.Name)}(${this.rAM(this.hAM(h))}),强度:${this.yil.CurrentWindStrength}
禁用休闲动作:` + (_?.HasTag(698343876) ?? !1)))
    }
    cOM(t)
    {
        return t ? `偏移:前后 ${t.MoveOffsetX.toFixed(1)},左右 ${t.MoveOffsetY.toFixed(1)},上下 ${t.MoveOffsetZ.toFixed(1)}
旋转:俯仰 ${t.Pitch.toFixed(1)},偏航 ${t.Yaw.toFixed(1)},翻滚 ` + t.Roll.toFixed(1) : `偏移:前后 -,左右 -,上下 -
旋转:俯仰 -,偏航 -,翻滚 -`
    }
    oAM(t)
    {
        return ModelManager_1.ModelManager.MenuModel.FilterChangedMap.get(t) ?? !1
    }
    nAM(t)
    {
        t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        return !t || t.length <= 2 ? 0 : Math.round(100 * t[2])
    }
    sAM(t)
    {
        return !(!t || t.IsDefault) && this.yil.CurrentLightDirection !== t.Direction
    }
    hAM(t)
    {
        return !(!t || t.IsDefault) && this.yil.CurrentWindStrength !== t.DefaultStrength
    }
    aAM(t)
    {
        return 0 === t ? this.iAM(PhotoWeatherById_1.configPhotoWeatherById.GetConfig(0)?.Name) : (t = WeatherById_1.configWeatherById.GetConfig(t)) ? this.iAM(PhotoWeatherById_1.configPhotoWeatherById.GetConfig(t.PhotoWeatherType)?.Name) : ""
    }
    rAM(t)
    {
        return t ? "已修改" : "默认"
    }
    iAM(t)
    {
        return t ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? t : ""
    }
}
exports.PhotoMainView = PhotoMainView;
//# sourceMappingURL=PhotoMainView.js.map
