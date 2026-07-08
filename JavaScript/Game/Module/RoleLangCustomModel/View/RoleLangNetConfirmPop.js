"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangNetConfirmPop = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ResPackageInfo_1 = require("../../../../Launcher/DiffPatch/Data/ResPackageInfo");
PublicUtil_1 = require("../../../Common/PublicUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
UiManager_1 = require("../../../Ui/UiManager");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
class RoleLangNetConfirmPop extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.CancelBtn = void 0;
        this.ConfirmBtn = void 0;
        this.FromSettingAll = !1;
        this.NoResourceInfo = [];
        this.TotalSize = 0n;
        this.TotalSizeTxt = "";
        this.NeedTick = !1;
        this.DownloadState = 0;
        this.HaveStarted = !1;
        this.J2i = () =>
        {
            this.HaveStarted ? 3 === this.DownloadState ? this.FinishedCloseConfirmBox() : this.DownloadingConfirmBox() : this.BeforeCloseConfirmBox()
        };
        this.ovv = () =>
        {
            1 === this.DownloadState && this.nvv();
            this.DeleteConfirmBox()
        };
        this.nvv = () =>
        {
            ModelManager_1.ModelManager.RoleLangCustomModel.PauseDownloadingList();
            this._Oe()
        };
        this.svv = () =>
        {
            this.avv() ? (ModelManager_1.ModelManager.RoleLangCustomModel.StartDownloadingList(this.NoResourceInfo); this.DownloadState = 1; this.NeedTick = !0; this.Svt()) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("VoiceDIY_Tips_OutOfMemory")
        };
        this.hvv = () =>
        {
            this.avv() ? (ModelManager_1.ModelManager.RoleLangCustomModel.StartDownloadingList(this.NoResourceInfo); this.DownloadState = 1; this.NeedTick = !0; this.HaveStarted = !0; this.Svt()) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("VoiceDIY_Tips_OutOfMemory")
        };
        this.lvv = () =>
        {
            this.HaveStarted ? 3 === this.DownloadState ? this.AfterDownloadKeepLocalConfirmBox() : this.ApplyLocalWhileDownloadingConfirmBox() : (ModelManager_1.ModelManager.RoleLangCustomModel.OnClickedConfirmClose(); this.CloseMe())
        };
        this._vv = () =>
        {
            0 === this.NoResourceInfo.length || 3 === this.DownloadState ? (ModelManager_1.ModelManager.RoleLangCustomModel.OnClickedConfirmConfirm(); this.CloseMe()) : this.avv() ? this.hvv() : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("VoiceDIY_Tips_OutOfMemory")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.ovv], [4;
this.nvv], [5;
this.svv], [6;
this.hvv]]
    }
    OnStart()
    {
        this.FromSettingAll = this.OpenParam;
        this.ChildPopView?.PopItem.OverrideBackBtnCallBack(this.J2i);
        this.ChildPopView?.PopItem.SetMaskResponsibleState(!1);
        this.CancelBtn = new ButtonItem_1.ButtonItem(this.GetItem(10));
        this.CancelBtn.SetFunction(this.lvv);
        this.CancelBtn.SetShowText("VoiceDIY_Button_KeepCurrent");
        this.ConfirmBtn = new ButtonItem_1.ButtonItem(this.GetItem(11));
        this.ConfirmBtn.SetFunction(this._vv);
        this.Fq();
        this.uvv()
    }
    OnTick(i)
    {
        this.NeedTick && (4 === this.DownloadState ? this._Oe() : (this._Oe(); this.cvv()))
    }
    Fq()
    {
        this.NoResourceInfo = ModelManager_1.ModelManager.RoleLangCustomModel.CheckNoResourceInfo(), 0 < this.NoResourceInfo.length ? (this.GetItem(12)?.SetUIActive(!0); this.dvv()) : (this.GetItem(12)?.SetUIActive(!1); this.GetItem(8)?.SetUIActive(!1))
    }
    uvv()
    {
        var i = 0 < this.NoResourceInfo.length;
        t = this.avv();
        i ? (t || this._Oe(!1); this.Svt(!0)) : (this.ConfirmBtn.SetShowText("VoiceDIY_Button_ApplySyncPlan"); this.ConfirmBtn.SetEnableClick(!0))
    }
    Svt(i = !1)
    {
        var t = 0 === this.DownloadState;
        e = 1 === this.DownloadState;
        o = 2 === this.DownloadState;
        s = 3 === this.DownloadState;
        r = 4 === this.DownloadState;
        this.GetItem(7)?.SetUIActive(s);
        this.GetItem(8)?.SetUIActive(r);
        this.GetButton(3)?.RootUIComp.SetUIActive(!t);
        this.GetButton(4)?.RootUIComp.SetUIActive(e);
        this.GetButton(5)?.RootUIComp.SetUIActive(r ? !i : o);
        this.GetButton(6)?.RootUIComp.SetUIActive(r ? i : t);
        this.Tke()
    }
    Tke()
    {
        switch (this.DownloadState)
        {
            case 0:
                this.ConfirmBtn.SetEnableClick(!0);
                this.ConfirmBtn.SetShowText("VoiceDIY_Button_DownloadResources");
                break;
            case 1:
            case 2:
                this.ConfirmBtn.SetEnableClick(!1);
                this.ConfirmBtn.SetShowText("VoiceDIY_Button_Downloading");
                break;
            case 3:
                this.ConfirmBtn.SetEnableClick(!0);
                this.ConfirmBtn.SetShowText("VoiceDIY_Button_ApplySyncPlan");
                break;
            case 4:
                this.ConfirmBtn.SetEnableClick(!0);
                var i = this.HaveStarted ? "VoiceDIY_Button_Downloading" : "VoiceDIY_Button_DownloadResources";
                this.ConfirmBtn.SetShowText(i)
        }
    }
    dvv()
    {
        let i = 0n;
        var t = ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager();
        for (const o of this.NoResourceInfo)
        {
            var e = t.GetPackageName(o);
            e = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(e);
            e && ([, e] = e.CalculateSavedSizeAndTotalSize(), i += e)
        }
        this.TotalSize = i;
        this.TotalSizeTxt = (Number(this.TotalSize) / 1048576).toFixed(2);
        this.GetText(2)?.SetText(this.TotalSizeTxt + "MB")
    }
    cvv()
    {
        let i = 0n;
        var t = ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager();
        for (const s of this.NoResourceInfo)
        {
            var e = t.GetPackageName(s);
            e = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(e);
            e && ([e] = e.CalculateSavedSizeAndTotalSize(), i += e)
        }
        var o = (Number(i) / 1048576).toFixed(2);
        1 === this.DownloadState || 2 === this.DownloadState ? this.GetText(2)?.SetText(`${o}MB/${this.TotalSizeTxt}MB`) : this.GetText(2)?.SetText(this.TotalSizeTxt + "MB")
    }
    _Oe(i = !0)
    {
        if (0 !== this.NoResourceInfo.length)
        {
            var t = this.DownloadState;
            e = ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager();
            if (this.avv())
                if (4 === t) this.DownloadState = this.HaveStarted ? 2 : 0;
                else
                {
                    let i = !0;
                    for (const o of this.NoResourceInfo)
                        if (2 !== e.GetDownloadStatus(o))
                        {
                            i = !1;
                            break
                        } i ? this.DownloadState = 3 : ModelManager_1.ModelManager.RoleLangCustomModel.IsListDownloading() ? this.DownloadState = 1 : this.HaveStarted && (this.DownloadState = 2)
                }
            else this.DownloadState = 4;
            this.DownloadState !== t && (4 === this.DownloadState ? (ModelManager_1.ModelManager.RoleLangCustomModel.IsListDownloading() && ModelManager_1.ModelManager.RoleLangCustomModel.PauseDownloadingList(); this.NeedTick = !0) : this.NeedTick = 3 !== this.DownloadState, i) && this.Svt()
        }
    }
    avv()
    {
        let i = 0n;
        var t = ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager();
        for (const n of this.NoResourceInfo)
        {
            var e;
            o = t.GetPackageName(n);
            o = ResPackageInfo_1.ResPackageInfo.GetRoleVoiceInfo(o);
            o && ([o, e] = o.CalculateSavedSizeAndTotalSize(), i += e - o)
        }
        var s = UE.KuroLauncherLibrary.GameSavedDir();
        r = (0, puerts_1.$ref)(0n);
        s = (UE.KuroLauncherLibrary.GetTotalAndFreeSpace(s, r), (0, puerts_1.$unref)(r));
        return s >= i + 10n * 1024n * 1024n
    }
    BeforeCloseConfirmBox()
    {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(508);
        t = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Tips_ExitInterface");
        t = (i.SetTextArgs(t), PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Cancel"));
        e = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Confirm");
        i.SetBtnText(0, t);
        i.SetBtnText(1, e), i.FunctionMap.set(2, () =>
        {
            var i;
            this.CloseMe();
            this.FromSettingAll && (i = UiManager_1.UiManager.GetViewByName("RoleLangCustomView"), UiManager_1.UiManager.CloseViewById(i.GetViewId()))
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    FinishedCloseConfirmBox()
    {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(508);
        t = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Tips_ExitInterface");
        t = (i.SetTextArgs(t), PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Cancel"));
        e = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Confirm");
        i.SetBtnText(0, t);
        i.SetBtnText(1, e), i.FunctionMap.set(2, () =>
        {
            var i;
            this.CloseMe();
            this.FromSettingAll && (i = UiManager_1.UiManager.GetViewByName("RoleLangCustomView"), UiManager_1.UiManager.CloseViewById(i.GetViewId()))
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    DownloadingConfirmBox()
    {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(508);
        t = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Tips_ExitWhileDownload");
        t = (i.SetTextArgs(t), PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Cancel"));
        e = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Confirm");
        i.SetBtnText(0, t);
        i.SetBtnText(1, e), i.FunctionMap.set(2, () =>
        {
            var i;
            this.FromSettingAll && (i = UiManager_1.UiManager.GetViewByName("RoleLangCustomView"), UiManager_1.UiManager.CloseViewById(i.GetViewId())), ModelManager_1.ModelManager.RoleLangCustomModel.DeletePackageList(this.NoResourceInfo);
            this.CloseMe()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    DeleteConfirmBox()
    {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(508);
        t = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Tips_DeleteResources");
        t = (i.SetTextArgs(t), PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Cancel"));
        e = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Confirm");
        i.SetBtnText(0, t);
        i.SetBtnText(1, e), i.FunctionMap.set(2, () =>
        {
            ModelManager_1.ModelManager.RoleLangCustomModel.DeletePackageList(this.NoResourceInfo);
            this.HaveStarted = !1;
            this.NeedTick = !1;
            this.avv() ? (this.DownloadState = 0; this.Svt()) : this._Oe();
            this.cvv()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    AfterDownloadKeepLocalConfirmBox()
    {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(508);
        t = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Tips_KeepCurrentWhileDownloadCompleted");
        t = (i.SetTextArgs(t), PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Cancel"));
        e = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Confirm");
        i.SetBtnText(0, t);
        i.SetBtnText(1, e), i.FunctionMap.set(2, () =>
        {
            ModelManager_1.ModelManager.RoleLangCustomModel.OnClickedConfirmClose();
            this.CloseMe()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    ApplyLocalWhileDownloadingConfirmBox()
    {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(508);
        t = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Tips_KeepCurrentWhileDownload");
        t = (i.SetTextArgs(t); i.IsEscViewTriggerCallBack = !1, PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_ContinueDownloading"));
        e = PublicUtil_1.PublicUtil.GetConfigTextByKey("VoiceDIY_Button_Confirm");
        i.SetBtnText(0, t);
        i.SetBtnText(1, e), i.FunctionMap.set(2, () =>
        {
            ModelManager_1.ModelManager.RoleLangCustomModel.DeletePackageList(this.NoResourceInfo), ModelManager_1.ModelManager.RoleLangCustomModel.OnClickedConfirmClose();
            this.CloseMe()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
}
exports.RoleLangNetConfirmPop = RoleLangNetConfirmPop;
//# sourceMappingURL=RoleLangNetConfirmPop.js.map
