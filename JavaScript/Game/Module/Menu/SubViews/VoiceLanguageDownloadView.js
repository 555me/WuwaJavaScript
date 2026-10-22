"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VoiceLanguageToggle = exports.VoiceLanguageDownloadView = void 0;
const LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
NetworkDefine_1 = require("../../../../Launcher/NetworkDefine");
ResourceUpdateView_1 = require("../../../../Launcher/Ui/HotFix/ResourceUpdateView");
AppUtil_1 = require("../../../../Launcher/Update/AppUtil");
LanguageUpdateManager_1 = require("../../../../Launcher/Update/LanguageUpdateManager");
LauncherTextLib_1 = require("../../../../Launcher/Util/LauncherTextLib");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
PublicUtil_1 = require("../../../Common/PublicUtil");
GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../../GameSettings/GameSettingsManager");
GlobalData_1 = require("../../../GlobalData");
CloudGameManager_1 = require("../../../Manager/CloudGameManager");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
ReconnectDefine_1 = require("../../ReConnect/ReconnectDefine");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
LguiUtil_1 = require("../../Util/LguiUtil");
MenuController_1 = require("../MenuController");
LanguageSettingViewBase_1 = require("./LanguageSettingViewBase");
class VoiceLanguageDownloadView extends LanguageSettingViewBase_1.LanguageSettingViewBase
{
    constructor()
    {
        super(...arguments);
        this.wBi = !1;
        this.BBi = () =>
        {
            this.RefreshUiBySelect(this.SelectedToggle)
        };
        this.bBi = () =>
        {
            const t = LanguageSettingViewBase_1.LanguageSettingViewBase.BackToPrevLangSettingViewName;
            void 0 !== t ? this.CloseMe(e =>
            {
                e && (UiManager_1.UiManager.OpenView(t, [ModelManager_1.ModelManager.MenuModel.GetMenuDataByFunctionId(GameSettingsDefine_1.EFunction.VOICELANGUAGE), void 0]); LanguageSettingViewBase_1.LanguageSettingViewBase.BackToPrevLangSettingViewName = void 0)
            }) : this.CloseMe()
        };
        this.qBi = () =>
        {
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("InUseCanNotDelete")
        };
        this.GBi = () =>
        {
            let t = void 0;
            if (void 0 !== this.SelectedToggle)
            {
                switch (this.SelectedToggle.Updater.Status)
                {
                    case 2:
                        t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(72);
                        var i = this.RoleLangDeleteHint.IsUIActiveSelf();
                        this.CheckRoleLangCustom() && i && (i = !GameSettingsManager_1.GameSettingsManager.IsGameSettingsAppliedOnOpenLoading ? "VoiceDIY_DeleteResourceResetDefault_Login" : "VoiceDIY_DeleteResourceResetDefaultTip"; t.Tip = PublicUtil_1.PublicUtil.GetConfigTextByKey(i); t.SetTipsBgRed = !0);
                        t.SetTextArgs(this.SelectedToggle.GetMainText()), t.FunctionMap.set(2, () =>
                        {
                            this.SelectedToggle.Updater.Delete(GlobalData_1.GlobalData.World);
                            this.RefreshUiBySelect(this.SelectedToggle), ModelManager_1.ModelManager.RoleLangCustomModel?.CheckAndApplyPlayerVoiceAll();
                            this.RefreshRoleHint(this.SelectedToggle)
                        });
                        break;
                    case 0:
                    case 1:
                        if (this.SelectedToggle.Updater.IsDownloading) this.SelectedToggle.Updater.Pause();
                        this.RefreshUiBySelect(this.SelectedToggle);
                        else
                        {
                            const a = !GameSettingsManager_1.GameSettingsManager.IsGameSettingsAppliedOnOpenLoading;
                            i = AppUtil_1.AppUtil.GetNetworkConnectionType() === NetworkDefine_1.ENetworkType.Cell;
                            let e = 71;
                            e = a ? i ? 524 : 523 : i ? 70 : 71;
                            t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(e);
                            i = this.SelectedToggle.Updater.TotalDiskSize - this.SelectedToggle.Updater.LocalDiskSize;
                            i = LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(i);
                            t.SetTextArgs(this.SelectedToggle.GetMainText(), i);
                            t.FunctionMap.set(2, () =>
                            {
                                var e;
                                a ? (e = this.SelectedToggle.GetIndex(), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.VoiceLanguage, e), GameSettingsManager_1.GameSettingsManager.OverrideLoginCacheValue(GameSettingsDefine_1.EFunction.VOICELANGUAGE, e), UiManager_1.UiManager.GetViewByName("LoginView") ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "登录界面态下载语音确认", ["languageCode";
this.SelectedToggle.Updater.LanguageCode], ["index", e]), ControllerHolder_1.ControllerHolder.ReConnectController.Logout(ReconnectDefine_1.ELogoutReason.LoginViewQuit)) : Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 96, "登录界面态下载语音确认时未找到 LoginView 实例，已写入设置但未触发 LogOut", ["languageCode";
this.SelectedToggle.Updater.LanguageCode])) : (this.SelectedToggle.Updater.Update(this.SelectedToggle, GlobalData_1.GlobalData.World).then(() =>
                                {
                                    Log_1.Log.CheckInfo() && Log_1.Log.Info("HotPatch", 31, `Language ${this.SelectedToggle.Updater.LanguageCode} download success`);
                                    this.RefreshUiBySelect(this.SelectedToggle)
                                }, () =>
                                {
                                    Log_1.Log.CheckInfo() && Log_1.Log.Info("HotPatch", 31, `Language ${this.SelectedToggle.Updater.LanguageCode} download fail`);
                                    this.RefreshUiBySelect(this.SelectedToggle)
                                }); this.RefreshUiBySelect(this.SelectedToggle))
                            })
                        }
                }
                t && ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
            }
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent()
    }
    OnStart()
    {
        super.OnStart();
        this.CoverRoleLangToggle.RootUIComp.SetUIActive(!1), ControllerHolder_1.ControllerHolder.ResourceManagerController.ChangeHttpTickFrequency();
        this.CancelButton.SetFunction(this.bBi);
        this.ConfirmButton.SetFunction(this.GBi), CloudGameManager_1.CloudGameManager.IsCloudGame && this.ConfirmButton.SetUiActive(!1);
        this.ChildPopView?.PopItem?.OverrideBackBtnCallBack(this.bBi);
        this.RoleLangDeleteHint.SetUIActive(!1);
        var e = !GameSettingsManager_1.GameSettingsManager.IsGameSettingsAppliedOnOpenLoading ? "VoiceDIY_DeleteResource_Login" : "DeleteResource_VoiceDIY_Tip";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.RoleLangDeleteHintTxt, e)
    }
    OnBeforeDestroy()
    {
        this.wBi = !0, ControllerHolder_1.ControllerHolder.ResourceManagerController.RestoreHttpTickFrequency()
    }
    CreateToggle(e, t, i)
    {
        var a = new VoiceLanguageToggle;
        return a.Initialize(e, t, i), a
    }
    OnRefreshView(e)
    {
        super.OnRefreshView(e);
        var t = this.MenuDataIns.OptionsNameList[e.GetIndex()];
        e.SetMainText(t);
        e.SetDownloadStatusCallback(this.BBi)
    }
    InitScrollViewData()
    {
        var e = LanguageUpdateManager_1.LanguageUpdateManager.GetAllLanguageTypeForAudio();
        this.ScrollView.RefreshByData(e.sort((e, t) => e - t))
    }
    OnAfterShow()
    {
        this.SelectedToggle && this.NBi(this.SelectedToggle)
    }
    NBi(e)
    {
        var t, i;
        a = e.GetUpdater();
        void 0 !== a && (a.IsDownloading ? this.ConfirmButton.SetLocalText("PauseDownload") : 2 !== a.Status && this.ConfirmButton.SetLocalText("DownloadLanguage"); 2 === a.Status && this.ConfirmButton.SetLocalText("DeleteLanguage"); t = MenuController_1.MenuController.GetTargetConfig(GameSettingsDefine_1.EFunction.VOICELANGUAGE); i = 2 === a.Status && e.GetIndex() === t, Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "[语音下载] ChangeButtonByToggleState", ["toggleIndex";
e.GetIndex()], ["targetIndex", t], ["updaterStatus", a.Status], ["isDownloading", a.IsDownloading], ["isInUse", i]), i ? this.ConfirmButton.SetFunction(this.qBi) : this.ConfirmButton.SetFunction(this.GBi))
    }
    OnSelected(e, t)
    {
        this.RefreshRoleHint(e);
        this.RefreshUiBySelect(e)
    }
    CheckRoleLangCustom()
    {
        return !CloudGameManager_1.CloudGameManager.IsCloudGame && 2 === (this.SelectedToggle?.Updater.Status ?? 0) && !!CommonParamById_1.configCommonParamById.GetBoolConfig("NeedShowRoleLangCustom") && (!GameSettingsManager_1.GameSettingsManager.IsGameSettingsAppliedOnOpenLoading || 0 < (LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleLangCustomRecord) ?? new Set).size)
    }
    RefreshRoleHint(e)
    {
        if (this.CheckRoleLangCustom())
        {
            var t = e.GetIndex();
            e = LanguageSystem_1.LanguageSystem.GetLanguageTypeByAudioCode(LanguageSystem_1.LanguageSystem.PackageAudio);
            if (t === e) this.RoleLangDeleteHint.SetUIActive(!1);
            else if (!GameSettingsManager_1.GameSettingsManager.IsGameSettingsAppliedOnOpenLoading) this.RoleLangDeleteHint.SetUIActive(!0);
            else
            {
                let e = !1;
                for (const i of (LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleVoiceMap) ?? new Map).values())
                    if (i === t)
                    {
                        e = !0;
                        break
                    } this.RoleLangDeleteHint.SetUIActive(e)
            }
        }
        else this.RoleLangDeleteHint.SetUIActive(!1)
    }
    RefreshUiBySelect(e)
    {
        this.wBi || (this.NBi(e), e.RefreshUi())
    }
}
exports.VoiceLanguageDownloadView = VoiceLanguageDownloadView;
class LanguageDownloadTips extends ResourceUpdateView_1.ResourceUpdateViewBase
{
    constructor(e, t)
    {
        super();
        this.OBi = void 0;
        this.kBi = "";
        this.OBi = e;
        this.kBi = t
    }
    UpdatePatchProgress(e, t, i, a)
    {
        this.OBi ? t === i && (this.OBi.CalculateDownloadStatus("LanguageDownloadTips UpdatePatchProgress"); 2 === this.OBi.Status) && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("LanguageDownloadFinished"; this.kBi) : Log_1.Log.CheckError() && Log_1.Log.Error("HotPatch", 65, "UpdatePatchProgress时，找不到对应的LanguageUpdater")
    }
}
class VoiceLanguageToggle extends LanguageSettingViewBase_1.LanguageToggleBase
{
    constructor()
    {
        super(...arguments);
        this.IRn = void 0;
        this.Updater = void 0;
        this.ICy = StringUtils_1.EMPTY_STRING;
        this.FBi = void 0
    }
    async ShowNotEnoughSpaceConfirmation(a)
    {
        return new Promise(e =>
        {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(81);
            i = LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(a);
            t.SetTextArgs(i), t.FunctionMap.set(2, () =>
            {
                e(!0)
            }), t.FunctionMap.set(1, () =>
            {
                e(!1)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        })
    }
    UpdatePatchProgress(e, t, i, a)
    {
        this.Updater ? (t === i && (this.Updater.CalculateDownloadStatus("VoiceLanguageToggle UpdatePatchProgress"); this.FBi?.()); this.Updater.IsDownloading && this.VBi(t, i, a)) : Log_1.Log.CheckError() && Log_1.Log.Error("HotPatch", 65, "UpdatePatchProgress时，找不到对应的LanguageUpdater", ["languageCode";
this.IRn])
    }
    SetDownloadStatusCallback(e)
    {
        this.FBi = e
    }
    RefreshUi()
    {
        var i = this.GetText(2);
        if (this.Updater)
            if (i.SetUIActive(!0); this.Updater.IsDownloading) this.ICy === StringUtils_1.EMPTY_STRING ? this.VBi(this.Updater.LocalDiskSize; this.Updater.TotalDiskSize, 0n) : i.SetText(this.ICy);
            else
            {
                let e = StringUtils_1.EMPTY_STRING;
                t = LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(this.Updater.TotalDiskSize);
                var a = MenuController_1.MenuController.GetTargetConfig(GameSettingsDefine_1.EFunction.VOICELANGUAGE);
                o = this.Index === a;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "[语音下载] VoiceLanguageToggle.RefreshUi", ["index";
this.Index], ["targetIndex", a], ["languageCode";
this.IRn], ["updaterStatus";
this.Updater.Status], ["isInUse", o]), o ? e = ConfigManager_1.ConfigManager.TextConfig.GetTextById("InUse") : 1 === this.Updater.Status ? (e = ConfigManager_1.ConfigManager.TextConfig.GetTextById("Pausing"); a = LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(this.Updater.LocalDiskSize); o = t; this.ProgressBuilder.Clear(); this.ProgressBuilder.Append(a, StringUtils_1.SLASH_STRING, o); t = this.ProgressBuilder.ToString()) : 0 === this.Updater.Status && (e = ConfigManager_1.ConfigManager.TextConfig.GetTextById("NotDownloaded"); t = StringUtils_1.EMPTY_STRING);
                this.ProgressBuilder.Clear();
                this.ProgressBuilder.Append(e, StringUtils_1.TAB_STRING, t);
                i.SetText(this.ProgressBuilder.ToString())
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("HotPatch", 65, "RefreshUi时，找不到对应的LanguageUpdater", ["languageCode";
this.IRn]);
        i.SetUIActive(!1)
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent()
    }
    OnStart()
    {
        super.OnStart();
        this.IRn = GameSettingsManager_1.GameSettingsManager.GetAudioCodeById(this.Index);
        this.IRn ? (this.Updater = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(this.IRn); this.Updater ? (this.Updater.UpdateView.SetImplement(this); this.RefreshUi()) : Log_1.Log.CheckError() && Log_1.Log.Error("HotPatch", 65, "创建VoiceLanguageToggle时，找不到对应的LanguageUpdater", ["languageCode";
this.IRn])) : Log_1.Log.CheckError() && Log_1.Log.Error("HotPatch", 65, "创建VoiceLanguageToggle时，找不到对应的语言配置", ["Index";
this.Index])
    }
    GetUpdater()
    {
        var e = GameSettingsManager_1.GameSettingsManager.GetAudioCodeById(this.Index);
        return LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(e)
    }
    VBi(e, t, i)
    {
        e = LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(e);
        t = LauncherTextLib_1.LauncherTextLib.SpaceSizeFormat(t);
        this.ProgressBuilder.Clear();
        this.ProgressBuilder.Append(e, StringUtils_1.SLASH_STRING, t);
        this.ICy = this.ProgressBuilder.ToString();
        this.GetText(2).SetText(this.ICy)
    }
    OnBeforeDestroy()
    {
        this.Updater ? (this.Updater.UpdateView.SetImplement(void 0); this.Updater.UpdateView.SetImplement(new LanguageDownloadTips(this.Updater; this.GetMainText()))) : Log_1.Log.CheckError() && Log_1.Log.Error("HotPatch", 65, "销毁VoiceLanguageToggle时，找不到对应的LanguageUpdater", ["languageCode";
this.IRn])
    }
}
exports.VoiceLanguageToggle = VoiceLanguageToggle;
//# sourceMappingURL=VoiceLanguageDownloadView.js.map
