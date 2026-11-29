"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotFixChangeTierPopupView = void 0;
const VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate");
Platform_1 = require("../../Platform/Platform");
ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherPackageStateLib_1 = require("../../Util/LauncherPackageStateLib");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
HotFixManager_1 = require("./HotFixManager");
HotFixPopupUiView_1 = require("./HotFixPopupUiView");
class HotFixChangeTierPopupView extends HotFixPopupUiView_1.HotFixPopupUiView
{
    constructor()
    {
        super(...arguments);
        this.SetDownLoadActiveCallBack = void 0;
        this.L3S = !1
    }
    ShowChangeTier(e, i, t)
    {
        if (!this.L3S)
        {
            this.L3S = !0;
            try
            {
                this.w3S(e, i, t)
            }
            catch (e)
            {
                e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("切档弹窗计算/刷新异常，返回下载界面", e) : LauncherLog_1.LauncherLog.Error("切档弹窗计算/刷新异常，返回下载界面", ["error", String(e)]);
                this.lZy()
            }
            finally
            {
                this.L3S = !1
            }
        }
    }
    w3S(e, i, t)
    {
        var a = HotFixManager_1.HotFixManager.GetResourceQualityTierName(i);
        r = HotFixManager_1.HotFixManager.GetResourceQualityTierName(t);
        o = HotFixManager_1.HotFixManager.GetResourceQualityTierInstalledSize(i);
        s = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetResSize(e, t);
        h = VideoResUpdate_1.VideoResUpdate.GetFreeSpace() + o;
        this.SetConfirmationTitle("HotFixTipsTitle");
        this.SetConfirmationCloseButtonActive(!0);
        this.SetConfirmationCloseButtonCallBack(() =>
        {
            this.lZy()
        }), h < s ? (h = HotFixManager_1.HotFixManager.ByteToGbNumber(s - o); this.SetConfirmationContent("ResourceQualityTier_ChangeTierSpaceTips", a, r, h); this.SetConfirmationLeftButtonActive(!1); this.SetConfirmationRightButtonActive(!1); this.SetConfirmationMiddleButtonActive(!0); this.SetConfirmationMiddleButtonText("ConfirmText"); this.SetConfirmationMiddleButtonCallBack(() =>
        {
            this.lZy()
        })) : (h = HotFixManager_1.HotFixManager.ByteToGbNumber(o); o = HotFixManager_1.HotFixManager.ByteToGbNumber(s); this.SetConfirmationContent("ResourceQualityTier_ChangeTierSpaceTips2", a, r, h, o); this.SetConfirmationMiddleButtonActive(!1); this.SetConfirmationLeftButtonActive(!0); this.SetConfirmationRightButtonActive(!0); this.SetConfirmationLeftButtonText("HotFixCancel"); this.SetConfirmationRightButtonText("ConfirmText"); this.SetConfirmationLeftButtonCallBack(() =>
        {
            this.lZy()
        }); this.SetConfirmationRightButtonCallBack(() =>
        {
            LauncherLog_1.LauncherLog.Info("HotFixChangeTierPopupView-确定切换档位", ["oldTier", i], ["newTier", t]), Platform_1.Platform.IsWindowsOnlyPlatform() && LauncherLog_1.LauncherLog.Error("HotFixChangeTierPopupView-Windows不应在游戏内切换资源档位或包体类型"), LauncherPackageStateLib_1.LauncherPackageStateLib.SetSavedPackageType(t, e), LauncherStorageLib_1.LauncherStorageLib.SetDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.ResourceQualityTier, t);
            this.SetActive(!1), HotFixManager_1.HotFixManager.ApplyTierChangeHandler?.(i, t)
        }));
        this.SetActive(!0)
    }
    lZy()
    {
        this.SetActive(!1);
        this.SetDownLoadActiveCallBack?.(!0)
    }
}
exports.HotFixChangeTierPopupView = HotFixChangeTierPopupView;
//# sourceMappingURL=HotFixChangeTierPopupView.js.map
