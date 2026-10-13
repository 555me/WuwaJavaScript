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
        this.QZS = e =>
        {
            var e = this.XZS(e);
            t = this.M_y();
            t && (t.VirtualCamera.Fov = e);
            this.YZS(e)
        };
        this.zZS = () =>
        {
            this.yil.FovInputValue = 0, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0);
            this.YZS(this.M_y()?.VirtualCamera.Fov ?? 0)
        };
        this.E_y = () =>
        {
            var e = this.M_y()?.CurrentMode;
            void 0 !== e && (this.T_y(e); this.yil.SetMode(e); this.I_y())
        };
        this.lPe = () =>
        {
            for (const e of this.yil.OnRequestClose) e()
        };
        this.teM = () =>
        {
            this.KZS || this.yil.IsSwitchingMode || (this.KZS = !0; this.ieM())
        };
        this.jtu = () =>
        {
            this.M_y()?.ResetToModeDefault(), ControllerHolder_1.ControllerHolder.PhotographController.ResetDepthOfFieldToDefault();
            this.I_y();
            for (const e of this.yil.OnCameraReset) e()
        };
        this.reM = () =>
        {
            for (const e of this.yil.OnRequestHideUi) e()
        };
        this.oeM = e =>
        {
            this.neM(e, 0)
        };
        this.seM = e =>
        {
            1 !== e || ModelManager_1.ModelManager.FunctionModel.IsOpen(10160) ? this.neM(e, 1) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ConditionGroup_13000273_Description"); this.T_y(this.yil.CurrentMode))
        };
        this.aeM = e =>
        {
            this.neM(e, 2)
        };
        this.heM = e =>
        {
            this.leM(1 === e ? 3 : 0)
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
        var e;
        t = this.M_y();
        i = t?.CurrentConfig;
        i && ((e = this.GetSlider(0)).SetMinValue(i.CommonConfig.FovRange.X, !1, !1); e.SetMaxValue(i.CommonConfig.FovRange.Y, !1, !1); e.SetValue(this.XZS(t.VirtualCamera.Fov), !1); this.YZS(t.VirtualCamera.Fov))
    }
    XZS(e)
    {
        var t = this.M_y()?.CurrentConfig?.CommonConfig.FovRange;
        return t ? PhotoCameraUtil_1.PhotoCameraUtil.ReverseFovByRange(e, t.X, t.Y) : e
    }
    YZS(e)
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
        this.M_y()?.SetModeChangedCallback(void 0);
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
        i = this.M_y();
        i && (i = i.VirtualCamera.Fov; e = this.XZS(i); t = this.GetSlider(0), Math.abs(t.GetValue() - e) < FOV_SYNC_TOLERANCE || (t.SetValue(e, !1); this.YZS(i)))
    }
    neM(e, t)
    {
        if (1 !== e) return this.yil.IsSwitchingMode ? void 0 : void this.T_y(this.yil.CurrentMode);
        this.leM(t)
    }
    leM(e)
    {
        this._eM(e)
    }
    async _eM(e)
    {
        if (!this.yil.IsSwitchingMode)
        {
            var t = this.M_y();
            if (t)
            {
                var i = this.yil.CurrentMode;
                r = PhotoModeCollisionHelper_1.PhotoModeCollisionHelper.IsModeCollisionBlocked(e);
                if (r.Blocked) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(r.Tips ?? "");
                this.T_y(i);
                else
                {
                    this.yil.SetSwitchingMode(!0);
                    this._MM(!1);
                    try
                    {
                        UiLayer_1.UiLayer.SetShowMaskLayer(MODE_SWITCH_MASK_TAG, !0);
                        this.T_y(e);
                        var o;
                        a = this.yil.PlaySwitchModeAnimAsync(e);
                        s = await (1 === e ? PhotoSelfieTeamHelper_1.PhotoSelfieTeamHelper.EnterSelfPortrait() : Promise.resolve(!0));
                        await a;
                        this.M_y() && (s ? (o = this.ceM(t, i, e), await t.SwitchMode(e, o); 1 === i && 1 !== e && await PhotoSelfieTeamHelper_1.PhotoSelfieTeamHelper.ExitSelfPortrait()) : this.T_y(i), await this.yil.WaitSwitchModeAnimEndAsync(e))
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
    _MM(e)
    {
        this.GetExtendToggle(10)?.SetSelfInteractive(e);
        this.GetExtendToggle(11)?.SetSelfInteractive(e);
        this.GetExtendToggle(12)?.SetSelfInteractive(e);
        this.GetExtendToggle(4)?.SetSelfInteractive(e);
        this.GetButton(9)?.SetSelfInteractive(e)
    }
    ceM(e, t, i)
    {
        this.deM(e);
        var r = ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetSessionSnapshot(ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(i));
        return e.SetPendingLens(this.meM(i) ? void 0 : r?.GetPendingLens());
        this.T_y(i), ControllerHolder_1.ControllerHolder.PhotographController.ResetUnsupportedFunction(t, i), ControllerHolder_1.ControllerHolder.PhotographController.ApplyModeSetupOptions(i, r?.Options), r?.Apply();
        this.yil.SetMode(i), r?.Template?.TemplateDaPath
    }
    meM(e)
    {
        return 3 === e
    }
    deM(e)
    {
        var t = e.CurrentMode;
        void 0 === t || e.IsInheritMode || (e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(t), ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetOrCreateSessionSnapshot(e).Capture())
    }
    T_y(e)
    {
        var t = 0 === e || 3 === e;
        i = (this.GetExtendToggle(10)?.SetToggleState(this.eeM(t)); this.GetExtendToggle(11)?.SetToggleState(this.eeM(1 === e)); this.GetExtendToggle(12)?.SetToggleState(this.eeM(2 === e)); this.GetExtendToggle(4));
        i?.SetToggleState(this.eeM(3 === e)), i?.RootUIComp.SetUIActive(t);
        this.GetExtendToggle(5)?.RootUIComp.SetUIActive(!1)
    }
    eeM(e)
    {
        return e ? 1 : 0
    }
    async ieM()
    {
        let e = void 0;
        this.kwM(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotographViewCaptureMode, !0, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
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
            this.GwM(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotographViewCaptureMode, !1, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !0);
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
            ExternalTexture: e,
            ShareId: 1
        }, () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnScreenShotDone)
        })
    }
    kwM()
    {
        if (GlobalData_1.GlobalData.World && !(0 < this.xwM.size))
            for (var [e, t] of this.BwM)
            {
                var i = UE.KismetSystemLibrary.GetConsoleVariableIntValue(e);
                this.xwM.set(e, i), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, e + " " + t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 72, "[拍照]截图前修改PSO CVar", ["cvar", e], ["origin", i], ["target", t])
            }
    }
    GwM()
    {
        if (!(this.xwM.size <= 0))
        {
            if (GlobalData_1.GlobalData.World)
                for (var [e, t] of this.xwM) UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, e + " " + t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 72, "[拍照]截图后恢复PSO CVar", ["cvar", e], ["origin", t]);
            this.xwM.clear()
        }
    }
    q1M()
    {
        var e, t, i;
        r = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(0);
        r && (e = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && (t = ModelManager_1.ModelManager.AreaModel?.AreaInfo, (i = new LogReportDefine_1.PhotographTakePhotoLogData).i_area_id = t?.AreaId ?? 0; i.i_father_area_id = t?.Father ?? 0; i.f_pos_x = e.X; i.f_pos_y = e.Y; i.f_pos_z = e.Z; i.i_role_id = r.GetRoleId(); i.i_mode = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.yil.CurrentMode); i.i_rotate = this.F1M(7); i.i_zoom = this.F1M(3); i.f_radius = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(5) ?? 0; i.f_focus_distance = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(4) ?? 0; i.i_line = this.F1M(10); i.i_hide = 0 < this.F1M(0) ? 0 : 1; i.i_face = this.F1M(2); i.i_camera = this.yil.CurrentTemplateId; i.i_action = this.N1M(); i.i_expression = this.yil.CurrentExpressionId; i.i_filter = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache; i.i_filter_intensity = this.V1M(i.i_filter); i.i_light = this.yil.CurrentLightId; i.i_light_direction = this.yil.CurrentLightDirection; i.s_time = this.H1M(); i.i_weather = this.yil.CurrentWeatherId; i.i_wind = this.yil.CurrentWindId; i.i_wind_intensity = this.yil.CurrentWindStrength; i.i_vibe = this.yil.CurrentAtmosphereId; i.i_frame = this.yil.CurrentFrameId; i.i_watermark = this.yil.CurrentStickerId, LogReportController_1.LogReportController.LogReport(i))
    }
    N1M()
    {
        var e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.yil.CurrentMode);
        return e ? 2 === e.MotionSelectMode ? this.yil.CurrentSelfieMotionId : ModelManager_1.ModelManager.PhotographModel.MontageId : 0
    }
    F1M(e)
    {
        return Math.trunc(ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(e) ?? 0)
    }
    V1M(e)
    {
        e = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(e);
        return !e || e.length <= 2 ? 0 : Math.round(100 * e[2])
    }
    H1M()
    {
        var e = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second;
        return Math.floor(TimeOfDayModel_1.TodDayTime.ConvertToHour(e)).toString().padStart(2, "0") + ":00"
    }
    SetViewModel(e)
    {
        this.yil = e
    }
    M_y()
    {
        return ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()
    }
}
exports.PhotoRightPanel = PhotoRightPanel;
//# sourceMappingURL=PhotoRightPanel.js.map
