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
UiManager_1 = require("../../../../Ui/UiManager");
LogReportController_1 = require("../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
ScreenShotManager_1 = require("../../../ScreenShot/ScreenShotManager");
TimeOfDayModel_1 = require("../../../TimeOfDay/TimeOfDayModel");
PhotoSelfieTeamHelper_1 = require("../../PhotoSelfieTeamHelper");
FOV_AXIS_VALUE = .1;
FOV_SYNC_TOLERANCE = .01;
class PhotoRightPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.yil = void 0;
        this.pCM = !1;
        this.vCM = t =>
        {
            var t = this.yCM(t);
            e = this.ldy();
            e && (e.VirtualCamera.Fov = t);
            this.SCM(t)
        };
        this.MCM = () =>
        {
            this.yil.FovInputValue = 0, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0);
            this.SCM(this.ldy()?.VirtualCamera.Fov ?? 0)
        };
        this._dy = () =>
        {
            var t = this.ldy()?.CurrentMode;
            void 0 !== t && (this.cdy(t); this.yil.SetMode(t); this.udy())
        };
        this.lPe = () =>
        {
            for (const t of this.yil.OnRequestClose) t()
        };
        this.RCM = () =>
        {
            this.pCM || this.yil.IsSwitchingMode || (this.pCM = !0; this.wCM())
        };
        this.jtu = () =>
        {
            this.ldy()?.ResetToModeDefault(), ControllerHolder_1.ControllerHolder.PhotographController.ResetDepthOfFieldToDefault();
            this.udy();
            for (const t of this.yil.OnCameraReset) t()
        };
        this.LCM = () =>
        {
            for (const t of this.yil.OnRequestHideUi) t()
        };
        this.PCM = t =>
        {
            this.bCM(t, 0)
        };
        this.DCM = t =>
        {
            this.bCM(t, 1)
        };
        this.ACM = t =>
        {
            this.bCM(t, 2)
        };
        this.UCM = t =>
        {
            this.BCM(1 === t ? 3 : 0)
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
        var t;
        e = this.ldy();
        i = e?.CurrentConfig;
        i && ((t = this.GetSlider(0)).SetMinValue(i.CommonConfig.FovRange.X, !1, !1); t.SetMaxValue(i.CommonConfig.FovRange.Y, !1, !1); t.SetValue(this.yCM(e.VirtualCamera.Fov), !1); this.SCM(e.VirtualCamera.Fov))
    }
    yCM(t)
    {
        var e = this.ldy()?.CurrentConfig?.CommonConfig.FovRange;
        return e ? PhotoCameraUtil_1.PhotoCameraUtil.ReverseFovByRange(t, e.X, e.Y) : t
    }
    SCM(t)
    {
        this.GetText(1).SetText(Math.round(t).toString())
    }
    OnBeforeDestroy()
    {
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
        i = this.ldy();
        i && (i = i.VirtualCamera.Fov; t = this.yCM(i); e = this.GetSlider(0), Math.abs(e.GetValue() - t) < FOV_SYNC_TOLERANCE || (e.SetValue(t, !1); this.SCM(i)))
    }
    bCM(t, e)
    {
        if (1 !== t) return this.yil.IsSwitchingMode ? void 0 : void this.cdy(this.yil.CurrentMode);
        this.BCM(e)
    }
    BCM(t)
    {
        this.xCM(t)
    }
    async xCM(t)
    {
        if (!this.yil.IsSwitchingMode)
        {
            var e = this.ldy();
            if (e)
            {
                var i = this.yil.CurrentMode;
                this.yil.SetSwitchingMode(!0);
                this.GNM(!1);
                try
                {
                    this.cdy(t);
                    var r;
                    s = this.yil.PlaySwitchModeAnimAsync(t);
                    o = await (1 === t ? PhotoSelfieTeamHelper_1.PhotoSelfieTeamHelper.EnterSelfPortrait() : Promise.resolve(!0));
                    await s;
                    this.ldy() && (o ? (r = this.GCM(e, i, t), await e.SwitchMode(t, r); 1 === i && 1 !== t && await PhotoSelfieTeamHelper_1.PhotoSelfieTeamHelper.ExitSelfPortrait()) : this.cdy(i), await this.yil.WaitSwitchModeAnimEndAsync(t))
                }
                finally
                {
                    this.yil.SetSwitchingMode(!1);
                    this.GNM(!0)
                }
            }
        }
    }
    GNM(t)
    {
        this.GetExtendToggle(10)?.SetSelfInteractive(t);
        this.GetExtendToggle(11)?.SetSelfInteractive(t);
        this.GetExtendToggle(12)?.SetSelfInteractive(t);
        this.GetExtendToggle(4)?.SetSelfInteractive(t);
        this.GetButton(9)?.SetSelfInteractive(t)
    }
    GCM(t, e, i)
    {
        this.OCM(t);
        var r = ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetSessionSnapshot(ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(i));
        return t.SetPendingLens(this.qCM(i) ? void 0 : r?.GetPendingLens());
        this.cdy(i), ControllerHolder_1.ControllerHolder.PhotographController.ResetUnsupportedFunction(e, i), ControllerHolder_1.ControllerHolder.PhotographController.ApplyModeSetupOptions(i, r?.Options), r?.Apply();
        this.yil.SetMode(i), r?.Template?.TemplateDaPath
    }
    qCM(t)
    {
        return 3 === t
    }
    OCM(t)
    {
        var e = t.CurrentMode;
        void 0 === e || t.IsInheritMode || (t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(e), ControllerHolder_1.ControllerHolder.PhotoSnapshotController.GetOrCreateSessionSnapshot(t).Capture())
    }
    cdy(t)
    {
        var e = 0 === t || 3 === t;
        i = (this.GetExtendToggle(10)?.SetToggleState(this.TCM(e)); this.GetExtendToggle(11)?.SetToggleState(this.TCM(1 === t)); this.GetExtendToggle(12)?.SetToggleState(this.TCM(2 === t)); this.GetExtendToggle(4));
        i?.SetToggleState(this.TCM(3 === t)), i?.RootUIComp.SetUIActive(e);
        this.GetExtendToggle(5)?.RootUIComp.SetUIActive(!1)
    }
    TCM(t)
    {
        return t ? 1 : 0
    }
    async wCM()
    {
        let t = void 0;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotographViewCaptureMode, !0, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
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
            ExternalTexture: t,
            ShareId: 1
        }, () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnScreenShotDone)
        })
    }
    YwM()
    {
        var t, e, i;
        r = (ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Entity?.GetComponent(0);
        r && (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && (e = ModelManager_1.ModelManager.AreaModel?.AreaInfo, (i = new LogReportDefine_1.PhotographTakePhotoLogData).i_area_id = e?.AreaId ?? 0; i.i_father_area_id = e?.Father ?? 0; i.f_pos_x = t.X; i.f_pos_y = t.Y; i.f_pos_z = t.Z; i.i_role_id = r.GetRoleId(); i.i_mode = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeIdByType(this.yil.CurrentMode); i.i_rotate = this.zwM(7); i.i_zoom = this.zwM(3); i.f_radius = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(5) ?? 0; i.i_line = this.zwM(10); i.i_hide = 0 < this.zwM(0) ? 0 : 1; i.i_face = this.zwM(2); i.i_camera = this.yil.CurrentTemplateId; i.i_action = this.JwM(); i.i_expression = this.yil.CurrentExpressionId; i.i_filter = ModelManager_1.ModelManager.MenuModel.FilterSettingIdCache; i.i_filter_intensity = this.ZwM(i.i_filter); i.i_light = this.yil.CurrentLightId; i.i_light_direction = this.yil.CurrentLightDirection; i.s_time = this.eLM(); i.i_weather = this.yil.CurrentWeatherId; i.i_wind = this.yil.CurrentWindId; i.i_wind_intensity = this.yil.CurrentWindStrength; i.i_vibe = this.yil.CurrentAtmosphereId; i.i_frame = this.yil.CurrentFrameId; i.i_watermark = this.yil.CurrentStickerId, LogReportController_1.LogReportController.LogReport(i))
    }
    JwM()
    {
        var t = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoModeConfigByType(this.yil.CurrentMode);
        return t ? 2 === t.MotionSelectMode ? this.yil.CurrentSelfieMotionId : ModelManager_1.ModelManager.PhotographModel.MontageId : 0
    }
    zwM(t)
    {
        return Math.trunc(ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(t) ?? 0)
    }
    ZwM(t)
    {
        t = ModelManager_1.ModelManager.MenuModel.FilterSettingValuesCache.get(t);
        return !t || t.length <= 2 ? 0 : Math.round(100 * t[2])
    }
    eLM()
    {
        var t = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second;
        return Math.floor(TimeOfDayModel_1.TodDayTime.ConvertToHour(t)).toString().padStart(2, "0") + ":00"
    }
    SetViewModel(t)
    {
        this.yil = t
    }
    ldy()
    {
        return ControllerHolder_1.ControllerHolder.PhotographController.GetPhotoCamera()
    }
}
exports.PhotoRightPanel = PhotoRightPanel;
//# sourceMappingURL=PhotoRightPanel.js.map
