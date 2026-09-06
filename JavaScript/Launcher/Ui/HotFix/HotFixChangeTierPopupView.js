"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotFixChangeTierPopupView = void 0;
const VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate");
ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherLog_1 = require("../../Util/LauncherLog");
HotFixManager_1 = require("./HotFixManager");
HotFixPopupUiView_1 = require("./HotFixPopupUiView");
class HotFixChangeTierPopupView extends HotFixPopupUiView_1.HotFixPopupUiView
{
    constructor()
    {
        super(...arguments);
        this.SetDownLoadActiveCallBack = void 0;
        this.OvS = !1
    }
    ShowChangeTier(e, i, t)
    {
        if (!this.OvS)
        {
            this.OvS = !0;
            try
            {
                this.qvS(e, i, t)
            }
            catch (e)
            {
                e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("切档弹窗计算/刷新异常，返回下载界面", e) : LauncherLog_1.LauncherLog.Error("切档弹窗计算/刷新异常，返回下载界面", ["error", String(e)]);
                this.tHy()
            }
            finally
            {
                this.OvS = !1
            }
        }
    }
    qvS(e, i, t)
    {
        var r = HotFixManager_1.HotFixManager.GetResourceQualityTierName(i);
        a = HotFixManager_1.HotFixManager.GetResourceQualityTierName(t);
        o = HotFixManager_1.HotFixManager.GetResourceQualityTierInstalledSize(i);
        e = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetResSize(e, t);
        s = VideoResUpdate_1.VideoResUpdate.GetFreeSpace() + o;
        this.SetConfirmationTitle("HotFixTipsTitle");
        this.SetConfirmationCloseButtonActive(!0);
        this.SetConfirmationCloseButtonCallBack(() =>
        {
            this.tHy()
        }), s < e ? (s = HotFixManager_1.HotFixManager.ByteToGbNumber(e - s); this.SetConfirmationContent("ResourceQualityTier_ChangeTierSpaceTips", r, a, s); this.SetConfirmationLeftButtonActive(!1); this.SetConfirmationRightButtonActive(!1); this.SetConfirmationMiddleButtonActive(!0); this.SetConfirmationMiddleButtonText("ConfirmText"); this.SetConfirmationMiddleButtonCallBack(() =>
        {
            this.tHy()
        })) : (s = HotFixManager_1.HotFixManager.ByteToGbNumber(o); o = HotFixManager_1.HotFixManager.ByteToGbNumber(e); this.SetConfirmationContent("ResourceQualityTier_ChangeTierSpaceTips2", r, a, s, o); this.SetConfirmationMiddleButtonActive(!1); this.SetConfirmationLeftButtonActive(!0); this.SetConfirmationRightButtonActive(!0); this.SetConfirmationLeftButtonText("HotFixCancel"); this.SetConfirmationRightButtonText("ConfirmText"); this.SetConfirmationLeftButtonCallBack(() =>
        {
            this.tHy()
        }); this.SetConfirmationRightButtonCallBack(() =>
        {
            LauncherLog_1.LauncherLog.Info("HotFixChangeTierPopupView-确定切换档位", ["oldTier", i], ["newTier", t]);
            this.SetActive(!1), HotFixManager_1.HotFixManager.ApplyTierChangeHandler?.(i, t)
        }));
        this.SetActive(!0)
    }
    tHy()
    {
        this.SetActive(!1);
        this.SetDownLoadActiveCallBack?.(!0)
    }
}
exports.HotFixChangeTierPopupView = HotFixChangeTierPopupView;
//# sourceMappingURL=HotFixChangeTierPopupView.js.map
