"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoRightPanel = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
PhotoCameraUtil_1 = require("../../../../Camera/FightCameraController/SpecialGameplay/PhotoCamera/PhotoCameraUtil");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GameUtils_1 = require("../../../../GameUtils");
Global_1 = require("../../../../Global");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
UiLayer_1 = require("../../../../Ui/UiLayer");
UiManager_1 = require("../../../../Ui/UiManager");
LogReportController_1 = require("../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
ScreenShotManager_1 = require("../../../ScreenShot/ScreenShotManager");
TimeOfDayModel_1 = require("../../../TimeOfDay/TimeOfDayModel");
PhotoModeCollisionHelper_1 = require("../../PhotoModeCollisionHelper");
PhotoSelfieTeamHelper_1 = require("../../PhotoSelfieTeamHelper");
FOV_AXIS_VALUE = .1;
FOV_SYNC_TOLERANCE = .01;
MODE_SWITCH_MASK_TAG = "PhotoCameraModeSwitch";
class PhotoRightPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.yil = void 0;
        this.pCM = !1;
        this.vCM = e =>
        {
            var e = this.yCM(e);
            t = this.ldy();
            t && (t.VirtualCamera.Fov = e);
            this.SCM(e)
        };
        this.MCM = () =>
        {
            this.yil.FovInputValue = 0, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0);
            this.SCM(this.ldy()?.VirtualCamera.Fov ?? 0)
        };
        this._dy = () =>
        {
            var e = this.ldy()?.CurrentMode;
            void 0 !== e && (this.cdy(e); this.yil.SetMode(e); this.udy())
        };
        this.lPe = () =>
        {
            for (const e of this.yil.OnRequestClose) e()
        };
        this.RCM = () =>
        {
            this.pCM || this.yil.IsSwitchingMode || (this.pCM = !0; this.wCM())
        };
        this.jtu = () =>
        {
            this.ldy()?.ResetToModeDefault(), ControllerHolder_1.ControllerHolder.PhotographController.ResetDepthOfFieldToDefault();
            this.udy();
            for (const e of this.yil.OnCameraReset) e()
        };
        this.LCM = () =>
        {
            for (const e of this.yil.OnRequestHideUi) e()
        };
        this.PCM = e =>
        {
            this.bCM(e, 0)
        };
        this.DCM = e =>
        {
            1 !== e || ModelManager_1.ModelManager.FunctionModel.IsOpen(10160) ? this.bCM(e, 1) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ConditionGroup_13000273_Description"); this.cdy(this.yil.CurrentMode))
        };
        this.ACM = e =>
        {
            this.bCM(e, 2)
        };
        this.UCM = e =>
        {
            this.BCM(1 === e ? 3 : 0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISliderComponent], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIExtendToggle], [5, UE.UIExtendToggle], [6, UE.UIButtonComponent], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UIExtendToggle], [11, UE.UIExtendToggle], [12, UE.UIExtendToggle], [13, UE.UIItem], [14, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.UCM], [10;
this.PCM], [11;
this.DCM], [12;
this.ACM], [8;
this.lPe], [9;
this.RCM], [6;
this.jtu], [7;
this.LCM]]
    }
    OnStart()
    {
        this.GetExtendToggle(10).bLockStateOnSelect = !0;
        this.GetExtendToggle(11).bLockStateOnSelect = !0;
        this.GetExtendToggle(12).bLockStateOnSelect = !0;
        this.GetSlider(0).OnValueChangeCb.Bind(this.vCM);
        this.GetButton(2).OnPointDownCallBack.Bind(() => this.yil.FovInputValue = FOV_AXIS_VALUE);
        this.GetButton(2).OnPointUpCallBack.Bind(this.MCM);
        this.GetButton(2).OnPointCancelCallBack.Bind(this.MCM);
        this.GetButton(3).OnPointDownCallBack.Bind(() => this.yil.FovInputValue = -FOV_AXIS_VALUE);
        this.GetButton(3).OnPointUpCallBack.Bind(this.MCM);
        this.GetButton(3).OnPointCancelCallBack.Bind(this.MCM);
        this.ldy()?.SetModeChangedCallback(this._dy);
        this.cdy(this.yil.CurrentMode);
        this.udy()
    }
    udy()
    {
        var e;
        t = this.ldy();
        i = t?.CurrentConfig;
        i && ((e = this.GetSlider(0)).SetMinValue(i.CommonConfig.FovRange.X, !1, !1); e.SetMaxValue(i.CommonConfig.FovRange.Y, !1, !1); e.SetValue(this.yCM(t.VirtualCamera.Fov), !1); this.SCM(t.VirtualCamera.Fov))
    }
    yCM(e)
    {
        var t = this.ldy()?.CurrentConfig?.CommonConfig.FovRange;
        return t ? PhotoCameraUtil_1.PhotoCameraUtil.ReverseFovByRange(e, t.X, t.Y) : e
    }
    SCM(e)
    {
        this.GetText(1).SetText(Math.round(e).toString())
    }
    OnBeforeDestroy()
    {
        UiLayer_1.UiLayer.SetShowMaskLayer(MODE_SWITCH_MASK_TAG, !1);
        this.GetSlider(0).OnValueChangeCb.Unbind();
        this.GetButton(2).OnPointDownCallBack.Unbind();
        this.GetButton(2).OnPointUpCallBack.Unbind();
        this.GetButton(2).OnPointCancelCallBack.Unbind();
        this.GetButton(3).OnPointDownCallBack.Unbind();
        this.GetButton(3).OnPointUpCallBack.Unbind();
        this.GetButton(3).OnPointCancelCallBack.Unbind();
        this.ldy()?.SetModeChangedCallback(void 0);
        this.yil.FovInputValue = 0
    }
    SetStickerEditing(e)
    {
        this.GetItem(13)?.SetUIActive(!e);
        this.GetItem(14)?.SetUIActive(!e)
    }
    ChangeFovByDelta(e)
    {
        var t = this.GetSlider(0);
        t.SetValue(t.GetValue() + e, !0)
    }
    SyncFovFromCamera()
    {
        var e, t;
        i = this.ldy();
        i && (i = i.VirtualCamera.Fov; e = this.yCM(i); t = this.GetSlider(0), Math.abs(t.GetValue() - e) < FOV_SYNC_TOLERANCE || (t.SetValue(e, !1); this.SCM(i)))
    }
    bCM(e, t)
    {
        if (1 !== e) return this.yil.IsSwitchingMode ? void 0 : void this.cdy(this.yil.CurrentMode);
        this.BCM(t)
    }
    BCM(e)
    {
        this.xCM(e)
    }
    async xCM(e)
    {
        if (!this.yil.IsSwitchingMode)
        {
            var t = this.ldy();
            if (t)
            {
                var i = this.yil.CurrentMode;
                r = PhotoModeCollisionHelper_1.PhotoModeCollisionHelper.IsModeCollisionBlocked(e);
                if (r.Blocked) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(r.Tips ?? "");
                this.cdy(i);
                else
                {
                    this.yil.SetSwitchingMode(!0);
                    this.GNM(!1);
                    try
                    {
                        UiLayer_1.UiLayer.SetShowMaskLayer(MODE_SWITCH_MASK_TAG, !0);
                        this.cdy(e);
                        var o;
                        s = this.yil.PlaySwitchModeAnimAsync(e);
                        h = await (1 === e ? PhotoSelfieTeamHelper_1.PhotoSelfieTeamHelper.EnterSelfPortrait() : Promise.resolve(!0));
                        await s;
                        this.ldy() && (h ? (o = this.GCM(t, i, e), await t.SwitchMode(e, o); 1 === i && 1 !== e && await PhotoSelfieTeamHelper_1.PhotoSelfieTeamHelper.ExitSelfPortrait()) : this.cdy(i), await this.yil.WaitSwitchModeAnimEndAsync(e))
                    }
                    finally
                    {
                        UiLayer_1.UiLayer.SetShowMaskLayer(MODE_SWITCH_MASK_TAG, !1);
                        this.yil.SetSwitchingMode(!1);
                        this.GNM(!0)
                    }
                }
            }
        }
    }
    GNM(e)
    {
        this.GetExtendToggle(10)?.SetSelfInteractive(e);
        this.GetExtendToggle(11)?.SetSelfInteractive(e);
        this.GetExtendToggle(12)?.SetSelfInteractive(e);
        this.GetExtendToggle(4)?.SetSelfInteractive(e);
        this.GetButton(9)?.SetSelfInteractive(e)
    }
    GCM(e, t, i)
    {
        this.OCM(e);
        var r = ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetSessionSnapshot(ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(i));
        return e.SetPendingLens(this.qCM(i) ? void 0 : r?.GetPendingLens());
        this.cdy(i), ControllerHolder_1.ControllerHolder.PhotographController.ResetUnsupportedFunction(t, i), ControllerHolder_1.ControllerHolder.PhotographController.ApplyModeSetupOptions(i, r?.Options), r?.Apply();
        this.yil.SetMode(i), r?.Template?.TemplateDaPath
    }
    qCM(e)
    {
        return 3 === e
    }
    OCM(e)
    {
        var t = e.CurrentMode;
        void 0 === t || e.IsInheritMode || (e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(t), ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetOrCreateSessionSnapshot(e).Capture())
    }
    cdy(e)
    {
        var t = 0 === e || 3 === e;
        i = (this.GetExtendToggle(10)?.SetToggleState(this.TCM(t)); this.GetExtendToggle(11)?.SetToggleState(this.TCM(1 === e)); this.GetExtendToggle(12)?.SetToggleState(this.TCM(2 === e)); this.GetExtendToggle(4));
        i?.SetToggleState(this.TCM(3 === e)), i?.RootUIComp.SetUIActive(t);
        this.GetExtendToggle(5)?.RootUIComp.SetUIActive(!1)
    }
    TCM(e)
    {
        return e ? 1 : 0
    }
    async wCM()
    {
        let e = void 0;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotographViewCaptureMode, !0, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
        try
        {
            await GameUtils_1.GameUtils.WaitFrame();
            e = await ScreenShotManager_1.ScreenShotManager.TakeFullScreenShotToTextureAsync()
        }
        catch (e)
        {
            Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Photo", 72, "拍照预览截图异常", e, ["error", e.message])
        }
        finally
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotographViewCaptureMode, !1, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !0);
            this.pCM = !1
        }
        Net_1.Net.Send(27304, Protocol_1.Aki.Protocol._Zn.create());
        this.YwM(), UiManager_1.UiManager.OpenView("PhotoSaveView",
        {
            ScreenShot: !1,
            PrepareFullScreenShot: !0,
            IsHiddenBattleView: !1,
            HandBookPhotoData: void 0,
            GachaData: void 0,
            FragmentMemory: void 0,
            RoleSkinData: void 0,
            CaptureFullScene: !0,
            ExternalTexture: e,
            ShareId: 1
        }, () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnScreenShotDone)
        })
    }
    YwM()
    {
        var e, t, i;
        r = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(0);
        r && (e = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && (t = ModelManager_1.ModelManager.AreaModel?.AreaInfo, (i = new LogReportDefine_1.PhotographTakePhotoLogData).i_area_id = t?.AreaId ?? 0; i.i_father_area_id = t?.Father ?? 0; i.f_pos_x = e.X; i.f_pos_y = e.Y; i.f_pos_z = e.Z; i.i_role_id = r.GetRoleId(); i.i_mode = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.yil.CurrentMode); i.i_rotate = this.zwM(7); i.i_zoom = this.zwM(3); i.f_radius = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(5) ?? 0; i.f_focus_distance = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(4) ?? 0; i.i_line = this.zwM(10); i.i_hide = 0 < this.zwM(0) ? 0 : 1; i.i_face = this.zwM(2); i.i_camera = this.yil.CurrentTemplateId; i.i_action = this.JwM(); i.i_expression = this.yil.CurrentExpressionId; i.i_filter = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache; i.i_filter_intensity = this.ZwM(i.i_filter); i.i_light = this.yil.CurrentLightId; i.i_light_direction = this.yil.CurrentLightDirection; i.s_time = this.eLM(); i.i_weather = this.yil.CurrentWeatherId; i.i_wind = this.yil.CurrentWindId; i.i_wind_intensity = this.yil.CurrentWindStrength; i.i_vibe = this.yil.CurrentAtmosphereId; i.i_frame = this.yil.CurrentFrameId; i.i_watermark = this.yil.CurrentStickerId, LogReportController_1.LogReportController.LogReport(i))
    }
    JwM()
    {
        var e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.yil.CurrentMode);
        return e ? 2 === e.MotionSelectMode ? this.yil.CurrentSelfieMotionId : ModelManager_1.ModelManager.PhotographModel.MontageId : 0
    }
    zwM(e)
    {
        return Math.trunc(ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(e) ?? 0)
    }
    ZwM(e)
    {
        e = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(e);
        return !e || e.length <= 2 ? 0 : Math.round(100 * e[2])
    }
    eLM()
    {
        var e = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second;
        return Math.floor(TimeOfDayModel_1.TodDayTime.ConvertToHour(e)).toString().padStart(2, "0") + ":00"
    }
    SetViewModel(e)
    {
        this.yil = e
    }
    ldy()
    {
        return ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()
    }
}
exports.PhotoRightPanel = PhotoRightPanel;
//# sourceMappingURL=PhotoRightPanel.js.map
