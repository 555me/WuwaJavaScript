"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoSaveView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Platform_1 = require("../../../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ScreenShotManager_1 = require("../../ScreenShot/ScreenShotManager"),
    PhotographController_1 = require("../PhotographController"),
    PhotographDefine_1 = require("../PhotographDefine"),
    PhotoSaveMarkItem_1 = require("./PhotoSaveMarkItem");
class FightPhotoSaveView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.KWi = "", this.p5_ = !1, this.IAr = 0, this.TAr = 0, this.LAr = void 0, this
            .f5_ = 0, this.g5_ = 0, this.C5_ = void 0, this.QWi = void 0, this.ZWi = () => {
                var e;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 71, "点击保存截图按钮"), ControllerHolder_1
                    .ControllerHolder.KuroSdkController.CheckPhotoPermission() ? this.zWi(!1, this.eKi, this
                        .DAr, this.MJl) : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(169))
                        .FunctionMap.set(1, this.tKi), e.FunctionMap.set(2, () => {
                            PhotographController_1.PhotographController.CouldRequestPhotoPermission() ? (
                                    LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1
                                        .ELocalStorageGlobalKey.RequestPhotoPermissionMinTime, TimeUtil_1
                                        .TimeUtil.GetServerTime() + CommonParamById_1.configCommonParamById
                                        .GetIntConfig("PermissionRequestsTimeId")), ControllerHolder_1
                                    .ControllerHolder.KuroSdkController.RequestPhotoPermission(this.iKi)) :
                                this.tKi()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.eKi = (e, t, i) => {
                switch (this.LAr ? this.p5_ && (this.LAr = this.C5_, this.IAr = this.f5_, this.TAr = this.g5_) :
                    (this.IAr = e, this.TAr = t, this.LAr = i), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "FightPhotograph", 71, "截图完成，截图结果进行保存", ["width", e], ["height", t], ["ColorSize", i
                            ?.Num()
                        ]), Info_1.Info.PlatformType) {
                    case 2:
                        var r = (0, puerts_1.$ref)(void 0),
                            r = (UE.KuroGameScreenshotBPLibrary.ConvertColorsToBitmap(this.IAr, this.TAr, this
                                .LAr, r), (0, puerts_1.$unref)(r));
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 71, "截图保存至Android相册", [
                                "bitmapSize", r?.Num()
                            ]), UE.KuroGameScreenshotBPLibrary.SaveColorArrayToAndroidAlbum(this.IAr, this.TAr,
                                r), ControllerHolder_1.ControllerHolder.GenericPromptController
                            .ShowPromptByCode("SaveGalleryPathTips");
                        break;
                    case 1:
                        if (!UE.KuroGameScreenshotBPLibrary.IsPhotoLibraryAuthorized()) return Log_1.Log
                            .CheckInfo() && Log_1.Log.Info("FightPhotograph", 71,
                                "没有获得IOS相册权限，请求权限，请求完成后再次尝试截图"), void ScreenShotManager_1.ScreenShotManager
                            .RequestIOSPhotoLibraryAuthorization();
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 71, "截图保存IOS相册", ["colors",
                                this.LAr?.Num()
                            ]), UE.KuroGameScreenshotBPLibrary.SaveColorArrayToIosAlbum(this.IAr, this.TAr, this
                                .LAr), ControllerHolder_1.ControllerHolder.GenericPromptController
                            .ShowPromptByCode("SaveGalleryPathTips");
                        break;
                    case 8:
                        break;
                    default:
                        r = this.EJl(), r = (this.KWi = this.fKi(r), UE.BlueprintPathsLibrary.ProjectUserDir()),
                            r = r + this.KWi;
                        UE.KuroGameScreenshotBPLibrary.SaveScreenshot(r, this.IAr, this.TAr, this.LAr), Log_1
                            .Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 71, "截图保存至游戏安装文件夹", ["path",
                                this.KWi
                            ]), Platform_1.Platform.IsCloudGame() || ControllerHolder_1.ControllerHolder
                            .GenericPromptController.ShowPromptByCode("SavePathTips", this.KWi)
                }
                this.oKi()
            }, this.DAr = e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 71, "允许权限后重新截图", ["isGranted", e], [
                        "width", this.IAr
                    ], ["height", this.TAr], ["colorsSize", this.LAr?.Num()]), !e || this.IAr <= 0 || this
                    .TAr <= 0 || !this.LAr || (UE.KuroGameScreenshotBPLibrary.SaveColorArrayToIosAlbum(this.IAr,
                            this.TAr, this.LAr), ControllerHolder_1.ControllerHolder.GenericPromptController
                        .ShowPromptByCode("SaveGalleryPathTips")), this.oKi()
            }, this.tKi = () => {
                switch (Info_1.Info.PlatformType) {
                    case 2:
                        ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                            "Privilege_album_Android");
                        break;
                    case 1:
                        ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                            "Privilege_album_IOS")
                }
            }, this.MJl = e => {
                var t;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("FightPhotograph", 71, "PS Test OnPhotoCompressed"),
                    8 === Info_1.Info.PlatformType && (t = this.EJl(), UE.GameplayStatics
                        .ExportPngPhotoFromData(e, t))
            }, this.iKi = e => {
                e ? this.zWi(!1, this.eKi, this.DAr) : this.tKi()
            }, this.nKi = e => {
                LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
                    .PhotoAndShareShowPlayerName, e), this.p5_ = e, this.QWi?.SetUiActive(e)
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIExtendToggle],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UITexture],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.AMo],
            [2, this.ZWi],
            [1, this.nKi]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            e = (this.QWi = new PhotoSaveMarkItem_1.PhotoSaveMarkItem, e.push(this.QWi
                    .CreateThenShowByActorAsync(this.GetItem(5)
                        .GetOwner())), await Promise.all(e), this.p5_ = LocalStorage_1.LocalStorage.GetGlobal(
                    LocalStorageDefine_1.ELocalStorageGlobalKey.PhotoAndShareShowPlayerName, !0), this.p5_ ? 1 :
                0);
        this.GetExtendToggle(1)
            ?.SetToggleState(e), this.uKi(), this.GetText(8)
            ?.SetUIActive(ControllerHolder_1.ControllerHolder.PhotographController.IsSatisfyAllConditions()), UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetSceneColorShotNow()
    }
    uKi() {
        var e = this.GetItem(3),
            t = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World),
            i = UE.WidgetLayoutLibrary.GetViewportScale(GlobalData_1.GlobalData.World);
        e.SetWidth(t.X / (i * PhotographDefine_1.SCREEN_SHOT_TEXTURE_SCALE)), e.SetHeight(t.Y / (i *
            PhotographDefine_1.SCREEN_SHOT_TEXTURE_SCALE))
    }
    OnAfterShow() {
        this.dXd()
    }
    async dXd() {
        this.D4_(!0), this.v5_(!0), await this.mXd(), await this.fXd(!0), this.v5_(!1), await this.mXd(),
            await this.fXd(!1), this.D4_(!1), this.UiViewSequence?.PlaySequence("ScreenShot", !0)
    }
    D4_(e) {
        var t = this.GetItem(3),
            i = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World),
            r = UE.WidgetLayoutLibrary.GetViewportScale(GlobalData_1.GlobalData.World);
        e ? (t.SetWidth(i.X / r), t.SetHeight(i.Y / r), this.dzd(!0), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1)) : (t.SetWidth(i.X / (r *
            PhotographDefine_1.SCREEN_SHOT_TEXTURE_SCALE)), t.SetHeight(i.Y / (r * PhotographDefine_1
            .SCREEN_SHOT_TEXTURE_SCALE)), this.dzd(!1), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnPreparePhotoScreenShot, !0))
    }
    dzd(e) {
        this.GetTexture(9)
            ?.SetUIActive(!e), this.GetItem(10)
            ?.SetUIActive(!e), this.GetItem(11)
            ?.SetUIActive(!e)
    }
    async Q4m() {
        UiLayer_1.UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Float, !1, "ScreenShot"), UiLayer_1
            .UiLayer.SetLayerRenderable(UiLayerType_1.ELayerType.Pop, !1, "ScreenShot"), UiLayer_1.UiLayer
            .SetLayerRenderable(UiLayerType_1.ELayerType.Normal, !1, "ScreenShot"), await this.mXd(), await this
            .mXd();
        var e = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        ControllerHolder_1.ControllerHolder.PhotographController.TrySaveFightPhotoFromBuffer(0, 0, e.X, e.Y),
            ControllerHolder_1.ControllerHolder.PhotographController.FightPhotoLogReport(), UiLayer_1.UiLayer
            .SetLayerRenderable(UiLayerType_1.ELayerType.Float, !0, "ScreenShot"), UiLayer_1.UiLayer
            .SetLayerRenderable(UiLayerType_1.ELayerType.Pop, !0, "ScreenShot"), UiLayer_1.UiLayer
            .SetLayerRenderable(UiLayerType_1.ELayerType.Normal, !0, "ScreenShot")
    }
    B4_(e, r) {
        var t = this.gKi();
        const o = this.p5_ && e || !this.p5_ && !e;
        Info_1.Info.IsPs5Platform() ? (o && this.Q4m(), r()) : (e = ScreenShotManager_1.ScreenShotManager
            .PrepareTakeScreenshot("", t[0], t[1], t[2], t[3], !1)) && (e.OnTakeScreenshotCapturedDelegate
            .Clear(), e.OnTakeScreenshotCapturedDelegate.Add((e, t, i) => {
                o ? (this.LAr = i, this.IAr = e, this.TAr = t, ControllerHolder_1.ControllerHolder
                    .PhotographController.TrySaveFightPhoto(e, t, i), ControllerHolder_1
                    .ControllerHolder.PhotographController.FightPhotoLogReport()) : (this.C5_ = i,
                    this.f5_ = e, this.g5_ = t), r()
            }), e.TakeScreenshot())
    }
    gKi() {
        var e = this.GetItem(6),
            t = this.GetItem(7),
            e = e.GetPositionInViewPort(!0),
            t = t.GetPositionInViewPort(!0),
            i = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        let r = e.X < 0 ? 0 : e.X,
            o = e.Y < 0 ? 0 : e.Y,
            h = (t.X < i.X ? t : i)
            .X,
            a = (t.Y < i.Y ? t : i)
            .Y;
        return r > h && (Log_1.Log.CheckError() && Log_1.Log.Error("Photograph", 71, "截图时最小X值大于最大X值"), [r,
            h] = [h, r]), o > a && (Log_1.Log.CheckError() && Log_1.Log.Error("Photograph", 71,
            "截图时最小Y值大于最大Y值"), [o, a] = [a, o]), [r, o, h, a]
    }
    v5_(e) {
        e ? this.QWi?.SetUiActive(!this.p5_) : this.QWi?.SetUiActive(this.p5_)
    }
    zWi(e, t, i, r) {
        var o = this.EJl(),
            h = this.gKi(),
            o = (this.KWi = this.fKi(o), UE.BlueprintPathsLibrary.ProjectUserDir()),
            o = o + this.KWi,
            o = ScreenShotManager_1.ScreenShotManager.PrepareTakeScreenshot(o, h[0], h[1], h[2], h[3], e);
        o && (o.OnTakeScreenshotCapturedDelegate.Add(t), i && o.OnIOSPhotoLibraryAuthorizationCompletedDelegate
            .Add(i), r && o.OnTakeScreenshotCompressedDelegate.Add(r), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("FightPhotograph", 71, "开始截图", ["isSaveFile", e]), o.TakeScreenshot())
    }
    EJl() {
        var e = TimeUtil_1.TimeUtil.GetServerTime();
        return TimeUtil_1.TimeUtil.DateFormatString2(e) + ".png"
    }
    fKi(e) {
        return "" + ModelManager_1.ModelManager.PhotographModel.SavePath + e
    }
    oKi() {
        this.CloseMe()
    }
    async mXd() {
        return new Promise(e => {
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                e()
            })
        })
    }
    async fXd(t) {
        return new Promise(e => {
            this.B4_(t, e)
        })
    }
}
exports.FightPhotoSaveView = FightPhotoSaveView;
//# sourceMappingURL=FightPhotoSaveView.js.map
