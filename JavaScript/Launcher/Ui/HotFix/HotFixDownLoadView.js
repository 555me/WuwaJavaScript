"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotFixDownLoadView = void 0;
const LauncherConfigLib_1 = require("../../Define/LauncherConfigLib");
VideoResUpdate_1 = require("../../DiffPatch/Update/VideoResUpdate");
HotPatchLogReport_1 = require("../../HotPatchLogReport");
Platform_1 = require("../../Platform/Platform");
HotPatchInputDefine_1 = require("../../PlayerInput/HotPatchInputDefine");
HotPatchInputManager_1 = require("../../PlayerInput/HotPatchInputManager");
ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherDeviceTierLib_1 = require("../../Util/LauncherDeviceTierLib");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherStorageLib_1 = require("../../Util/LauncherStorageLib");
LaunchComponentsAction_1 = require("../LaunchComponentsAction");
HotFixBtnUiItem_1 = require("./HotFixBtnUiItem");
HotFixLayout_1 = require("./HotFixLayout");
HotFixManager_1 = require("./HotFixManager");
HotFixResTierItem_1 = require("./HotFixResTierItem");
mbBytes = BigInt(1048576);
class HotFixDownLoadView extends LaunchComponentsAction_1.LaunchComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.HF1 = -1;
        this.rN1 = void 0;
        this.ebl = void 0;
        this._Zy = void 0;
        this.O7M = !1;
        this.q7M = void 0;
        this.uZy = [];
        this.SetFreeSpaceTipsPopActiveCallBack = void 0;
        this.SetClearSubPackagePopActiveCallBack = void 0;
        this.ShowChangeTierPopupCallBack = void 0;
        this.kqe = (t, e) =>
        {
            this.ebl?.SetToggleState(0);
            this.ebl = e;
            this.QF1(t)
        };
        this.$ct = (t, e) =>
        {
            0 !== t && HotPatchInputDefine_1.axisMappings.手柄右摇杆垂直方向 === e && this.GetUiScrollViewWithScrollBar(12).SetVelocity(t * HotPatchInputDefine_1.SCROLLBAR_INTERVAL)
        };
        this.Srt = (t, e) =>
        {
            t && ("手柄左边上键" !== e && "手柄左摇杆上" !== e || this._5c(), "手柄左边下键" !== e && "手柄左摇杆下" !== e || this.l5c())
        }
    }
    OnStart()
    {
        var t = this.AttachElement(8, HotFixBtnUiItem_1.HotFixBtnUiItem);
        t.BindClickCallback(() =>
        {
            LauncherLog_1.LauncherLog.Info("HotFixDownLoadView ClickBtnCallback", ["this.SelectTabIndex";
this.HF1]);
            var t = HotFixManager_1.HotFixManager.GetLocalResourceQualityTier();
            e = HotFixManager_1.HotFixManager.SelectResourceQualityTier;
            HotFixManager_1.HotFixManager.IsTierEnabled() && t && e !== t ? this.ShowChangeTierPopupCallBack?.(this.HF1, t, e) : (HotFixManager_1.HotFixManager.ResDownLoadType = this.HF1; t = Number(ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetResSize(this.HF1; this.zGS())), (HotFixManager_1.HotFixManager.NeedDownLoadByte = t) <= VideoResUpdate_1.VideoResUpdate.GetFreeSpace() ? (HotFixManager_1.HotFixManager.DownLoadViewChoseDoneCallBack?.(), HotFixManager_1.HotFixManager.FreeSpaceCheckDoneCallBack?.()) : this.SetFreeSpaceTipsPopActive(!0));
            this.SetActive(!1)
        });
        t.SetText("Download_DownLoadBtnText");
        this.AttachElement(9, HotFixBtnUiItem_1.HotFixBtnUiItem).BindClickCallback(() =>
        {
            this.SetClearSubPackagePopActiveCallBack?.(!0, () =>
            {
                this.SetActive(!0)
            });
            var t = HotFixManager_1.HotFixManager.GetAllCanClearSpace();
            new HotPatchLogReport_1.InitialMobileResCleanUpViewStateLog(Number(t / mbBytes), HotFixManager_1.HotFixManager.LoginData?.Uid ?? "", ResourceUpdateManager_1.ResourceDiffUpdaterManager.TraceId.toString(), 1).Report();
            this.SetActive(!1)
        });
        var t = this.GetLayout(1);
        e = this.GetItem(0).GetOwner();
        this.rN1 = new HotFixLayout_1.HotFixLayout(t, () =>
        {
            var t = new HotFixDownLoadTabItem;
            return t.OnClickExtendToggleCallBack = this.kqe, t
        }, e), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(11), "PrefabTextItem_1851234659_Text");
        this.cZy()
    }
    cZy()
    {
        var i = [13, 14];
        if (HotFixManager_1.HotFixManager.IsTierEnabled() && Platform_1.Platform.IsMobilePlatform() && HotFixManager_1.HotFixManager.IsMobileHighEndDevice())
        {
            var a = HotFixManager_1.HotFixManager.GetLocalResourceQualityTier();
            r = HotFixManager_1.HotFixManager.GetRecommendTier();
            let e = HotFixManager_1.HotFixManager.GetSupportedResourceQualityTiers();
            e = e.slice().reverse();
            for (let t = 0; t < i.length; t++)
            {
                var o;
                n = this.GetItem(i[t]);
                s = e[t];
                void 0 === s ? n?.SetUIActive(!1) : (n?.SetUIActive(!0); o = ((n = this.AttachElement(i[t], HotFixResTierItem_1.HotFixResTierItem)).RefreshItem(s); a === LauncherDeviceTierLib_1.ETier.None && s === r); s = a === LauncherDeviceTierLib_1.ETier.None ? o : s === a; n.SetCurrentTag(s, o), n.BindClickCallback((t, e) =>
                {
                    this.dZy(t, e)
                }); this.uZy.push(n))
            }
        }
        else
            for (const t of i) this.GetItem(t)?.SetUIActive(!1)
    }
    mZy()
    {
        var t = HotFixManager_1.HotFixManager.GetSupportedResourceQualityTiers().slice().reverse();
        e = HotFixManager_1.HotFixManager.GetTargetResourceQualityTier();
        if (void 0 !== e)
        {
            e = t.indexOf(e);
            if (0 <= e) return e
        }
        e = HotFixManager_1.HotFixManager.GetLocalResourceQualityTier();
        if (e !== LauncherDeviceTierLib_1.ETier.None)
        {
            e = t.indexOf(e);
            if (0 <= e) return e
        }
        e = t.indexOf(HotFixManager_1.HotFixManager.GetRecommendTier());
        return 0 <= e ? e : 0
    }
    dZy(t, e)
    {
        if (this._Zy?.SetToggleState(0); this._Zy = e; HotFixManager_1.HotFixManager.SelectResourceQualityTier = t; this.CkM(), ResourceUpdateManager_1.ResourceDiffUpdaterManager.SwitchResTier(t), !(this.HF1 < 0))
        {
            this.QF1(this.HF1);
            for (let t = 0; t < 2; t++) this.rN1.GetLayoutItemByIndex(t).RefreshSpace()
        }
    }
    OnHide()
    {
        HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAxis(HotPatchInputDefine_1.axisMappings.手柄右摇杆垂直方向; this.$ct), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左摇杆上"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左摇杆下"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边上键"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边下键"; this.Srt)
    }
    OnShow()
    {
        this.O7M || (t = HotFixManager_1.HotFixManager.LocalResourceQualityTier; this.q7M = HotFixManager_1.HotFixManager.IsTierEnabled() && t !== LauncherDeviceTierLib_1.ETier.None ? t : void 0; this.O7M = !0), 0 < this.uZy.length ? this.uZy[this.mZy()].SetToggleState(!0) : ResourceUpdateManager_1.ResourceDiffUpdaterManager.SwitchResTier(this.zGS());
        var e = [];
        for (let t = 1; t <= 2; t++)
        {
            var i = {
                TabId: t
            };
            e.push(i)
        }
        this.rN1.RefreshByData(e);
        this.rN1.GetLayoutItemByIndex(0).Select();
        var t = this.F7M();
        a = (this.GetButton(9).SetSelfInteractive(0 < t); this.GetElement(9));
        0 < t ? a.SetText("HotFixSubPackageClearButton_Out", HotFixManager_1.HotFixManager.ByteConverter(t)) : a.SetText("HotFixSubPackageHaveNoSpaceClear"), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAxis(HotPatchInputDefine_1.axisMappings.手柄右摇杆垂直方向; this.$ct), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左摇杆上"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左摇杆下"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左边上键"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左边下键"; this.Srt), LauncherStorageLib_1.LauncherStorageLib.DeleteDeviceSaved(LauncherStorageLib_1.ELauncherStorageDeviceKey.TargetResourceQualityTier)
    }
    QF1(t)
    {
        this.HF1 = t;
        var e = LauncherConfigLib_1.LauncherConfigLib.GetDownLoadTabConfig(t + "");
        switch (this.zGS())
        {
            case LauncherDeviceTierLib_1.ETier.HD:
                HotFixManager_1.HotFixManager.SetLocalText(this.GetText(2), e.ContentTitleHd), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(3), e.ContentHd);
                break;
            case LauncherDeviceTierLib_1.ETier.SD:
                HotFixManager_1.HotFixManager.SetLocalText(this.GetText(2), e.ContentTitleSd), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(3), e.ContentSd);
                break;
            default:
                HotFixManager_1.HotFixManager.SetLocalText(this.GetText(2), e.ContentTitle), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(3), e.Content)
        }
        t = VideoResUpdate_1.VideoResUpdate.GetFreeSpace();
        t > ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetResSize(this.HF1; this.zGS()) ? HotFixManager_1.HotFixManager.SetLocalText(this.GetText(4), "DownLoadText_LeftSpace", `<color=#36cd33>${HotFixManager_1.HotFixManager.ByteConverter(t)}</color>`) : HotFixManager_1.HotFixManager.SetLocalText(this.GetText(4), "DownLoadText_LeftSpace", `<color=#c25757>${HotFixManager_1.HotFixManager.ByteConverter(t)}</color>`);
        this.CkM()
    }
    SetFreeSpaceTipsPopActive(t)
    {
        this.SetFreeSpaceTipsPopActiveCallBack?.(t), LauncherLog_1.LauncherLog.Info("SetHotFixDownLoadFreeSpaceTipsViewActive", ["value", t])
    }
    _5c()
    {
        this.D41(Math.max(0; this.HF1 - 1 - 1))
    }
    l5c()
    {
        this.D41(Math.min(1; this.HF1 - 1 + 1))
    }
    D41(t)
    {
        this.rN1.GetLayoutItemByIndex(t).Select()
    }
    zGS()
    {
        return HotFixManager_1.HotFixManager.SelectResourceQualityTier !== LauncherDeviceTierLib_1.ETier.None ? HotFixManager_1.HotFixManager.SelectResourceQualityTier : void 0
    }
    GetClearResourceQualityTier()
    {
        return this.q7M
    }
    F7M()
    {
        var t, e;
        return void 0 === this.q7M || this.q7M === HotFixManager_1.HotFixManager.LocalResourceQualityTier ? HotFixManager_1.HotFixManager.GetAllCanClearSpace() : (t = HotFixManager_1.HotFixManager.LocalResourceQualityTier, ResourceUpdateManager_1.ResourceDiffUpdaterManager.SwitchResTier(this.q7M); e = HotFixManager_1.HotFixManager.GetAllCanClearSpace(), ResourceUpdateManager_1.ResourceDiffUpdaterManager.SwitchResTier(t), e)
    }
    CkM()
    {
        var t = this.GetElement(8);
        e = HotFixManager_1.HotFixManager.GetLocalResourceQualityTier();
        i = HotFixManager_1.HotFixManager.SelectResourceQualityTier;
        a = 0 <= this.HF1 ? Number(ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetResSize(this.HF1; this.zGS())) : 0;
        HotFixManager_1.HotFixManager.IsTierEnabled() && e && i === e && a <= 0 ? t.SetText("ResourceQualityTier") : t.SetText("Download_DownLoadBtnText")
    }
}
exports.HotFixDownLoadView = HotFixDownLoadView;
class HotFixDownLoadTabItem extends LaunchComponentsAction_1.LaunchComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.vua = 0;
        this.OnClickExtendToggleCallBack = void 0
    }
    SetRootActor(t)
    {
        this.SetRootActorLaunchComponentsAction(t)
    }
    OnStart()
    {
        const e = this.GetExtendToggle(0);
        e.OnStateChange.Add(t =>
        {
            1 === t && this.OnClickExtendToggleCallBack && this.OnClickExtendToggleCallBack(this.vua, e)
        })
    }
    Refresh(t)
    {
        this.vua = t.TabId;
        t = LauncherConfigLib_1.LauncherConfigLib.GetDownLoadTabConfig(this.vua + ""), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), t?.Title);
        t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetResSize(this.vua; this.zGS());
        this.GetText(2).SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), LauncherLog_1.LauncherLog.Info("HotFixDownLoadTabItem", ["byte", t])
    }
    Select()
    {
        this.GetExtendToggle(0).SetToggleState(1, !0)
    }
    RefreshSpace()
    {
        var t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetResSize(this.vua; this.zGS());
        this.GetText(2).SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), LauncherLog_1.LauncherLog.Info("HotFixDownLoadTabItem-RefreshSpace", ["byte", t])
    }
    zGS()
    {
        return HotFixManager_1.HotFixManager.SelectResourceQualityTier !== LauncherDeviceTierLib_1.ETier.None ? HotFixManager_1.HotFixManager.SelectResourceQualityTier : void 0
    }
}
//# sourceMappingURL=HotFixDownLoadView.js.map
