"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackCameraControlView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
InputManager_1 = require("../../../Ui/Input/InputManager");
InputDistributeDefine_1 = require("../../../Ui/InputDistribute/InputDistributeDefine");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
UiProhibitFightInputCenter_1 = require("../../../Ui/InputDistribute/UiProhibit/UiProhibitFightInputCenter");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
QuickHackController_1 = require("../QuickHackController");
QuickHackCameraControlItem_1 = require("./QuickHackCameraControlItem");
CHANGE_FOV_INTERVAL = 100;
CAMERA_YAW_SLIDER_OFFSET = .015;
CAMERA_PITCH_SLIDER_OFFSET = .04;
class QuickHackCameraControlView extends UiTickViewBase_1.UiTickViewBase
{

    constructor()
    {

        super(...arguments);
        this.lqe = void 0;
        this.Rdp = void 0;
        this.$pt = void 0;
        this.Xyp = 1;
        this.Yyp = void 0;
        this.Ri0 = !1;
        this.Li0 = 0;
        this.wi0 = 0;
        this.Ldp = () =>
        {

            var e = new QuickHackCameraControlItem_1.QuickHackCameraControlItem;
            return e.RegisterOnCameraItemClick(this.Ynp), e
        };
        this.bdp = () =>
        {

            this.$pt.StopSequenceByKey("Switch", !1, !1);
            this.Ri0 = !0;
            this.$pt.PlaySequencePurely("Switch");
            var e = ModelManager_1.ModelManager.QuickHackModel;
            t = e.CameraControlPbDataIdList;
            t && (this.Rdp?.RefreshByData(t); this.Rdp?.SelectGridProxy(e.CurrentCameraControlIndex));
            this.El0();
            this.l10(!0)
        };
        this._cr = e =>
        {

            "Switch" === e && this.Ri0 && (this.Ri0 = !1, ModelManager_1.ModelManager.QuickHackModel.CameraControlAutoOpenQuickHack) && this.Pi0()
        };
        this.OnShowMouseCursor = e =>
        {

            this.bi0()
        };
        this.bi0 = () =>
        {

            this.GetItem(12).SetUIActive(Info_1.Info.IsInKeyBoard() && !InputManager_1.InputManager.IsShowMouseCursor())
        };
        this.wdp = () =>
        {

            ModelManager_1.ModelManager.QuickHackModel.IsQuickHacking || QuickHackController_1.QuickHackController.ChangeNextCamera(!1)
        };
        this.Pdp = () =>
        {

            ModelManager_1.ModelManager.QuickHackModel.IsQuickHacking || QuickHackController_1.QuickHackController.ChangeNextCamera(!0)
        };
        this.Ynp = e =>
        {

            ModelManager_1.ModelManager.QuickHackModel.IsQuickHacking || QuickHackController_1.QuickHackController.ChangeCameraByPbDataId(e)
        };
        this.znp = () =>
        {

            ModelManager_1.ModelManager.QuickHackModel.IsQuickHacking || ControllerHolder_1.ControllerHolder.PhotographController.ScreenShot(
            {

                ScreenShot: !0,
                PrepareFullScreenShot: !0,
                IsHiddenBattleView: !1,
                HandBookPhotoData: void 0,
                GachaData: void 0,
                FragmentMemory: void 0,
                RoleSkinData: void 0
            })
        };
        this.Jnp = () =>
        {

            this.IsShow && this.Pi0()
        };
        this.lPe = () =>
        {

            ModelManager_1.ModelManager.QuickHackModel.IsQuickHacking || QuickHackController_1.QuickHackController.CloseQuickHackCameraControl()
        };
        this.zyp = () =>
        {

            ModelManager_1.ModelManager.QuickHackModel.IsQuickHacking || (this.Jyp(1); this.Zyp(); this.Yyp = TimerSystem_1.GameplayTimerSystem.Forever(this.eSp, CHANGE_FOV_INTERVAL))
        };
        this.tSp = () =>
        {

            ModelManager_1.ModelManager.QuickHackModel.IsQuickHacking || (this.Jyp(-1); this.Zyp(); this.Yyp = TimerSystem_1.GameplayTimerSystem.Forever(this.FQi, CHANGE_FOV_INTERVAL))
        };
        this.iSp = () =>
        {

            this.Zyp()
        };
        this.rSp = () =>
        {

            this.Zyp()
        };
        this.eSp = () =>
        {

            this.Jyp(1)
        };
        this.FQi = () =>
        {

            this.Jyp(-1)
        };
        this.CHs = (e; t = 0) =>
        {

            this.oSp(e)
        };
        this.cci = (e, t) =>
        {

            ModelManager_1.ModelManager.QuickHackModel.IsQuickHacking || 0 !== t && this.Jyp(t * this.Xyp)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIButtonComponent], [4, UE.UISliderComponent], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIButtonComponent], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent], [12, UE.UIItem], [14, UE.UISliderComponent], [13, UE.UISliderComponent]];
        this.BtnBindInfo = [[6;
this.wdp], [7;
this.Pdp], [10;
this.znp], [11;
this.Jnp]]
    }
    async OnBeforeStartAsync()
    {

        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
        this.lqe.SetTitle("");
        this.lqe.SetHelpBtnActive(!1);
        this.lqe.SetCloseCallBack(this.lPe)
    }
    OnStart()
    {

        this.Xyp = CommonParamById_1.configCommonParamById.GetFloatConfig("CommonCameraZoomSpeed") ?? 1;
        this.Rdp = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8); this.Ldp; this.GetItem(9).GetOwner());
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.$pt.BindOnEndSequenceEvent(this._cr)
    }
    OnBeforeShow()
    {

        var e, t;
        i = ModelManager_1.ModelManager.QuickHackModel;
        this.Rdp && (t = void 0 !== (e = i.CameraControlPbDataIdList) ? e.length : -1; i = i.CurrentCameraControlIndex, e && (this.Rdp.RefreshByData(e); this.Rdp.SelectGridProxy(i)), 2 <= t) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "QuickHack_MultiCamera");
        this.bi0(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnShowMouseCursor; this.OnShowMouseCursor), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.bi0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuickHackCameraControlChange; this.bdp), UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.RegisterExtraRefreshData(this.Info.Name, this), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag();
        this.GetSlider(4).OnValueChangeCb.Bind(this.CHs);
        this.El0()
    }
    async OnPlayingStartSequenceAsync()
    {

        QuickHackController_1.QuickHackController.ChangeCameraByCurrentPbDataId();
        this.l10(!0), await super.OnPlayingStartSequenceAsync()
    }
    OnAfterShow()
    {

        var e = this.GetButton(3);
        e = (e.OnPointDownCallBack.Bind(this.zyp), e.OnPointUpCallBack.Bind(this.iSp), e.OnPointCancelCallBack.Bind(this.iSp); this.GetButton(5));
        e.OnPointDownCallBack.Bind(this.tSp), e.OnPointUpCallBack.Bind(this.rSp), e.OnPointCancelCallBack.Bind(this.rSp), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.WheelAxis; this.cci), ModelManager_1.ModelManager.QuickHackModel.CameraControlAutoOpenQuickHack && this.Pi0()
    }
    OnTick()
    {

        this.l10()
    }
    l10(e = !1)
    {

        var t = ModelManager_1.ModelManager.CameraModel.CameraRotator;
        i = t.Pitch;
        i = (!e && i === this.Li0 || (this.Ai0(i); this.Li0 = i), t.Yaw);
        !e && i === this.wi0 || (this.Ui0(i); this.wi0 = i)
    }
    Ai0(e)
    {

        var t = ModelManager_1.ModelManager.QuickHackModel;
        e = MathUtils_1.MathUtils.WrapAngle(e - t.CameraControlDefaultPitch);
        let i = .5;
        var r = t.CameraControlPitchMin;
        t = t.CameraControlPitchMax;
        1e-4 < Math.abs(r - t) && (i = MathUtils_1.MathUtils.RangeClamp(e, r, t, CAMERA_PITCH_SLIDER_OFFSET, 1 - CAMERA_PITCH_SLIDER_OFFSET));
        this.GetText(0).SetText(Math.round(e).toString());
        this.GetSlider(14).SetValue(i, !1)
    }
    Ui0(e)
    {

        var t = ModelManager_1.ModelManager.QuickHackModel;
        e = MathUtils_1.MathUtils.WrapAngle(e - t.CameraControlDefaultYaw);
        let i = .5;
        var r = t.CameraControlYawMin;
        t = t.CameraControlYawMax;
        1e-4 < Math.abs(r - t) && (i = MathUtils_1.MathUtils.RangeClamp(e, r, t, CAMERA_YAW_SLIDER_OFFSET, 1 - CAMERA_YAW_SLIDER_OFFSET));
        this.GetText(1).SetText(Math.round(e).toString());
        this.GetSlider(13).SetValue(i, !1)
    }
    OnBeforeDestroy()
    {

        this.$pt?.Clear();
        this.$pt = void 0, QuickHackController_1.QuickHackController.CloseQuickHackCameraControl()
    }
    OnAfterHide()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnShowMouseCursor; this.OnShowMouseCursor), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.bi0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackCameraControlChange; this.bdp), UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.UnRegisterExtraRefreshData(this.Info.Name), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag();
        this.GetSlider(4).OnValueChangeCb.Unbind(), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.WheelAxis; this.cci)
    }
    El0()
    {

        var e = this.GetSlider(4);
        t = ModelManager_1.ModelManager.QuickHackModel;
        i = t.CameraControlMinFov;
        r = t.CameraControlMaxFov;
        t = MathUtils_1.MathUtils.RangeClamp(t.CameraControlDefaultFov, i, r, r, i);
        e.SetMinValue(i, !1, !1);
        e.SetMaxValue(r, !1, !1);
        e.SetValue(t, !1)
    }
    CheckCondition()
    {

        return !InputManager_1.InputManager.IsShowMouseCursor() || !Info_1.Info.IsInKeyBoard()
    }
    GetDistributeTags()
    {

        return [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput.CameraRotationTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.MouseInputTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.NavigationTag]
    }
    Pi0()
    {

        ModelManager_1.ModelManager.QuickHackModel.IsQuickHacking || (this.iSp(); this.rSp(); this.$pt.PlaySequencePurely("Invade"), QuickHackController_1.QuickHackController.OpenQuickHackByCameraControl(() =>
        {

            this.$pt && (this.$pt.StopSequenceByKey("Invade", !1, !1); this.$pt.PlaySequencePurely("InvadeOut"))
        }))
    }
    Zyp()
    {

        this.Yyp?.Remove();
        this.Yyp = void 0
    }
    Jyp(e)
    {

        var t = this.GetSlider(4);
        e = t.GetValue() + e;
        t.SetValue(e, !1);
        this.oSp(e)
    }
    oSp(e)
    {

        var t = ModelManager_1.ModelManager.QuickHackModel;
        i = t.CameraControlMinFov;
        t = t.CameraControlMaxFov;
        e = MathUtils_1.MathUtils.RangeClamp(e, i, t, t, i);
        QuickHackController_1.QuickHackController.UpdateCameraControlFov(e)
    }
}
exports.QuickHackCameraControlView = QuickHackCameraControlView;
//# sourceMappingURL=QuickHackCameraControlView.js.map
