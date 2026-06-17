"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LoginOfficialView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    BaseConfigController_1 = require("../../../../Launcher/BaseConfig/BaseConfigController"),
    VideoResUpdate_1 = require("../../../../Launcher/DiffPatch/Update/VideoResUpdate"),
    HotPatchLogReport_1 = require("../../../../Launcher/HotPatchLogReport"),
    CloudGameManagerLauncher_1 = require("../../../../Launcher/Platform/CloudGameManagerLauncher"),
    Platform_1 = require("../../../../Launcher/Platform/Platform"),
    PlatformSdkManagerNew_1 = require("../../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    HotFixManager_1 = require("../../../../Launcher/Ui/HotFix/HotFixManager"),
    PakKeyUpdate_1 = require("../../../../Launcher/Update/PakKeyUpdate"),
    ResourceUpdateManager_1 = require("../../../../Launcher/Update/ResourceDiffUpdate/ResourceUpdateManager"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    KuroSdkReport_1 = require("../../../KuroSdk/KuroSdkReport"),
    CloudGameManager_1 = require("../../../Manager/CloudGameManager"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ThirdPartySdkManager_1 = require("../../../Manager/ThirdPartySdkManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    UiInteractLogReport_1 = require("../../../Ui/LogReport/UiInteractLogReport"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    PreDownloadButton_1 = require("../../MobilePredownload/PreDownloadButton"),
    SubPackageDefine_1 = require("../../SubPackage/SubPackageDefine"),
    UiLoginSceneManager_1 = require("../../UiComponent/UiLoginSceneManager"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoginDefine_1 = require("../Data/LoginDefine"),
    LoginAgeTipView_1 = require("./LoginAgeTipView");
class LoginOfficialView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.VEi = !1, this.Ws1 = void 0, this.jeu = !1, this.Snv = !1, this.Mnv = !1, this
            .Inv = !1, this.Tnv = !1, this.Rnv = !1, this.CNm = () => {
                this.RefreshDownLoadState()
            }, this.OTf = !1, this.OnClickQRCodeLoginBtn = () => {
                ControllerHolder_1.ControllerHolder.KuroSdkController.GetIfCanQRCodeLogin() ? ControllerHolder_1
                    .ControllerHolder.KuroSdkController.DoQRCodeLogin() : Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("Login", 16, "扫码登录未开启")
            }, this.s0p = () => {
                this.Lnv() && (this.Rnv = !0, UiManager_1.UiManager.OpenView("MenuViewPopView", {
                    OpenScene: 1
                }, () => {
                    this.Rnv = !1
                }))
            }, this.HEi = () => {
                this.Rnv || UiManager_1.UiManager.IsViewShow("MenuViewPopView") || this.qMi(!0)
            }, this.jEi = () => {
                var e;
                ModelManager_1.ModelManager.LoginModel.IsLoginStatus(LoginDefine_1.ELoginStatus.Init) ? ((e =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(44))
                    .FunctionMap.set(2, this.WEi), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                    .ShowConfirmBoxNew(e), KuroSdkReport_1.KuroSdkReport.Report(new KuroSdkReport_1
                        .SdkReportChangeAccount(void 0))) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Login",
                    8, "正在登录中, 无法退出！")
            }, this.KEi = () => {
                UiManager_1.UiManager.OpenView("ToolWindowView")
            }, this.QEi = () => {
                let o = !1;
                if (ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk()) {
                    var i = ControllerHolder_1.ControllerHolder.KuroSdkController.GetAgreement();
                    for (let e = 0; e < i.length; e++)
                        if (i[e].link.includes("agreement_public")) {
                            var r = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("UserTitle"),
                                r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r);
                            ControllerHolder_1.ControllerHolder.KuroSdkController.SdkOpenUrlWnd(r, i[e].link, !
                                0, !1), o = !0;
                            break
                        }
                }
                o || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 10, "打开用户协议"), UiManager_1.UiManager
                    .OpenView("LoginAgeTipView", LoginAgeTipView_1.ELoginShowType.UserAgreement), UiLayer_1
                    .UiLayer.SetShowNormalMaskLayer(!0))
            }, this.XEi = () => {
                let o = !1;
                if (ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk()) {
                    var i = ControllerHolder_1.ControllerHolder.KuroSdkController.GetAgreement();
                    for (let e = 0; e < i.length; e++)
                        if (i[e].link.includes("personal_privacy")) {
                            var r = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(
                                    "PrivacyTitle"),
                                r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r);
                            ControllerHolder_1.ControllerHolder.KuroSdkController.SdkOpenUrlWnd(r, i[e].link, !
                                0, !1), o = !0;
                            break
                        }
                }
                o || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 10, "打开隐私政策"), UiManager_1.UiManager
                    .OpenView("LoginAgeTipView", LoginAgeTipView_1.ELoginShowType.PrivacyAgreement),
                    UiLayer_1.UiLayer.SetShowNormalMaskLayer(!0))
            }, this.$Ei = () => {
                let o = !1;
                if (ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk()) {
                    var i = ControllerHolder_1.ControllerHolder.KuroSdkController.GetAgreement();
                    for (let e = 0; e < i.length; e++)
                        if (i[e].link.includes("child_privacy")) {
                            var r = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(
                                    "ChildPrivacyTitle"),
                                r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r);
                            ControllerHolder_1.ControllerHolder.KuroSdkController.SdkOpenUrlWnd(r, i[e].link, !
                                0, !1), o = !0;
                            break
                        }
                }
                o || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 10, "打开儿童隐私政策"), UiManager_1.UiManager
                    .OpenView("LoginAgeTipView", LoginAgeTipView_1.ELoginShowType.ChildPrivacyAgreement),
                    UiLayer_1.UiLayer.SetShowNormalMaskLayer(!0))
            }, this.YEi = () => {
                ControllerHolder_1.ControllerHolder.KuroSdkController.OpenNotice(1)
            }, this.JEi = () => {
                ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowExitGameConfirmBox()
            }, this.zEi = () => {
                UiManager_1.UiManager.OpenView("LoginServerView")
            }, this.ZEi = () => {
                this.eSi()
            }, this.Ckt = e => {
                var o;
                this.Tnv = !1, e ? (this.CloseMe(), void 0 === (e = ModelManager_1.ModelManager.LoginModel
                    .GetPlayerSex()) ? Log_1.Log.CheckError() && Log_1.Log.Error("Login", 10,
                    "性别获取为空,账号走的直接登录,性别设置异常") : (Stats_1.Stat.CreateInstantStat(
                        "LoginProcedure.LoginPromise:Start"), ModelManager_1.ModelManager.LoginModel
                    .CreateLoginPromise(), o = ConfigManager_1.ConfigManager.CreateCharacterConfig
                    .GetInitialRoles(), UiLoginSceneManager_1.UiLoginSceneManager.PlayRoleMontage(o[e],
                        18), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 10, "登录请求成功"),
                    UiLoginSceneManager_1.UiLoginSceneManager.LoadSequenceAsync(this
                        .GetLoginSequenceName(e), () => {
                            Stats_1.Stat.CreateInstantStat("LoginProcedure.LoginPromise:End"), Log_1.Log
                                .CheckInfo() && Log_1.Log.Info("Login", 10, "登录请求成功,进入游戏"),
                                ModelManager_1.ModelManager.LoginModel.FinishLoginPromise(),
                                ControllerHolder_1.ControllerHolder.BlackScreenController
                                .AddBlackScreen("None", "LoginFinish")
                        }))) : this.wnv()
            }, this.tSi = () => {
                this.Snv = !1, ModelManager_1.ModelManager.LoginModel.IsSdkLoggedIn() ? (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("Login", 16, "LoginProcedure-SdkLogin-登录成功"), Stats_1.Stat
                    .CreateInstantStat("LoginProcedure.SdkLogin:End"), this.iSi(!0), Platform_1.Platform
                    .IsWindowsPlatform() || UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                        .GlobalData.World, "r.DepthOfFieldQuality 1"), this.Krc(), ControllerHolder_1
                    .ControllerHolder.KuroSdkController.CanUseSdk() && !this.fSi() ? this.XOf()
                    .then(() => {
                        ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && !
                            ModelManager_1.ModelManager.SubPackageDownLoadModel
                            .IsKeyPackageDownLoadingFinish() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                    "Login", 5, "SdkLogin登录成功-需要下载核心包，自动开始下载"), ControllerHolder_1
                                .ControllerHolder.SubPackageController.AutoDownLoadKeySubPackage(), this
                                .RefreshDownLoadState()) : this.YOf()
                    }) : this.YOf()) : (this.iSi(!1), Info_1.Info.IsPs5Platform() && (ModelManager_1
                        .ModelManager.LoginModel.ThirdGameAutoLoginId = "-1"), Log_1.Log.CheckInfo() &&
                    Log_1.Log.Info("Login", 16, "LoginProcedure-SdkLogin-登录失败, 重新打开SDK登录界面")), this.wnv()
            }, this.nSi = () => {
                this.sSi()
            }, this.$Oe = e => {
                "MenuViewPopView" === e ? this.Rnv = !1 : "LoginServerView" === e && (ControllerHolder_1
                    .ControllerHolder.KuroSdkController.CanUseSdk() ? (this.gDg(), this.XOf()
                        .then(() => {
                            ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && !
                                ModelManager_1.ModelManager.SubPackageDownLoadModel
                                .IsKeyPackageDownLoadingFinish() ? (Log_1.Log.CheckInfo() && Log_1.Log
                                    .Info("Login", 5, "SdkLogin-选服后 -需要下载核心包，自动开始下载"),
                                    ControllerHolder_1.ControllerHolder.SubPackageController
                                    .AutoDownLoadKeySubPackage(), this.RefreshDownLoadState()) : this
                                .YOf()
                        })) : this.YOf())
            }, this.V5a = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 5, "PS5 PlaySession 直接启动 - 模拟点击登录按钮 事件触发"),
                    this.qMi(!1)
            }, this.aSi = () => {}, this.WEi = () => {
                ThirdPartySdkManager_1.ThirdPartySdkManager.Logout(), ControllerHolder_1.ControllerHolder
                    .KuroSdkController.CanUseSdk() ? (this.iSi(!1), this.UiViewSequence.PlaySequence("Show"),
                        UiLayer_1.UiLayer.SetShowNormalMaskLayer(!1), ControllerHolder_1.ControllerHolder
                        .KuroSdkController.PostKuroSdkEvent(6)) : UiManager_1.UiManager.CloseView("LoginView",
                        e => {
                            e && UiManager_1.UiManager.OpenView("LoginDebugView")
                        })
            }, this.hSi = e => {
                this.VEi = 1 === e
            }, this.lSi = () => {
                UiManager_1.UiManager.OpenView("LoginAgeTipView", LoginAgeTipView_1.ELoginShowType.AgeTip),
                    UiLayer_1.UiLayer.SetShowNormalMaskLayer(!0)
            }, this.Veu = () => {
                this.Ws1?.Refresh(this.jeu)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIExtendToggle],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIButtonComponent],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UITexture],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIButtonComponent],
            [22, UE.UIItem],
            [23, UE.UISprite],
            [24, UE.UIText],
            [25, UE.UIText],
            [26, UE.UIText],
            [27, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.HEi],
            [1, this.jEi],
            [2, this.KEi],
            [3, this.HEi],
            [4, this.lSi],
            [5, this.hSi],
            [6, this.QEi],
            [7, this.XEi],
            [8, this.$Ei],
            [11, this.YEi],
            [12, this.JEi],
            [14, this.zEi],
            [20, this.OnClickQRCodeLoginBtn],
            [27, this.s0p]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ws1 = new PreDownloadButton_1.PreDownloadButtonItemA, await this.Ws1.CreateThenShowByActorAsync(
            this.GetItem(19)
            .GetOwner())
    }
    OnStart() {
        ControllerHolder_1.ControllerHolder.ResourceManagerController.ChangeHttpTickFrequency(),
            ControllerHolder_1.ControllerHolder.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus
                .LoginViewOpen), ModelManager_1.ModelManager.LoginModel.FixLoginFailInfo(), this.GetButton(14)
            .RootUIComp.SetUIActive(!1), this.iSi(!1), this._Si(), this.uSi();
        var e = Info_1.Info.IsPcOrGamepadPlatform();
        this.GetButton(12)
            .RootUIComp.SetUIActive(e), this.GetItem(13)
            .SetUIActive(!1), this.eSi(), this.cSi(), this.mSi(), this.dSi(), this.CSi(), this.gSi(), this
        .Pfa(), this.xfa(), this.RefreshQRCodeLoginBtn(), this.RefreshDownLoadState(), this.Ws1?.Refresh(),
            UiManager_1.UiManager.IsViewShow("LoginOfficialStatusView") || UiManager_1.UiManager.OpenView(
                "LoginOfficialStatusView"), this.wnv()
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.ResourceManagerController.RestoreHttpTickFrequency()
    }
    Pfa() {
        var e;
        CloudGameManager_1.CloudGameManager.IsCloudGame ? this.GetButton(12)
            .RootUIComp.SetUIActive(!1) : ControllerHolder_1.ControllerHolder.LoginController.IsSdkLoginMode() ?
            (e = PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
                .PlatformSdkManagerNew.GetPlatformSdk()
                .GetProductId() : UE.KuroSDKManager.GetPackageId(), e = !ConfigManager_1.ConfigManager
                .LoginConfig.GetLoginViewNoExitButtonPackageIdList()
                .includes(e), this.GetButton(12)
                .RootUIComp.SetUIActive(e)) : this.GetButton(12)
            .RootUIComp.SetUIActive(!0)
    }
    xfa(e = !1) {
        var o, i;
        CloudGameManager_1.CloudGameManager.IsCloudGame ? this.GetButton(1)
            .RootUIComp.SetUIActive(!1) : ControllerHolder_1.ControllerHolder.LoginController.IsSdkLoginMode() ?
            (o = PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn ? PlatformSdkManagerNew_1
                .PlatformSdkManagerNew.GetPlatformSdk()
                .GetProductId() : UE.KuroSDKManager.GetPackageId(), i = ConfigManager_1.ConfigManager
                .LoginConfig.GetLoginViewNoAccountButtonPackageIdList(), e = e && !i.includes(o), this
                .GetButton(1)
                .RootUIComp.SetUIActive(e)) : this.GetButton(1)
            .RootUIComp.SetUIActive(!0)
    }
    RefreshQRCodeLoginBtn(e = !1) {
        var o, i, r;
        !CloudGameManager_1.CloudGameManager.IsCloudGame && ControllerHolder_1.ControllerHolder.LoginController
            .IsSdkLoginMode() ? (o = Info_1.Info.IsMobilePlatform(), i = ControllerHolder_1.ControllerHolder
                .KuroSdkController.GetIfGlobalSdk(), r = ControllerHolder_1.ControllerHolder.KuroSdkController
                .GetIfCanQRCodeLogin(), e = e && o && !i && r, this.GetButton(20)
                .RootUIComp.SetUIActive(e)) : this.GetButton(20)
            .RootUIComp.SetUIActive(!1)
    }
    RefreshDownLoadState() {
        var e;
        ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit() && (e = !ModelManager_1.ModelManager
            .SubPackageDownLoadModel.IsKeyPackageDownLoadingFinish(), this.OTf = e && this.jeu, this
            .GetItem(22)
            .SetUIActive(this.OTf), this.GetItem(18)
            .SetUIActive(!this.OTf), this.GetButton(0)
            .RootUIComp.SetUIActive(!this.OTf), this.GetButton(4)
            .RootUIComp.SetUIActive(!ControllerHolder_1.ControllerHolder.LoginController
                .IsGlobalSdkLoginMode() && !this.OTf), this.GetButton(2)
            .SetSelfInteractive(!this.OTf), this.GetButton(1)
            .SetSelfInteractive(!this.OTf), this.OTf && (this.GetButton(2)
                .RootUIComp.SetAlpha(.5), this.GetButton(1)
                .RootUIComp.SetAlpha(.5)), this.GetButton(14)
            .RootUIComp.SetUIActive(ControllerHolder_1.ControllerHolder.LoginController
                .IsGlobalSdkLoginMode() && !this.OTf), Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 5,
                "SdkLogin-刷新下载状态", ["this.NeedTickDownLoad", this.OTf]), this.OTf || this.YOf(), this.wnv())
    }
    OnTick(e) {
        var o, i;
        this.OTf && (i = ModelManager_1.ModelManager.SubPackageDownLoadModel
            .GetSubPackageCurrentHaveDownLoadSpace(SubPackageDefine_1.KEY_SUBPACKAGE_ID), o = ModelManager_1
            .ModelManager.SubPackageDownLoadModel.GetSubPackageCurrentTotalSpace(SubPackageDefine_1
                .KEY_SUBPACKAGE_ID), i = Number(i) / Number(o), this.GetSprite(23)
            .SetFillAmount(i), this.GetText(25)
            .SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(ModelManager_1
                .ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadSpeed()) + "/s"), this.GetText(
                26)
            .SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel
        .GetKeyPackageDownLoadingFileName()), this.GetText(24)
            .SetText(Math.floor(100 * i) + "%"))
    }
    Lnv() {
        var e = ModelManager_1.ModelManager.LoginModel,
            o = this.Snv || this.Mnv || this.Inv || this.Tnv || this.OTf,
            e = !e || !e.IsLoginStatus(LoginDefine_1.ELoginStatus.Init) || e.IsSdkLoggingIn();
        return !o && !e
    }
    wnv() {
        var e, o = this.GetButton(27);
        o && (e = this.Lnv(), o.SetSelfInteractive(e), o.RootUIComp.SetAlpha(e ? 1 : .5))
    }
    _Si() {
        this.VEi = !0, this.GetExtendToggle(5)
            .SetToggleState(this.VEi ? 1 : 0, !1)
    }
    uSi() {
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(10), "ClickEnterGame")
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LoginRequestResult, this.Ckt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SdkPostWebViewRedPointRefresh, this.ZEi), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SdkLoginResult, this.tSi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnGetLoginPlayerInfo, this.aSi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnConfirmServerItem, this.nSi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CloseView, this.$Oe), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.PlayStationJoinSessionEvent, this.V5a), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnPreDownloadAvailableUpdate, this.Veu), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnRefreshSubPackageDownLoadByPriority, this.CNm)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LoginRequestResult, this.Ckt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SdkPostWebViewRedPointRefresh, this.ZEi), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SdkLoginResult, this.tSi), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnGetLoginPlayerInfo, this.aSi), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnConfirmServerItem, this.nSi), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CloseView, this.$Oe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.PlayStationJoinSessionEvent, this.V5a), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnPreDownloadAvailableUpdate, this.Veu), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority, this.CNm)
    }
    OnBeforeShow() {
        ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() && (Log_1.Log.CheckInfo() && Log_1.Log
            .Info("Login", 16, "LoginProcedure-SdkLogin-界面打开检测sdk状态设置表现"), this.tSi())
    }
    OnAfterShow() {
        PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn && (this.Snv = !0), this.wml(), CloudGameManager_1
            .CloudGameManager.IsCloudGame && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 16,
                    "LoginProcedure-SdkLoginNew-云游戏登录"), CloudGameManagerLauncher_1.CloudGameManagerLauncher
                .IsPreLaunch) && (this.Snv = !0, ControllerHolder_1.ControllerHolder.LoginController.OnSdkLogin(
                CloudGameManager_1.CloudGameManager.GetCloudGameLoginInfo()), this.qMi(!1)), this.Ws1
            ?.RefreshDot(), this.wnv()
    }
    async wml() {
        if (PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 16, "LoginProcedure-SdkLoginNew-SDK登录");
            try {
                "-1" === ModelManager_1.ModelManager.LoginModel.ThirdGameAutoLoginId ? await ControllerHolder_1
                    .ControllerHolder.LoginController.SdkLoginNew() : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                            "Login", 5, "PS5 PlaySession 直接启动 - 模拟点击登录按钮1"), 0 === await ControllerHolder_1
                        .ControllerHolder.LoginController.SdkLoginNew() && this.qMi(!1))
            } finally {
                this.Snv && (this.Snv = !1, this.wnv())
            }
        }
    }
    async DA0() {
        return !ControllerHolder_1.ControllerHolder.KuroSdkController.CheckIfSingleServerAfterSelect() || !!
            ModelManager_1.ModelManager.LoginServerModel.GetIfSetOnlyRegion() || new Promise(o => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(502);
                e.FunctionMap.set(2, () => {
                    ControllerHolder_1.ControllerHolder.KuroSdkController.SaveSingleServerRegion(1,
                            ModelManager_1.ModelManager.LoginServerModel
                            .GetCurrentSelectServerRegion(), ModelManager_1.ModelManager.LoginModel
                            .GetLoginUid(), ModelManager_1.ModelManager.LoginModel
                            .GetLoginUserName(), ModelManager_1.ModelManager.LoginModel
                            .GetLoginToken())
                        .then(e => {
                            o(e)
                        })
                }), e.FunctionMap.set(1, () => {
                    o(!1)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            })
    }
    async qMi(o) {
        if (this.VEi)
            if (ModelManager_1.ModelManager.LoginModel.IsSdkLoggingIn()) Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Login", 16, "LoginProcedure-点击登录按钮-重复点击SDK登录");
            else {
                if (ModelManager_1.ModelManager.LoginModel.IsSdkLogout()) {
                    if (ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk())
                    return ControllerHolder_1.ControllerHolder.LoginController.LogLoginProcessLink(
                            LoginDefine_1.ELoginStatus.SDKLoginBefore), this.Snv = !0, this.wnv(),
                        void ControllerHolder_1.ControllerHolder.LoginController.OpenSdkLoginView();
                    if (PlatformSdkManagerNew_1.PlatformSdkManagerNew.IsSdkOn) return ControllerHolder_1
                        .ControllerHolder.LoginController.LogLoginProcessLink(LoginDefine_1.ELoginStatus
                            .SDKLoginBefore), this.Snv = !0, this.wnv(), void ControllerHolder_1
                        .ControllerHolder.LoginController.SdkLoginNew()
                }
                if (ModelManager_1.ModelManager.LoginModel.IsLoginStatus(LoginDefine_1.ELoginStatus.Init)) {
                    this.Mnv = !0, this.wnv();
                    let e = !1;
                    try {
                        e = await this.DA0()
                    } finally {
                        this.Mnv = !1, this.wnv()
                    }
                    e ? (Stats_1.Stat.CreateInstantStat("LoginProcedure.ClickLoginButton"), Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("Login", 16, "LoginProcedure-点击登录按钮"), o &&
                            UiInteractLogReport_1.UiInteractLogReport.ReportSpaceKeyInteract(1), this.Tnv = !0,
                            this.wnv(), PakKeyUpdate_1.PakKeyUpdate.CheckPakKey(() => {
                                VideoResUpdate_1.VideoResUpdate.GetIsSeparateVideo() ? PakKeyUpdate_1
                                    .PakKeyUpdate.CheckVideoPakKey(() => {
                                        KuroSdkReport_1.KuroSdkReport.Report(new KuroSdkReport_1
                                                .SdkReportClickEnterGame(void 0)), HotPatchLogReport_1
                                            .HotPatchLogReport.ReportLogin(HotPatchLogReport_1
                                                .LoginLogEventDefine.EnterGame, "enter_game_start"),
                                            ControllerHolder_1.ControllerHolder.LoginController.GetHttp(
                                                !1, !1), HotPatchLogReport_1.HotPatchLoginReport.Report(
                                                HotPatchLogReport_1.HotPatchLoginReport
                                                .CreateHotPatchLog("character_login", "success",
                                                    "character_login", ModelManager_1.ModelManager
                                                    .LoginModel.GetSdkLoginConfig()
                                                    ?.Uid, ModelManager_1.ModelManager.PlayerInfoModel
                                                    .GetId()
                                                    ?.toString()))
                                    }, () => {
                                        this.Tnv = !1, this.wnv();
                                        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(33),
                                            o = ConfigManager_1.ConfigManager.TextConfig.GetTextById(
                                                "NoNetwork");
                                        e.SetTextArgs(o), ControllerHolder_1.ControllerHolder
                                            .ConfirmBoxController.ShowConfirmBoxNew(e)
                                    })
                                    .catch(e => {}) : (KuroSdkReport_1.KuroSdkReport.Report(
                                            new KuroSdkReport_1.SdkReportClickEnterGame(void 0)),
                                        HotPatchLogReport_1.HotPatchLogReport.ReportLogin(
                                            HotPatchLogReport_1.LoginLogEventDefine.EnterGame,
                                            "enter_game_start"), ControllerHolder_1.ControllerHolder
                                        .LoginController.GetHttp(!1, !1), HotPatchLogReport_1
                                        .HotPatchLoginReport.Report(HotPatchLogReport_1.HotPatchLoginReport
                                            .CreateHotPatchLog("character_login", "success",
                                                "character_login", ModelManager_1.ModelManager.LoginModel
                                                .GetSdkLoginConfig()
                                                ?.Uid, ModelManager_1.ModelManager.PlayerInfoModel.GetId()
                                                ?.toString())))
                            }, () => {
                                this.Tnv = !1, this.wnv();
                                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(33),
                                    o = ConfigManager_1.ConfigManager.TextConfig.GetTextById("NoNetwork");
                                e.SetTextArgs(o), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                                    .ShowConfirmBoxNew(e)
                            })
                            .catch(e => {})) : ControllerHolder_1.ControllerHolder.GenericPromptController
                        .ShowPromptByCode("BindAccountWithRegionFailed")
                } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 16, "LoginProcedure-点击登录按钮-重复点击")
            }
        else ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("AgreementTips")
    }
    async XOf() {
        if (ResourceUpdateManager_1.ResourceDiffUpdaterManager.IsGrayBoxHit()) {
            this.Inv = !0, this.wnv();
            try {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 5, "SdkLogin登录成功-获取HTTP"),
                    await ControllerHolder_1.ControllerHolder.LoginController.GetSubPackageHttp(),
                    HotFixManager_1.HotFixManager.LaunchSubPackageHttpData = ControllerHolder_1.ControllerHolder
                    .LoginController.GameSubPackageHttpData, ResourceUpdateManager_1.ResourceDiffUpdaterManager
                    .UpdatePlayerInfoFromHttpData(ControllerHolder_1.ControllerHolder.LoginController
                        .GameSubPackageHttpData, ControllerHolder_1.ControllerHolder.LoginController
                        .GameSubPackageHttpData?.UserId.toString()), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Login", 5, "SdkLogin登录成功-创建下载器"), await ModelManager_1.ModelManager
                    .SubPackageDownLoadModel.InitGameCoreUpdater()
            } finally {
                this.Inv = !1, this.wnv()
            }
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 5, "SdkLogin登录成功-分包灰度未命中")
    }
    Krc() {
        this.IsShow && this.UiViewSequence.PlaySequence("Show"), ControllerHolder_1.ControllerHolder
            .KuroSdkController.ShowExternalLogin(), ControllerHolder_1.ControllerHolder.LoginController
            .IsGlobalSdkLoginMode() ? (ModelManager_1.ModelManager.LoginServerModel.InitSuggestData(
                    ModelManager_1.ModelManager.LoginModel.GetSdkLoginConfig()
                    ?.Uid ?? "", e => {
                        ModelManager_1.ModelManager.LoginModel.SetServerName(e.name), ModelManager_1
                            .ModelManager.LoginModel.SetServerId(e.id)
                    }), this.fSi() && (UiManager_1.UiManager.OpenView("LoginServerView"), ModelManager_1
                    .ModelManager.LoginModel.ThirdGameAutoLoginId = "-1"), this.GetButton(14)
                .RootUIComp.SetUIActive(!0), this.sSi()) : this.GetButton(14)
            .RootUIComp.SetUIActive(!1), "-1" !== ModelManager_1.ModelManager.LoginModel.ThirdGameAutoLoginId &&
            (Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 5, "PS5 PlaySession 直接启动 - 模拟点击登录按钮2"), this.qMi(!
                1))
    }
    YOf() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 5, "SdkLogin登录成功-最后刷新登录成功表现"), this.GetItem(22)
            .SetUIActive(!1), this.GetItem(18)
            .SetUIActive(!0), this.GetButton(4)
            .RootUIComp.SetUIActive(!ControllerHolder_1.ControllerHolder.LoginController
        .IsGlobalSdkLoginMode()), this.GetButton(0)
            .RootUIComp.SetUIActive(!0), this.GetButton(2)
            .SetSelfInteractive(!0), this.GetButton(1)
            .SetSelfInteractive(!0), this.GetButton(2)
            .RootUIComp.SetAlpha(1), this.GetButton(1)
            .RootUIComp.SetAlpha(1), this.GetButton(14)
            .RootUIComp.SetUIActive(ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode()),
            this.wnv()
    }
    gDg() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Login", 5, "LoginOfficialView-DisableDownLoadAbout"), this
            .GetItem(18)
            .SetUIActive(!1), this.GetButton(0)
            .RootUIComp.SetUIActive(!1), this.GetButton(2)
            .SetSelfInteractive(!1), this.GetButton(1)
            .SetSelfInteractive(!1), this.GetButton(14)
            .RootUIComp.SetUIActive(!1), this.wnv()
    }
    fSi() {
        var e = ModelManager_1.ModelManager.LoginServerModel,
            o = ModelManager_1.ModelManager.LoginModel;
        return !(!ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode() || !e.IsFirstLogin(
            o.GetSdkLoginConfig()
            ?.Uid ?? ""))
    }
    GetLoginSequenceName(e) {
        return e === LoginDefine_1.ELoginSex.Boy ? "LevelSequence_LoginMale" : "LevelSequence_LoginFemale"
    }
    mSi() {
        this.GetButton(8)
            .RootUIComp.SetUIActive(!ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode())
    }
    cSi() {
        this.GetButton(4)
            .RootUIComp.SetUIActive(!ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode())
    }
    dSi() {
        this.GetItem(16)
            .SetUIActive(!ControllerHolder_1.ControllerHolder.LoginController.IsGlobalSdkLoginMode())
    }
    CSi() {
        this.GetText(9)
            .SetText(BaseConfigController_1.BaseConfigController.GetVersionString())
    }
    gSi() {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetLogoPathByLanguage("LoginLogo");
        this.SetTextureByPath(e, this.GetTexture(17))
    }
    sSi() {
        var e = ModelManager_1.ModelManager.LoginServerModel.GetCurrentSelectServerName();
        this.GetText(15)
            .SetText(e)
    }
    eSi() {}
    pSi() {
        this.GetButton(11)
            .RootUIComp.SetUIActive(ControllerHolder_1.ControllerHolder.LoginController.IsSdkLoginMode() &&
                ModelManager_1.ModelManager.LoginModel.IsSdkLoggedIn())
    }
    iSi(e) {
        var o = this.GetButton(2),
            i = this.GetButton(3),
            r = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTip() ||
            BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip();
        ControllerHolder_1.ControllerHolder.LoginController.IsSdkLoginMode() ? (o.RootUIComp.SetUIActive(e && !
                    CloudGameManager_1.CloudGameManager.IsCloudGame && !r), i.RootUIComp.SetUIActive(!e), e ||
                this.GetItem(18)
                .SetUIActive(e)) : (o.RootUIComp.SetUIActive(!CloudGameManager_1.CloudGameManager.IsCloudGame &&
                !r), i.RootUIComp.SetUIActive(!1)), !e && ControllerHolder_1.ControllerHolder.LoginController
            .IsGlobalSdkLoginMode() && this.GetButton(14)
            .RootUIComp.SetUIActive(!1), this.xfa(e), this.RefreshQRCodeLoginBtn(e), this.pSi(), this.Ws1
            ?.Refresh(e), this.jeu = e, this.wnv()
    }
}
exports.LoginOfficialView = LoginOfficialView;
//# sourceMappingURL=LoginOfficialView.js.map
