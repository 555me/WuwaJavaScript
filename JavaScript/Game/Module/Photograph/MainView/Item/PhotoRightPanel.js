"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoRightPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
PhotoCameraUtil_1 = require("../../../../Camera/FightCameraController/SpecialGameplay/PhotoCamera/PhotoCameraUtil");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GameUtils_1 = require("../../../../GameUtils");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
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
        this.KZS = !1;
        this.BwM = new Map([["r.PSO.IgnoreCreationHints", 1], ["r.PSO.CompilationMode", 1]]);
        this.xwM = new Map;
        this.xPM = void 0;
        this.QZS = t =>
        {
            var t = this.XZS(t);
            e = this.M_y();
            e && (e.VirtualCamera.Fov = t);
            this.YZS(t)
        };
        this.zZS = () =>
        {
            this.yil.FovInputValue = 0, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0);
            this.YZS(this.M_y()?.VirtualCamera.Fov ?? 0)
        };
        this.E_y = () =>
        {
            var t = this.M_y()?.CurrentMode;
            void 0 !== t && (this.T_y(t); this.yil.SetMode(t); this.I_y())
        };
        this.lPe = () =>
        {
            for (const t of this.yil.OnRequestClose) t()
        };
        this.teM = () =>
        {
            this.KZS || this.yil.IsSwitchingMode || (this.KZS = !0; this.ieM())
        };
        this.jtu = () =>
        {
            this.M_y()?.ResetToModeDefault(), ControllerHolder_1.ControllerHolder.PhotographController.ResetDepthOfFieldToDefault();
            this.I_y();
            for (const t of this.yil.OnCameraReset) t()
        };
        this.reM = () =>
        {
            for (const t of this.yil.OnRequestHideUi) t()
        };
        this.oeM = t =>
        {
            this.neM(t, 0)
        };
        this.seM = t =>
        {
            1 !== t || ModelManager_1.ModelManager.FunctionModel.IsOpen(10160) ? this.neM(t, 1) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ConditionGroup_13000273_Description"); this.T_y(this.yil.CurrentMode))
        };
        this.aeM = t =>
        {
            this.neM(t, 2)
        };
        this.heM = t =>
        {
            this.leM(1 === t ? 3 : 0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISliderComponent], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIExtendToggle], [5, UE.UIExtendToggle], [6, UE.UIButtonComponent], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UIExtendToggle], [11, UE.UIExtendToggle], [12, UE.UIExtendToggle], [13, UE.UIItem], [14, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.heM], [10;
this.oeM], [11;
this.seM], [12;
this.aeM], [8;
this.lPe], [9;
this.teM], [6;
this.jtu], [7;
this.reM]]
    }
    OnStart()
    {
        this.GetExtendToggle(10).bLockStateOnSelect = !0;
        this.GetExtendToggle(11).bLockStateOnSelect = !0;
        this.GetExtendToggle(12).bLockStateOnSelect = !0;
        this.GetSlider(0).OnValueChangeCb.Bind(this.QZS);
        this.GetButton(2).OnPointDownCallBack.Bind(() => this.yil.FovInputValue = FOV_AXIS_VALUE);
        this.GetButton(2).OnPointUpCallBack.Bind(this.zZS);
        this.GetButton(2).OnPointCancelCallBack.Bind(this.zZS);
        this.GetButton(3).OnPointDownCallBack.Bind(() => this.yil.FovInputValue = -FOV_AXIS_VALUE);
        this.GetButton(3).OnPointUpCallBack.Bind(this.zZS);
        this.GetButton(3).OnPointCancelCallBack.Bind(this.zZS);
        this.M_y()?.SetModeChangedCallback(this.E_y);
        this.T_y(this.yil.CurrentMode);
        this.I_y()
    }
    I_y()
    {
        var t;
        e = this.M_y();
        i = e?.CurrentConfig;
        i && ((t = this.GetSlider(0)).SetMinValue(i.CommonConfig.FovRange.X, !1, !1); t.SetMaxValue(i.CommonConfig.FovRange.Y, !1, !1); t.SetValue(this.XZS(e.VirtualCamera.Fov), !1); this.YZS(e.VirtualCamera.Fov))
    }
    XZS(t)
    {
        var e = this.M_y()?.CurrentConfig?.CommonConfig.FovRange;
        return e ? PhotoCameraUtil_1.PhotoCameraUtil.ReverseFovByRange(t, e.X, e.Y) : t
    }
    YZS(t)
    {
        this.GetText(1).SetText(Math.round(t).toString())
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
        this.M_y()?.SetModeChangedCallback(void 0);
        this.yil.FovInputValue = 0
    }
    SetStickerEditing(t)
    {
        this.GetItem(13)?.SetUIActive(!t);
        this.GetItem(14)?.SetUIActive(!t)
    }
    ChangeFovByDelta(t)
    {
        var e = this.GetSlider(0);
        e.SetValue(e.GetValue() + t, !0)
    }
    SyncFovFromCamera()
    {
        var t, e;
        i = this.M_y();
        i && (i = i.VirtualCamera.Fov; t = this.XZS(i); e = this.GetSlider(0), Math.abs(e.GetValue() - t) < FOV_SYNC_TOLERANCE || (e.SetValue(t, !1); this.YZS(i)))
    }
    neM(t, e)
    {
        if (1 !== t) return this.yil.IsSwitchingMode ? void 0 : void this.T_y(this.yil.CurrentMode);
        this.leM(e)
    }
    leM(t)
    {
        this._eM(t)
    }
    async _eM(t)
    {
        if (!this.yil.IsSwitchingMode)
        {
            var e = this.M_y();
            if (e)
            {
                var i = this.yil.CurrentMode;
                r = PhotoModeCollisionHelper_1.PhotoModeCollisionHelper.IsModeCollisionBlocked(t);
                if (r.Blocked) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(r.Tips ?? "");
                this.T_y(i);
                else
                {
                    this.yil.SetSwitchingMode(!0);
                    this._MM(!1);
                    try
                    {
                        UiLayer_1.UiLayer.SetShowMaskLayer(MODE_SWITCH_MASK_TAG, !0);
                        this.T_y(t);
                        var o;
                        a = this.yil.PlaySwitchModeAnimAsync(t);
                        s = await (1 === t ? PhotoSelfieTeamHelper_1.PhotoSelfieTeamHelper.EnterSelfPortrait() : Promise.resolve(!0));
                        await a;
                        this.M_y() && (s ? (o = this.ceM(e, i, t), await e.SwitchMode(t, o); 1 === i && 1 !== t && await PhotoSelfieTeamHelper_1.PhotoSelfieTeamHelper.ExitSelfPortrait()) : this.T_y(i), await this.yil.WaitSwitchModeAnimEndAsync(t))
                    }
                    finally
                    {
                        UiLayer_1.UiLayer.SetShowMaskLayer(MODE_SWITCH_MASK_TAG, !1);
                        this.yil.SetSwitchingMode(!1);
                        this._MM(!0)
                    }
                }
            }
        }
    }
    _MM(t)
    {
        this.GetExtendToggle(10)?.SetSelfInteractive(t);
        this.GetExtendToggle(11)?.SetSelfInteractive(t);
        this.GetExtendToggle(12)?.SetSelfInteractive(t);
        this.GetExtendToggle(4)?.SetSelfInteractive(t);
        this.GetButton(9)?.SetSelfInteractive(t)
    }
    ceM(t, e, i)
    {
        this.deM(t);
        var r = ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetSessionSnapshot(ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(i));
        return t.SetPendingLens(this.meM(i) ? void 0 : r?.GetPendingLens());
        this.T_y(i), ControllerHolder_1.ControllerHolder.PhotographController.ResetUnsupportedFunction(e, i), ControllerHolder_1.ControllerHolder.PhotographController.ApplyModeSetupOptions(i, r?.Options), r?.Apply();
        this.yil.SetMode(i), r?.Template?.TemplateDaPath
    }
    meM(t)
    {
        return 3 === t
    }
    deM(t)
    {
        var e = t.CurrentMode;
        void 0 === e || t.IsInheritMode || (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(e), ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetOrCreateSessionSnapshot(t).Capture())
    }
    T_y(t)
    {
        var e = 0 === t || 3 === t;
        i = (this.GetExtendToggle(10)?.SetToggleState(this.eeM(e)); this.GetExtendToggle(11)?.SetToggleState(this.eeM(1 === t)); this.GetExtendToggle(12)?.SetToggleState(this.eeM(2 === t)); this.GetExtendToggle(4));
        i?.SetToggleState(this.eeM(3 === t)), i?.RootUIComp.SetUIActive(e);
        this.GetExtendToggle(5)?.RootUIComp.SetUIActive(!1)
    }
    eeM(t)
    {
        return t ? 1 : 0
    }
    async ieM()
    {
        let t = void 0;
        this.kwM();
        this.kPM(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotographViewCaptureMode, !0, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
        try
        {
            await GameUtils_1.GameUtils.WaitFrame();
            t = await ScreenShotManager_1.ScreenShotManager.TakeFullScreenShotToTextureAsync()
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Photo", 72, "拍照预览截图异常", t, ["error", t.message])
        }
        finally
        {
            this.GwM();
            this.GPM(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotographViewCaptureMode, !1, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !0);
            this.KZS = !1
        }
        Net_1.Net.Send(26905, Protocol_1.Aki.Protocol._Zn.create());
        this.q1M(), UiManager_1.UiManager.OpenView("PhotoSaveView",
        {
            ScreenShot: !1,
            PrepareFullScreenShot: !0,
            IsHiddenBattleView: !1,
            HandBookPhotoData: void 0,
            GachaData: void 0,
            FragmentMemory: void 0,
            RoleSkinData: void 0,
            CaptureFullScene: !0,
            ExternalTexture: t,
            ShareId: 1
        }, () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnScreenShotDone)
        })
    }
    kwM()
    {
        if (GlobalData_1.GlobalData.World && !(0 < this.xwM.size))
            for (var [t, e] of this.BwM)
            {
                var i = UE.KismetSystemLibrary.GetConsoleVariableIntValue(t);
                this.xwM.set(t, i), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, t + " " + e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 72, "[拍照]截图前修改PSO CVar", ["cvar", t], ["origin", i], ["target", e])
            }
    }
    kPM()
    {
        var t;
        GlobalData_1.GlobalData.World && void 0 === this.xPM && Info_1.Info.IsIosPlatform() && (t = UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.MetalFxUpscale"); this.xPM = t, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MetalFxUpscale 0"), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Photo", 72, "[拍照]截图前关闭超分", ["origin", t])
    }
    GwM()
    {
        if (!(this.xwM.size <= 0))
        {
            if (GlobalData_1.GlobalData.World)
                for (var [t, e] of this.xwM) UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, t + " " + e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 72, "[拍照]截图后恢复PSO CVar", ["cvar", t], ["origin", e]);
            this.xwM.clear()
        }
    }
    GPM()
    {
        void 0 !== this.xPM && (GlobalData_1.GlobalData.World && (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MetalFxUpscale " + this.xPM), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Photo", 72, "[拍照]截图后恢复超分", ["origin";
this.xPM]); this.xPM = void 0)
    }
    q1M()
    {
        var t, e, i;
        r = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(0);
        r && (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && (e = ModelManager_1.ModelManager.AreaModel?.AreaInfo, (i = new LogReportDefine_1.PhotographTakePhotoLogData).i_area_id = e?.AreaId ?? 0; i.i_father_area_id = e?.Father ?? 0; i.f_pos_x = t.X; i.f_pos_y = t.Y; i.f_pos_z = t.Z; i.i_role_id = r.GetRoleId(); i.i_mode = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.yil.CurrentMode); i.i_rotate = this.F1M(7); i.i_zoom = this.F1M(3); i.f_radius = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(5) ?? 0; i.f_focus_distance = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(4) ?? 0; i.i_line = this.F1M(10); i.i_hide = 0 < this.F1M(0) ? 0 : 1; i.i_face = this.F1M(2); i.i_camera = this.yil.CurrentTemplateId; i.i_action = this.N1M(); i.i_expression = this.yil.CurrentExpressionId; i.i_filter = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache; i.i_filter_intensity = this.V1M(i.i_filter); i.i_light = this.yil.CurrentLightId; i.i_light_direction = this.yil.CurrentLightDirection; i.s_time = this.H1M(); i.i_weather = this.yil.CurrentWeatherId; i.i_wind = this.yil.CurrentWindId; i.i_wind_intensity = this.yil.CurrentWindStrength; i.i_vibe = this.yil.CurrentAtmosphereId; i.i_frame = this.yil.CurrentFrameId; i.i_watermark = this.yil.CurrentStickerId, LogReportController_1.LogReportController.LogReport(i))
    }
    N1M()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.yil.CurrentMode);
        return t ? 2 === t.MotionSelectMode ? this.yil.CurrentSelfieMotionId : ModelManager_1.ModelManager.PhotographModel.MontageId : 0
    }
    F1M(t)
    {
        return Math.trunc(ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(t) ?? 0)
    }
    V1M(t)
    {
        t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        return !t || t.length <= 2 ? 0 : Math.round(100 * t[2])
    }
    H1M()
    {
        var t = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second;
        return Math.floor(TimeOfDayModel_1.TodDayTime.ConvertToHour(t)).toString().padStart(2, "0") + ":00"
    }
    SetViewModel(t)
    {
        this.yil = t
    }
    M_y()
    {
        return ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()
    }
}
exports.PhotoRightPanel = PhotoRightPanel;
//# sourceMappingURL=PhotoRightPanel.js.map
