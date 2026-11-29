"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotFixUiView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
BaseConfigController_1 = require("../../BaseConfig/BaseConfigController");
LauncherEnum_1 = require("../../Define/LauncherEnum");
LauncherSdk_1 = require("../../HotPatchKuroSdk/LauncherSdk");
Platform_1 = require("../../Platform/Platform");
HotPatchEventSystem_1 = require("../../PlayerInput/HotPatchEventSystem");
HotPatchInputManager_1 = require("../../PlayerInput/HotPatchInputManager");
ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherLanguageLib_1 = require("../../Util/LauncherLanguageLib");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherResourceLib_1 = require("../../Util/LauncherResourceLib");
LaunchComponentsAction_1 = require("../LaunchComponentsAction");
LaunchUtil_1 = require("../LaunchUtil");
SdkProtocolView_1 = require("../SdkView/SdkProtocolView");
HotFixChangeTierPopupView_1 = require("./HotFixChangeTierPopupView");
HotFixDownLoadFreeSpaceTipsView_1 = require("./HotFixDownLoadFreeSpaceTipsView");
HotFixDownLoadView_1 = require("./HotFixDownLoadView");
HotFixDownSubPackageDownLoadMobileClearPopView_1 = require("./HotFixDownSubPackageDownLoadMobileClearPopView");
HotFixListenDeviceSwitchText_1 = require("./HotFixListenDeviceSwitchText");
HotFixManager_1 = require("./HotFixManager");
LauncherLogUploadView_1 = require("./LauncherLogUploadView");
HotFixPopupUiView_1 = require("./HotFixPopupUiView");
HotFixToolWindowView_1 = require("./HotFixToolWindowView");
class HotFixUiView extends LaunchComponentsAction_1.LaunchComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.UiRoot = void 0;
        this.WorldContext = void 0;
        this.xvi = void 0;
        this.yyr = void 0;
        this.Iyr = void 0;
        this.Tyr = void 0;
        this.Cve = void 0;
        this.iNa = void 0;
        this.RYy = void 0;
        this.JQM = void 0;
        this.xyr = "WutheringWave_";
        this.wyr = t =>
        {
            this.UiRoot = t
        };
        this.Byr = t =>
        {
            this.SetRootActorLaunchComponentsAction(t);
            this.SetContainerItemActive(!1)
        };
        this.SetDownLoadActive = t =>
        {
            this.GetElement(102).SetActive(t), LauncherLog_1.LauncherLog.Info("SetDownLoadActive", ["value", t])
        };
        this.SetFreeSpaceTipsPopActive = t =>
        {
            this.GetElement(103).SetActive(t), LauncherLog_1.LauncherLog.Info("SetHotFixDownLoadFreeSpaceTipsViewActive", ["value", t])
        };
        this.SetClearSubPackagePopActive = (t, i) =>
        {
            LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView", ["value", t]);
            var e = this.GetElement(104);
            if (t && i)
            {
                var o = this.GetElement(102).GetClearResourceQualityTier();
                if (void 0 !== o)
                {
                    const a = HotFixManager_1.HotFixManager.LocalResourceQualityTier;
                    ResourceUpdateManager_1.ResourceDiffUpdaterManager.SwitchResTier(o);
                    e.OnCloseCallBack = () =>
                    {
                        ResourceUpdateManager_1.ResourceDiffUpdaterManager.SwitchResTier(a), i()
                    }
                }
                else e.OnCloseCallBack = i
            }
            e.SetActive(t)
        };
        this.ShowClearSubPackagePopConfirmBox = t =>
        {
            LauncherLog_1.LauncherLog.Info("ShowClearSubPackagePopConfirmBox");
            this.SetConfirmationItemActive(!0);
            this.SetConfirmationTitle("HotFixTipsTitle");
            this.SetConfirmationContent("HotFixSubPackageClearConfirmContent");
            this.SetConfirmationLeftButtonActive(!0);
            this.SetConfirmationLeftButtonText("HotFixCancel");
            this.SetConfirmationLeftButtonCallBack(() =>
            {
                this.SetConfirmationItemActive(!1);
                this.SetClearSubPackagePopActive(!0)
            });
            this.SetConfirmationMiddleButtonActive(!1);
            this.SetConfirmationRightButtonActive(!0);
            this.SetConfirmationRightButtonText("ConfirmText");
            this.SetConfirmationRightButtonCallBack(() =>
            {
                this.SetConfirmationItemActive(!1), t()
            });
            this.SetConfirmationCloseButtonActive(!0);
            this.SetConfirmationCloseButtonCallBack(() =>
            {
                this.SetConfirmationItemActive(!1);
                this.SetClearSubPackagePopActive(!0)
            })
        };
        this.RefreshLoginStateOnLoginSuccess = () =>
        {
            this.NTf()
        };
        this.RefreshLoginStateBeforeLogin = () =>
        {
            this.VTf()
        };
        this.mw1 = () =>
        {
            HotFixManager_1.HotFixManager.ShowNoticeWindowByUser()
        };
        this.OnBtnLoginClick = () =>
        {
            LauncherLog_1.LauncherLog.Info("HotFixView OnBtnLoginClick"), HotFixManager_1.HotFixManager.SdkLogin(() =>
            {
                this.RefreshLoginStateOnLoginSuccess()
            }, !0)
        };
        this.jTf = () =>
        {
            LauncherLog_1.LauncherLog.Info("HotFixView OnBtnExitClick"), UE.KuroSDKManager.KuroSDKEvent(5, "")
        };
        this.$Tf = () =>
        {
            LauncherLog_1.LauncherLog.Warn("HotFixView OnBtnLogOutClick,不应该触发")
        }
    }
    async InitAsync(t)
    {
        this.WorldContext = t, await Promise.all([HotPatchEventSystem_1.HotPatchEventSystem.InitRuntimeEventSystemActor(t), HotPatchInputManager_1.HotPatchInputManager.Init(t), LaunchUtil_1.LaunchUtil.LoadResourceAsync(LaunchUtil_1.LaunchUtil.UiRootPath; this.WorldContext, void 0; this.wyr, LauncherEnum_1.UI_LAUNCH_MEMORY_TAG)]), await LaunchUtil_1.LaunchUtil.LoadResourceAsync("/Game/Aki/UI/Module/HotFix/Prefab/UiView_HotFix.UiView_HotFix"; this.WorldContext; this.UiRoot.RootComponent; this.Byr, LauncherEnum_1.UI_LAUNCH_MEMORY_TAG), await this.LoadResourceAsync(t);
        this.Cve = new UE.KuroTickManager(this.WorldContext, "HotFixUiTickManager");
        this.OnShow()
    }
    SetProtocolViewViewState(t)
    {
        this.iNa?.SetActive(t)
    }
    async ShowProtocolView(t)
    {
        this.iNa = new SdkProtocolView_1.SdkProtocolView;
        this.iNa.SetViewData(t), await this.iNa.Init(this.WorldContext; this.UiRoot.RootComponent)
    }
    async LoadResourceAsync(t)
    {
        var i = await this.AttachElementAsyncFromPath(100, "/Game/Aki/UI/Module/HotFix/Prefab/UiView_HotFixPopup.UiView_HotFixPopup", HotFixPopupUiView_1.HotFixPopupUiView);
        i = (this.RYy = i; this.SetConfirmationItemActive(!1), await this.AttachElementAsyncFromPath(101, "/Game/Aki/UI/Module/HotFix/Prefab/UiView_ToolPopup.UiView_ToolPopup", HotFixToolWindowView_1.HotFixToolWindowView));
        i = (this.SetToolWindowActive(!1), await i.LoadAsync(t), await this.AttachElementAsyncFromPath(102, "/Game/Aki/UI/Module/HotFix/Prefab/UiView_Download.UiView_Download", HotFixDownLoadView_1.HotFixDownLoadView));
        t = (i.SetFreeSpaceTipsPopActiveCallBack = this.SetFreeSpaceTipsPopActive; i.SetClearSubPackagePopActiveCallBack = this.SetClearSubPackagePopActive; this.SetDownLoadActive(!1), await this.AttachElementAsyncFromPath(103, "/Game/Aki/UI/Module/HotFix/Prefab/UiView_DownloadMemory.UiView_DownloadMemory", HotFixDownLoadFreeSpaceTipsView_1.HotFixDownLoadFreeSpaceTipsView));
        t = (this.SetFreeSpaceTipsPopActive(!1); t.SetDownLoadActiveCallBack = this.SetDownLoadActive; t.SetClearSubPackagePopActiveCallBack = this.SetClearSubPackagePopActive, await this.AttachElementAsyncFromPath(104, "/Game/Aki/UI/Module/HotFix/Prefab/UiItem_ResourceCleanup.UiItem_ResourceCleanup", HotFixDownSubPackageDownLoadMobileClearPopView_1.HotFixDownSubPackageDownLoadMobileClearPopView));
        this.SetClearSubPackagePopActive(!1);
        t.ShowConfirmBox = this.ShowClearSubPackagePopConfirmBox, await t.OnInitTipsView();
        const o = await this.AttachElementAsyncFromPath(105, "/Game/Aki/UI/Module/HotFix/Prefab/UiView_HotFixPopup.UiView_HotFixPopup", HotFixChangeTierPopupView_1.HotFixChangeTierPopupView);
        this.CZy(!1);
        o.SetDownLoadActiveCallBack = this.SetDownLoadActive;
        i.ShowChangeTierPopupCallBack = (t, i, e) =>
        {
            o.ShowChangeTier(t, i, e)
        };
        t = await this.AttachElementAsyncFromPath(106, "/Game/Aki/UI/Module/HotFix/Prefab/UiView_LogUploadProgress.UiView_LogUploadProgress", LauncherLogUploadView_1.LauncherLogUploadView);
        this.JQM = t;
        this.SetLogUploadProgressActive(!1), await this.Gyr()
    }
    CZy(t)
    {
        this.GetElement(105).SetActive(t)
    }
    async Gyr()
    {
        let e = new Map;
        t = (await new Promise(i =>
        {
            LauncherResourceLib_1.LauncherResourceLib.LoadAsync("/Game/Aki/HotPatch/Splash/SplashTable.SplashTable", UE.DataTable; t =>
            {
                e = LaunchUtil_1.LaunchUtil.GetDataTableMap(t, "Path"), i(void 0)
            }, 0, LauncherEnum_1.UI_LAUNCH_MEMORY_TAG)
        }), e.get(this.xyr + LauncherLanguageLib_1.LauncherLanguageLib.GetPackageLanguage()));
        t = t || e.get(this.xyr + LauncherLanguageLib_1.ENGLISH_ISO639_1), await new Promise(i =>
        {
            LauncherResourceLib_1.LauncherResourceLib.LoadAsync(t, UE.Texture; t =>
            {
                this.GetTexture(6).SetTexture(t), i(void 0)
            }, 0, LauncherEnum_1.UI_LAUNCH_MEMORY_TAG)
        })
    }
    OnStart()
    {
        this.GetButton(12).OnClickCallBack.Bind(this.mw1);
        this.GetButton(18).OnClickCallBack.Bind(this.OnBtnLoginClick);
        this.GetButton(14).OnClickCallBack.Bind(this.jTf);
        this.GetButton(16).OnClickCallBack.Bind(this.$Tf);
        this.SetLogOutButtonActive(!1);
        this.SetExitButtonActive(!1);
        this.SetLoginInButtonActive(!1)
    }
    OnBeforeDestroy()
    {
        this.Cve && (this.Cve = void 0);
        this.xvi && (this.xvi.RemoveGamepadChange(); this.xvi = void 0);
        this.yyr && (this.yyr = void 0);
        this.Iyr && (this.Iyr = void 0);
        this.Tyr && (this.Tyr = void 0);
        this.GetButton(12).OnClickCallBack.Unbind()
    }
    OnShow()
    {
        var t;
        this.xvi || (t = new Map([["DownloadContinue", ["Ps5_Cilck_Continue", "手柄右边下键"]]]); this.xvi = new HotFixListenDeviceSwitchText_1.HotFixListenDeviceSwitchText(this.GetText(4), t); this.xvi.AddGamepadChange());
        this.yyr = this.GetText(8);
        this.Iyr = this.GetText(7);
        this.Tyr = this.GetTexture(3);
        this.ShowAppInfoText(this.WorldContext);
        this.SetRepairButtonText("PatchClearbutton");
        this.SetRepairButtonEnable(!1);
        this.SetRepairButtonCallBack(() =>
        {
            this.SetToolWindowActive(!0)
        }), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(13), "Notice_Btn_Text"), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(15), "Exit_Btn_Text"), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(17), "Exchange_Btn_Text"), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(19), "SignIn_Btn_Text");
        this.SetNoticeBtnActive(!Platform_1.Platform.IsAndroidPlatform())
    }
    SetContainerItemActive(t)
    {
        var i = this.GetItem(0);
        t && t !== i.IsUIActiveSelf() && this.SequencePlayer.PlaySequence("Start");
        this.GetItem(0).SetUIActive(t)
    }
    UpdateProgressRate(t)
    {
        this.SetProgressActive(!0);
        this.Tyr.SetFillAmount(t)
    }
    SetProgressActive(t)
    {
        this.GetTexture(2).SetUIActive(t);
        this.Tyr.SetUIActive(t)
    }
    SetConfirmationItemActive(t)
    {
        this.GetElement(100).SetActive(t)
    }
    SetToolWindowActive(t)
    {
        this.GetElement(101).SetActive(t), LauncherLog_1.LauncherLog.Info("SetToolWindowActive", ["value", t])
    }
    SetNoticeBtnActive(t)
    {
        this.GetText(13).SetUIActive(t);
        this.GetButton(12).SetSelfInteractive(t);
        this.GetButton(12).RootUIComp.SetUIActive(t)
    }
    SetProgressLeftTips(t, ...i)
    {
        this.xvi.SetLocalText(t, ...i);
        this.yyr.SetText("");
        this.Iyr.SetText("")
    }
    SetProgressText(t, ...i)
    {
        this.xvi.SetLocalText(t, ...i)
    }
    SetPatchText(t, ...i)
    {
        HotFixManager_1.HotFixManager.SetLocalText(this.yyr, t, ...i)
    }
    SetSpeedText(t, ...i)
    {
        HotFixManager_1.HotFixManager.SetLocalText(this.Iyr, t, ...i)
    }
    SetProgressLeftActive(t)
    {
        this.xvi.SetUiActive(t);
        this.yyr.SetUIActive(t);
        this.Iyr.SetUIActive(t)
    }
    SetProgressRightTips(t)
    {
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(5), t)
    }
    SetProgressRightActive(t)
    {
        this.GetText(5).SetUIActive(t)
    }
    SetConfirmationTitle(t)
    {
        this.GetElement(100).SetConfirmationTitle(t)
    }
    SetConfirmationContent(t, ...i)
    {
        this.GetElement(100).SetConfirmationContent(t, ...i)
    }
    SetConfirmationLeftButtonCallBack(t)
    {
        this.GetElement(100).SetConfirmationLeftButtonCallBack(t)
    }
    SetConfirmationRightButtonCallBack(t)
    {
        this.GetElement(100).SetConfirmationRightButtonCallBack(t)
    }
    SetConfirmationLeftButtonText(t)
    {
        this.GetElement(100).SetConfirmationLeftButtonText(t)
    }
    SetConfirmationRightButtonText(t)
    {
        this.GetElement(100).SetConfirmationRightButtonText(t)
    }
    SetConfirmationLeftButtonActive(t)
    {
        this.GetElement(100).SetConfirmationLeftButtonActive(t)
    }
    SetConfirmationRightButtonActive(t)
    {
        this.GetElement(100).SetConfirmationRightButtonActive(t)
    }
    SetConfirmationMiddleButtonCallBack(t)
    {
        this.GetElement(100).SetConfirmationMiddleButtonCallBack(t)
    }
    SetConfirmationMiddleButtonText(t)
    {
        this.GetElement(100).SetConfirmationMiddleButtonText(t)
    }
    SetConfirmationMiddleButtonActive(t)
    {
        this.GetElement(100).SetConfirmationMiddleButtonActive(t)
    }
    SetConfirmationCloseButtonCallBack(t)
    {
        this.GetElement(100).SetConfirmationCloseButtonCallBack(t)
    }
    SetConfirmationCloseButtonActive(t)
    {
        this.GetElement(100).SetConfirmationCloseButtonActive(t)
    }
    SetMaskButtonCallBack(t)
    {
        this.GetButton(10).OnClickCallBack.Unbind();
        this.GetButton(10).OnClickCallBack.Bind(t)
    }
    SetRepairButtonText(t)
    {
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(11), t)
    }
    SetRepairButtonEnable(t)
    {
        this.GetButton(9).SetSelfInteractive(t)
    }
    SetLoginInButtonActive(t)
    {
        this.GetButton(18).RootUIComp.SetUIActive(t)
    }
    SetExitButtonActive(t)
    {
        this.GetButton(14).RootUIComp.SetUIActive(t)
    }
    SetLogOutButtonActive(t)
    {
        this.GetButton(16).RootUIComp.SetUIActive(t)
    }
    SetRepairButtonCallBack(t)
    {
        this.GetButton(9).OnClickCallBack.Unbind();
        this.GetButton(9).OnClickCallBack.Bind(t)
    }
    GetLoginButtonActive()
    {
        return this.GetButton(18).RootUIComp.IsUIActiveSelf()
    }
    ShowAppInfoText(t)
    {
        this.GetText(1).SetText(BaseConfigController_1.BaseConfigController.GetVersionString())
    }
    SetNextFrameCallback(i, t)
    {
        const e = t =>
        {
            i();
            this.Cve.RemoveTick(0), (0, puerts_1.releaseManualReleaseDelegate)(e)
        };
        this.Cve.AddTick(0, (0, puerts_1.toManualReleaseDelegate)(e))
    }
    async Hide()
    {
        await new Promise(t =>
        {
            this.SequencePlayer.StopSequence("Start", !0);
            this.SequencePlayer.PlaySequence("Close", () =>
            {
                t(void 0)
            })
        })
    }
    Destroy()
    {
        super.Destroy();
        this.UiRoot && (UE.LGUIBPLibrary.DestroyActorWithHierarchy(this.UiRoot, !0); this.UiRoot = void 0), HotPatchInputManager_1.HotPatchInputManager.Destroy(), HotPatchEventSystem_1.HotPatchEventSystem.Destroy();
        this.WorldContext && (this.WorldContext = void 0)
    }
    VTf()
    {
        LauncherLog_1.LauncherLog.Info("HotFixView ShowSdkLogOutState"), (0, LauncherSdk_1.canUseSdk)() && !Platform_1.Platform.IsCloudGame() && this.SetLoginInButtonActive(!0);
        this.SetExitButtonActive(!1);
        this.SetLogOutButtonActive(!1)
    }
    NTf()
    {
        LauncherLog_1.LauncherLog.Info("HotFixView ShowSdkLogInState");
        this.SetProgressActive(!0);
        this.SetLoginInButtonActive(!1)
    }
    SetUploadLogToggleActive(t)
    {
        this.RYy?.SetUploadLogToggleActive(t)
    }
    GetUploadLogToggleOn()
    {
        return this.RYy?.GetUploadLogToggleOn() ?? !1
    }
    SetLogUploadProgressActive(t)
    {
        this.JQM?.SetActive(t)
    }
    GetLogUploadProgressView()
    {
        return this.JQM
    }
}
exports.HotFixUiView = HotFixUiView;
//# sourceMappingURL=HotFixUiView.js.map
