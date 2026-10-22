"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LauncherLogUploadView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
LauncherLogUpload_1 = require("../../LogUpload/LauncherLogUpload");
LauncherUploadDefine_1 = require("../../LogUpload/LauncherUploadDefine");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherResourceLib_1 = require("../../Util/LauncherResourceLib");
LaunchComponentsAction_1 = require("../LaunchComponentsAction");
HotFixManager_1 = require("./HotFixManager");
ICON_UPLOAD = "/Game/Aki/UI/Module/HotFix/Image/T_UpLoadA.T_UpLoadA";
ICON_UPLOADING = "/Game/Aki/UI/Module/HotFix/Image/T_UpLoadB.T_UpLoadB";
ICON_SUCCESS = "/Game/Aki/UI/Module/HotFix/Image/T_UpLoadC.T_UpLoadC";
class LauncherLogUploadView extends LaunchComponentsAction_1.LaunchComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.cBi = !1;
        this.mBi = 0;
        this.dBi = 0;
        this.nZa = void 0;
        this.pBi = void 0;
        this.ErrorCode = void 0;
        this.AutoStartUpload = !1;
        this.SkM = void 0;
        this.MBi = i =>
        {
            this.AutoStartUpload || (this.cBi = 1 === i)
        };
        this.m2e = () =>
        {
            this.SetActive(!1)
        };
        this.Mke = () =>
        {
            switch (this.SBi)
            {
                case 0:
                    if (!this.cBi) return void LauncherLog_1.LauncherLog.Info("[LauncherLogUpload] Please confirm upload first");
                    this.SBi = 1;
                    this.IBi();
                    break;
                case 1:
                    this.TBi() && (this.SBi = 0; this.DBi(); this.dBi = 0; this.pBi = void 0);
                    break;
                case 2:
                    this.SetActive(!1);
                    break;
                case 3:
                    this.SBi = 1;
                    this.IBi()
            }
        };
        this.MkM = (i, t) =>
        {
            var e;
            1 === this.SBi && (this.pBi = i; 5 === this.pBi || 4 === this.pBi ? this.LBi() : this.dBi === t || 1 !== this.pBi && 2 !== this.pBi || (i = Math.floor(100 * t) + "%", (e = this.GetText(0)) && (e.SetUIActive(!0); 1 === this.pBi ? HotFixManager_1.HotFixManager.SetLocalText(e, "LogUpload_Compressing", i) : HotFixManager_1.HotFixManager.SetLocalText(e, "LogUpload_Uploading", i)); this.EkM?.SetFillAmount(t); this.dBi = t))
        }
    }
    get EkM()
    {
        return this.SkM || (this.SkM = this.GetTexture(2));
        this.SkM
    }
    Ost(i)
    {
        var t = this.GetTexture(5);
        t && (i = LauncherResourceLib_1.LauncherResourceLib.Load(i, UE.Texture)) && t.SetTexture(i)
    }
    OnStart()
    {
        var i = this.GetButton(4);
        i = (i && i.OnClickCallBack.Bind(this.Mke); this.GetButton(3));
        i = (i && i.RootUIComp.SetUIActive(!1); this.GetButton(7));
        i = (i && i.OnClickCallBack.Bind(this.m2e); this.GetExtendToggle(6));
        i && i.OnStateChange.Add(this.MBi);
        this.SBi = 0
    }
    OnShow()
    {
        super.OnShow?.();
        this.AutoStartUpload && (this.cBi = !0; this.DBi(); this.dBi = 0; this.pBi = void 0; this.SBi = 1; this.IBi())
    }
    OnBeforeDestroy()
    {
        this.DBi();
        var i = this.GetButton(4);
        i = (i && i.OnClickCallBack.Unbind(); this.GetButton(3));
        i = (i && i.OnClickCallBack.Unbind(); this.GetButton(7));
        i = (i && i.OnClickCallBack.Unbind(); this.GetExtendToggle(6));
        i && i.OnStateChange.Remove(this.MBi)
    }
    get SBi()
    {
        return this.mBi
    }
    set SBi(i)
    {
        this.mBi = i;
        var t = this.GetExtendToggle(6);
        e = this.GetItem(1);
        s = this.GetText(0);
        switch (this.mBi)
        {
            case 0:
                this.Ost(ICON_UPLOAD), s && s.SetUIActive(!0), t && t.RootUIComp.SetUIActive(!this.AutoStartUpload), e?.SetUIActive(!1);
                break;
            case 1:
                this.Ost(ICON_UPLOADING), s && s.SetUIActive(!0), t && t.RootUIComp.SetUIActive(!1), e?.SetUIActive(!0);
                break;
            case 2:
                this.Ost(ICON_SUCCESS), s && s.SetUIActive(!0), t && t.RootUIComp.SetUIActive(!1), e?.SetUIActive(!1);
                break;
            case 3:
                this.Ost(ICON_UPLOAD), s && s.SetUIActive(!0), t && t.RootUIComp.SetUIActive(!1), e?.SetUIActive(!1)
        }
    }
    IBi()
    {
        this.dBi = 0;
        this.EkM?.SetFillAmount(0);
        this.DBi();
        this.nZa || (this.nZa = (0, puerts_1.toManualReleaseDelegate)(this.MkM));
        var i = {
            Reason: LauncherUploadDefine_1.ELauncherLogUploadReason.Manual
        };
        void 0 !== this.ErrorCode && null !== this.ErrorCode ? (i.Reason = LauncherUploadDefine_1.ELauncherLogUploadReason.ErrorPopupWithCode; i.Info = this.ErrorCode.toString()) : this.AutoStartUpload && (i.Reason = LauncherUploadDefine_1.ELauncherLogUploadReason.ErrorPopup), LauncherLogUpload_1.LauncherLogUpload.SendLog(this.nZa, i)
    }
    TBi()
    {
        return 1 === this.pBi ? (LauncherLog_1.LauncherLog.Info("[LauncherLogUpload] Cannot interrupt during compression"), !1) : !!UE.KuroTencentCOSLibrary.IsSending() && (UE.KuroTencentCOSLibrary.InterruptSending(), LauncherLog_1.LauncherLog.Info("[LauncherLogUpload] Upload interrupted"), !0)
    }
    LBi()
    {
        this.DBi();
        var i = 5 === this.pBi;
        this.SBi = i ? 2 : 3, LauncherLog_1.LauncherLog.Info("[LauncherLogUpload] Upload finished", ["Success", i])
    }
    DBi()
    {
        UE.KuroTencentCOSLibrary.ClearAllProgressCallback();
        this.nZa && ((0, puerts_1.releaseManualReleaseDelegate)(this.MkM); this.nZa = void 0)
    }
}
exports.LauncherLogUploadView = LauncherLogUploadView;
//# sourceMappingURL=LauncherLogUploadView.js.map
