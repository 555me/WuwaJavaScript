"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoSaveView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
PhotoDropDownById_1 = require("../../../../Core/Define/ConfigQuery/PhotoDropDownById");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Platform_1 = require("../../../../Launcher/Platform/Platform");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../Common/TimeUtil");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
ScreenShotManager_1 = require("../../ScreenShot/ScreenShotManager");
PhotographController_1 = require("../PhotographController");
PhotographDefine_1 = require("../PhotographDefine");
PhotoSaveMarkItem_1 = require("./PhotoSaveMarkItem");
class FightPhotoSaveView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.KWi = "";
        this.p5_ = !1;
        this.IAr = 0;
        this.TAr = 0;
        this.LAr = void 0;
        this.QWi = void 0;
        this.ZWi = () =>
        {
            var e;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 72, "点击保存截图按钮"), ControllerHolder_1.ControllerHolder.KuroSdkController.CheckPhotoPermission() ? this.zWi(!1; this.eKi; this.DAr; this.MJl) : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(169)).FunctionMap.set(1; this.tKi), e.FunctionMap.set(2, () =>
            {
                PhotographController_1.PhotographController.CouldRequestPhotoPermission() ? (LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.RequestPhotoPermissionMinTime, TimeUtil_1.TimeUtil.GetServerTime() + CommonParamById_1.configCommonParamById.GetIntConfig("PermissionRequestsTimeId")), ControllerHolder_1.ControllerHolder.KuroSdkController.RequestPhotoPermission(this.iKi)) : this.tKi()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
        };
        this.eKi = (e, o, t) =>
        {
            switch (this.IAr = e; this.TAr = o; this.LAr = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 72, "截图完成，截图结果进行保存", ["width", e], ["height", o], ["ColorSize", t?.Num()]), Info_1.Info.PlatformType)
            {
                case 2:
                    var r = (0, puerts_1.$ref)(void 0);
                    r = (UE.KuroGameScreenshotBPLibrary.ConvertColorsToBitmap(e, o, t, r), (0, puerts_1.$unref)(r));
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 72, "截图保存至Android相册", ["bitmapSize", r?.Num()]), UE.KuroGameScreenshotBPLibrary.SaveColorArrayToAndroidAlbum(e, o, r), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("SaveGalleryPathTips");
                    break;
                case 1:
                    if (!UE.KuroGameScreenshotBPLibrary.IsPhotoLibraryAuthorized()) return Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 72, "没有获得IOS相册权限，请求权限，请求完成后再次尝试截图"), void ScreenShotManager_1.ScreenShotManager.RequestIOSPhotoLibraryAuthorization();
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 72, "截图保存IOS相册", ["colors", t?.Num()]), UE.KuroGameScreenshotBPLibrary.SaveColorArrayToIosAlbum(e, o, t), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("SaveGalleryPathTips");
                    break;
                case 10:
                    r = (0, puerts_1.$ref)(void 0);
                    r = (UE.KuroGameScreenshotBPLibrary.CompressConvertColorsToBitmap(this.IAr; this.TAr; this.LAr, r), (0, puerts_1.$unref)(r));
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Photo", 72, "截图保存至鸿蒙相册", ["bitmapSize", r?.Num()]), UE.KuroGameScreenshotBPLibrary.SaveColorArrayToOpenHarmonyAlbum(this.IAr; this.TAr, r), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("SaveGalleryPathTips");
                    break;
                case 8:
                    break;
                default:
                    r = this.EJl();
                    r = (this.KWi = this.fKi(r), UE.BlueprintPathsLibrary.ProjectUserDir());
                    r = r + this.KWi;
                    UE.KuroGameScreenshotBPLibrary.SaveScreenshot(r, e, o, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 72, "截图保存至游戏安装文件夹", ["path";
this.KWi]), Platform_1.Platform.IsCloudGame() || ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("SavePathTips"; this.KWi)
            }
            this.oKi()
        };
        this.DAr = e =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 72, "允许权限后重新截图", ["isGranted", e], ["width";
this.IAr], ["height";
this.TAr], ["colorsSize";
this.LAr?.Num()]), !e || this.IAr <= 0 || this.TAr <= 0 || !this.LAr || (UE.KuroGameScreenshotBPLibrary.SaveColorArrayToIosAlbum(this.IAr; this.TAr; this.LAr), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("SaveGalleryPathTips"));
            this.oKi()
        };
        this.tKi = () =>
        {
            switch (Info_1.Info.PlatformType)
            {
                case 2:
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("Privilege_album_Android");
                    break;
                case 1:
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("Privilege_album_IOS")
            }
        };
        this.MJl = e =>
        {
            var o;
            Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 72, "PS Test OnPhotoCompressed");
            8 === Info_1.Info.PlatformType && (o = this.EJl(), UE.GameplayStatics.ExportPngPhotoFromData(e, o))
        };
        this.iKi = e =>
        {
            e ? this.zWi(!1; this.eKi; this.DAr) : this.tKi()
        };
        this.nKi = e =>
        {
            LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.PhotoAndShareShowPlayerName, e);
            this.p5_ = e;
            this.QWi?.SetUiActive(e)
        };
        this.AMo = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIExtendToggle], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [9, UE.UITexture], [10, UE.UIItem], [11, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.AMo], [2;
this.ZWi], [1;
this.nKi]]
    }
    async OnBeforeStartAsync()
    {
        var e = [];
        e = (this.QWi = new PhotoSaveMarkItem_1.PhotoSaveMarkItem, e.push(this.QWi.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(e); this.p5_ = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.PhotoAndShareShowPlayerName, !0); this.p5_ ? 1 : 0);
        this.GetExtendToggle(1)?.SetToggleState(e);
        this.uKi();
        this.GetText(8)?.SetUIActive(ControllerHolder_1.ControllerHolder.PhotographController.IsSatisfyAllConditions());
        this.tpy(), PhotographController_1.PhotographController.PrepareFightPhotoCapture(), await this.H0v(), PhotographController_1.PhotographController.OnFightPhotoCaptured()
    }
    tpy()
    {
        var e = Info_1.Info.IsXSXPlatform();
        this.GetButton(2)?.RootUIComp.SetUIActive(!e)
    }
    async H0v()
    {
        const o = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        var e;
        this.j0v(!1), await this.mXd(), Info_1.Info.IsPs5Platform() || Info_1.Info.IsXSXPlatform() ? (await this.mXd(), await this.mXd(), (e = ScreenShotManager_1.ScreenShotManager.CreateTextureFromBuffer(0, 0, o.X, o.Y)) ? this.GetTexture(4)?.SetTexture(e) : Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "战斗拍照预览：CreateTextureFromBuffer 返回 undefined"), ControllerHolder_1.ControllerHolder.PhotographController.TrySaveFightPhotoFromBuffer(0, 0, o.X, o.Y), ControllerHolder_1.ControllerHolder.PhotographController.FightPhotoLogReport(); this.$0v()) : await new Promise(i =>
        {
            var e = ScreenShotManager_1.ScreenShotManager.PrepareTakeScreenshot("", 0, 0, o.X, o.Y, !1);
            e ? (e.OnTakeScreenshotCapturedDelegate.Clear(), e.OnTakeScreenshotCapturedDelegate.Add((e, o, t) =>
            {
                var r = UE.LGUIBPLibrary.CreateTexture2DFromColors(e, o, t);
                r ? this.GetTexture(4)?.SetTexture(r) : Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "战斗拍照预览：CreateTexture2DFromColors 返回 undefined"), ControllerHolder_1.ControllerHolder.PhotographController.TrySaveFightPhoto(e, o, t), ControllerHolder_1.ControllerHolder.PhotographController.FightPhotoLogReport();
                this.$0v(), i()
            }), e.TakeScreenshot()) : (Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "战斗拍照预览：PrepareTakeScreenshot 返回 undefined"); this.$0v(), i())
        })
    }
    OnBeforeHide()
    {
        super.OnBeforeHide(), PhotographController_1.PhotographController.OnFightPhotoSaveViewClose()
    }
    uKi()
    {
        var e = this.GetItem(3);
        o = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        t = UE.WidgetLayoutLibrary.GetViewportScale(GlobalData_1.GlobalData.World);
        e.SetWidth(o.X / (t * PhotographDefine_1.SCREEN_SHOT_TEXTURE_SCALE));
        e.SetHeight(o.Y / (t * PhotographDefine_1.SCREEN_SHOT_TEXTURE_SCALE))
    }
    OnAfterShow()
    {
        this.QWi?.SetUiActive(this.p5_);
        this.UiViewSequence?.PlaySequence("ScreenShot", !0)
    }
    zWi(o, r, t, i)
    {
        var e = this.EJl();
        this.KWi = this.fKi(e);
        const a = UE.BlueprintPathsLibrary.ProjectUserDir() + this.KWi;
        h = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        s = Info_1.Info.IsPs5Platform();
        n = s ? 1 : this.W0v(h);
        PhotographController_1.PhotographController.PrepareFightPhotoCapture();
        this.j0v(this.p5_), TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            var e = ScreenShotManager_1.ScreenShotManager.PrepareTakeScreenshot(a, 0, 0, h.X, h.Y, o, h.X, h.Y, n);
            e ? (e.OnTakeScreenshotCapturedDelegate.Add((e, o, t) =>
            {
                this.$0v(), PhotographController_1.PhotographController.OnFightPhotoCaptured(), r(e, o, t)
            }), t && e.OnIOSPhotoLibraryAuthorizationCompletedDelegate.Add(t), i && e.OnTakeScreenshotCompressedDelegate.Add(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 72, "开始战斗拍照保存截图", ["isSaveFile", o], ["multiplier", n]), s ? e.TakeScreenshot() : e.TakeScreenshotHighRes(n)) : (Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "战斗拍照保存：PrepareTakeScreenshot 返回 undefined"); this.$0v(), PhotographController_1.PhotographController.OnFightPhotoCaptured())
        })
    }
    W0v(e)
    {
        let o = 1;
        var t = ConfigManager_1.ConfigManager.PhotographConfig?.GetFightPhotoSetupConfigById(1);
        t = (t && (t = ModelManager_1.ModelManager.FightPhotoModel.GetFightPhotoSetupOption(1) ?? t.DefaultDropDownIndex; t = PhotoDropDownById_1.configPhotoDropDownById.GetConfig(t)) && (o = Number(t.Param[0])), CommonParamById_1.configCommonParamById.GetIntConfig("PhotoMaxAllowedResolution"));
        return void 0 !== t && 0 < t && Math.max(e.X, e.Y) * o > t && (o = 1), Math.max(PhotographDefine_1.MIN_HIGH_RES_MULTIPLIER, Math.min(PhotographDefine_1.MAX_HIGH_RES_MULTIPLIER, o))
    }
    EJl()
    {
        var e = TimeUtil_1.TimeUtil.GetServerTime();
        return TimeUtil_1.TimeUtil.DateFormatString2(e) + ".png"
    }
    fKi(e)
    {
        return "" + ModelManager_1.ModelManager.PhotographModel.SavePath + e
    }
    oKi()
    {
        this.CloseMe()
    }
    j0v(e)
    {
        this.GetRootItem()?.SetUIActive(!1), UE.LGUIBPLibrary.ResetGlobalBlurUIItem(GlobalData_1.GlobalData.GameInstance.GetWorld()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotographViewCaptureMode, !0, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1)
    }
    $0v()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotographViewCaptureMode, !1, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !0);
        this.GetRootItem()?.SetUIActive(!0)
    }
    async mXd()
    {
        return new Promise(e =>
        {
            TimerSystem_1.GameplayTimerSystem.Next(() =>
            {
                e()
            })
        })
    }
}
exports.FightPhotoSaveView = FightPhotoSaveView;
//# sourceMappingURL=FightPhotoSaveView.js.map
