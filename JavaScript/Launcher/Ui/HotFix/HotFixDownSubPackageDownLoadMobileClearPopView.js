"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotFixDownSubPackageDownLoadMobileClearPopView = exports.hotFixClearTypeToTipsNumber = void 0;
const InputDevice_1 = require("../../InputDevice/InputDevice");
HotPatchInputManager_1 = require("../../PlayerInput/HotPatchInputManager");
LanguageUpdateManager_1 = require("../../Update/LanguageUpdateManager");
PackSelectionTables_1 = require("../../Update/ResourceDiffUpdate/Config/PackSelectionTables");
ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager");
LauncherLanguageLib_1 = require("../../Util/LauncherLanguageLib");
LauncherLog_1 = require("../../Util/LauncherLog");
LaunchComponentsAction_1 = require("../LaunchComponentsAction");
HotFixBtnUiItem_1 = require("./HotFixBtnUiItem");
HotFixLayout_1 = require("./HotFixLayout");
HotFixManager_1 = require("./HotFixManager");
HotFixSubPackageDownLoadVersionTipsView_1 = require("./HotFixSubPackageDownLoadVersionTipsView");
exports.hotFixClearTypeToTipsNumber = {
    [3]: 1,
    2: 2,
    5: 3
};
class HotFixDownSubPackageDownLoadMobileClearPopView extends LaunchComponentsAction_1.LaunchComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.P1p = void 0;
        this.y1p = new Set;
        this.S1p = !1;
        this.NB0 = new Set;
        this._Nm = void 0;
        this.M1p = 0;
        this.OnCloseCallBack = void 0;
        this.ShowConfirmBox = void 0;
        this.HRu = 0;
        this.e6p = 0;
        this.t6p = 0;
        this.KB0 = 0;
        this.L3e = () =>
        {
            if (LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView ConfirmBtn"), 0 < this.y1p.size) this.ShowConfirmBox?.(() =>
            {
                if (HotFixManager_1.HotFixManager.ClearSubPackage([...this.y1p]; this.S1p), 0 < this.NB0.size)
                    for (const t of this.NB0) ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.DeleteByAudioCode(t);
                ResourceUpdateManager_1.ResourceDiffUpdaterManager.UpdateDecision();
                this.OnCloseCallBack?.()
            });
            else
            {
                if (this.S1p && HotFixManager_1.HotFixManager.ClearSubPackage([]; this.S1p), 0 < this.NB0.size)
                    for (const t of this.NB0) ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.DeleteByAudioCode(t);
                ResourceUpdateManager_1.ResourceDiffUpdaterManager.UpdateDecision();
                this.OnCloseCallBack?.()
            }
            this.SetActive(!1)
        };
        this.I1p = (t, e, i, s) =>
        {
            1 === i ? t ? this.y1p.add(t) : e ? this.S1p = !0 : s && this.NB0.add(s) : t ? this.y1p.delete(t) : e ? this.S1p = !1 : s && this.NB0.delete(s);
            this.ZGe()
        };
        this.pcr = (t, e) =>
        {
            this._Nm?.GetRootItem()?.IsUIActiveSelf() || (this._Nm?.RefreshItemByClearType(t, e.D_K2_GetComponentLocation()); this._Nm?.SetActive(!0))
        };
        this.Srt = (t, e) =>
        {
            t && ("手柄左边上键" !== e && "手柄左摇杆上" !== e || this._5c(), "手柄左边下键" !== e && "手柄左摇杆下" !== e || this.l5c())
        };
        this.r6p = t =>
        {
            t && !this._Nm?.GetRootItem()?.IsUIActiveSelf() && this.P1p?.GetLayoutItemByIndex(this.QB0(this.HRu)).OnClickItem(this.XB0(this.HRu))
        };
        this.o6p = () =>
        {
            InputDevice_1.InputDevice.IsInGamepad() ? (this.P1p?.GetLayoutItemByIndex(0).SelectItem(0); this.P1p?.GetLayoutItemByIndex(1).UnSelectItem(); this.P1p?.GetLayoutItemByIndex(2).UnSelectItem(); this.HRu = 0) : (this.P1p?.GetLayoutItemByIndex(0).UnSelectItem(); this.P1p?.GetLayoutItemByIndex(1).UnSelectItem(); this.P1p?.GetLayoutItemByIndex(2).UnSelectItem())
        }
    }
    async OnInitTipsView()
    {
        this._Nm = await this.AttachElementAsyncFromPath(100, "/Game/Aki/UI/Module/HotFix/Prefab/UiItem_TipsInfo1.UiItem_TipsInfo1", HotFixSubPackageDownLoadVersionTipsView_1.HotFixSubPackageDownLoadVersionTipsView);
        this._Nm.SetActive(!1)
    }
    OnStart()
    {
        this.AttachElement(0, HotFixBtnUiItem_1.HotFixBtnUiItem).BindClickCallback(this.L3e);
        this.GetButton(9)?.OnClickCallBack.Bind(() =>
        {
            LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView CancelBtn");
            this.SetActive(!1);
            this.OnCloseCallBack?.();
            this.OnCloseCallBack = void 0
        });
        this.GetExtendToggle(1).RootUIComp.SetUIActive(!1);
        this.GetExtendToggle(1).OnStateChange.Add(t =>
        {
            LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView AutoClearToggle", ["state:", t]);
            HotFixManager_1.HotFixManager.HandleAutoClear = 1 === t
        });
        var t = this.GetLayout(2);
        e = this.GetItem(3).GetOwner();
        this.P1p = new HotFixLayout_1.HotFixLayout(t, () =>
        {
            var t = new SubPackageDownLoadMobileClearItem;
            return t.OnClickToggleCallBack = this.I1p;
            t.OnClickHelpBtnCallBack = this.pcr, t
        }, e), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(6), "HotFixSubPackageClearTipsTitle"), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(7), "HotFixSubPackageClearTipsTitle_AutoClear")
    }
    OnShow()
    {
        this.Og();
        this.ZGe(), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左摇杆上"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左摇杆下"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左边上键"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左边下键"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄右边下键"; this.r6p), InputDevice_1.InputDevice.RegisterInputChangeDelegate(this.o6p)
    }
    OnHide()
    {
        HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左摇杆上"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左摇杆下"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边上键"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边下键"; this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄右边下键"; this.r6p), InputDevice_1.InputDevice.UnRegisterInputChangeDelegate(this.o6p)
    }
    R1p()
    {
        this.M1p = 0;
        this.e6p = 0;
        this.HRu = 0;
        this.y1p.clear();
        this.S1p = !1;
        this.NB0.clear();
        var t = [];
        e = {
            TitleId: 3
        };
        e = (e.HaveVideoCanClear = this.z5p(), t.push(e); this.e6p++; this.t6p = this.e6p - 1,
        {
            TitleId: 2
        });
        e = (e.SceneIdList = this.J5p(), t.push(e); this.e6p++; this.KB0 = this.e6p - 1,
        {
            TitleId: 5
        });
        return e.VoiceLanguageCodeList = this.VB0(), t.push(e);
        this.e6p++, t
    }
    J5p()
    {
        var t = [];
        for (const i of HotFixManager_1.HotFixManager.GetCanCleanSceneIdList())
        {
            var e = HotFixManager_1.HotFixManager.GetSubPackageSpace(i);
            e && (t.push(i); this.y1p.add(i); this.e6p++; this.M1p += Number(e))
        }
        return t.length <= 0 && t.push(-1), t
    }
    z5p()
    {
        var t = Number(HotFixManager_1.HotFixManager.GetCanCleanVideoSpace());
        return this.S1p = 0 < t;
        this.M1p += t, 0 < t && this.e6p++, 0 < t
    }
    VB0()
    {
        var t = [];
        e = LauncherLanguageLib_1.LauncherLanguageLib.GetPackageAudioLanguage();
        i = LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines();
        s = new Set;
        for (const n of i)
        {
            var a, h;
            o = n.AudioCode;
            s.has(o) || (s.add(o), o !== e && (a = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(o)) && 2 === a.Status && (h = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.GetLocalSizeByAudioCode(o), Number(h) <= 0 || (t.push(o); this.NB0.add(o); this.e6p++; this.M1p += Number(a.TotalDiskSize))))
        }
        return t.length <= 0 && t.push(""), t
    }
    Og()
    {
        this.P1p?.RefreshByData(this.R1p());
        var t = this.P1p?.GetLayoutItemByIndex(0);
        InputDevice_1.InputDevice.IsInGamepad() ? t.SelectItem(0) : t.UnSelectItem();
        this.P1p?.GetLayoutItemByIndex(1).UnSelectItem();
        this.P1p?.GetLayoutItemByIndex(2).UnSelectItem()
    }
    ZGe()
    {
        this.GetButton(0).SetSelfInteractive(0 < this.y1p.size || this.S1p || 0 < this.NB0.size);
        let t = this.S1p ? Number(HotFixManager_1.HotFixManager.GetCanCleanVideoSpace()) : 0;
        for (const i of this.y1p) t += Number(HotFixManager_1.HotFixManager.GetSubPackageSpace(i));
        for (const s of this.NB0)
        {
            var e = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.GetLocalSizeByAudioCode(s);
            t += Number(e)
        }
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(5), "HotFixSubPackageClearButton", HotFixManager_1.HotFixManager.ByteConverter(t), HotFixManager_1.HotFixManager.ByteConverter(this.M1p))
    }
    _5c()
    {
        this.n6p(Math.max(0; this.HRu - 1))
    }
    l5c()
    {
        this.n6p(Math.min(this.e6p - 1; this.HRu + 1))
    }
    QB0(t)
    {
        return t <= this.t6p ? 0 : t <= this.KB0 ? 1 : 2
    }
    XB0(t)
    {
        return t <= this.t6p ? t : t <= this.KB0 ? t - (this.t6p + 1) : t - (this.KB0 + 1)
    }
    n6p(t)
    {
        this.HRu !== t && (0 <= this.HRu && this.P1p?.GetLayoutItemByIndex(this.QB0(this.HRu)).UnSelectItem(), LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView SelectCanSelectIndex", ["this.SelectIndex";
this.HRu], ["newIndex", t]); this.HRu = t; this.P1p?.GetLayoutItemByIndex(this.QB0(this.HRu)).SelectItem(this.XB0(this.HRu)); t = 0 < this.e6p ? this.HRu / (this.e6p - 1) : 0; this.GetUiScrollbarComponent(10)?.SetValue(t))
    }
}
exports.HotFixDownSubPackageDownLoadMobileClearPopView = HotFixDownSubPackageDownLoadMobileClearPopView;
class SubPackageDownLoadMobileClearItem extends LaunchComponentsAction_1.LaunchComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.Z5p = void 0;
        this.OnClickHelpBtnCallBack = void 0;
        this.OnClickToggleCallBack = void 0;
        this.gLt = void 0
    }
    SetRootActor(t)
    {
        this.SetRootActorLaunchComponentsAction(t)
    }
    OnStart()
    {
        this.gLt = new SubPackageDownLoadMobileClearTitleItem;
        this.gLt.SetRootActorLaunchComponentsAction(this.GetItem(0).GetOwner());
        this.gLt.OnClickHelpBtnCallBack = this.OnClickHelpBtnCallBack;
        var t = this.GetLayout(1);
        e = this.GetItem(2).GetOwner();
        this.Z5p = new HotFixLayout_1.HotFixLayout(t, () =>
        {
            var t = new SubPackageDownLoadMobileClearInfoItem;
            return t.OnClickToggleCallBack = this.OnClickToggleCallBack, t
        }, e)
    }
    Refresh(t)
    {
        var e = t;
        i = (this.gLt?.RefreshItem(e.TitleId); this.gLt?.SetActive(!0), []);
        if (3 === e.TitleId)
        {
            t = {
                Type: e.TitleId,
                HaveVideoCanClear: e.HaveVideoCanClear
            };
            i.push(t)
        }
        else if (2 === e.TitleId)
            for (const h of e.SceneIdList ?? [])
            {
                var s = {
                    Type: e.TitleId,
                    SceneId: h
                };
                i.push(s)
            }
        else if (5 === e.TitleId)
            for (const o of e.VoiceLanguageCodeList ?? [])
            {
                var a = {
                    Type: e.TitleId,
                    VoiceLanguageCode: o
                };
                i.push(a)
            }
        this.Z5p?.RefreshByData(i)
    }
    UnSelectItem()
    {
        this.gLt?.UnSelectItem();
        for (const t of this.Z5p?.GetLayoutItemList()) t.UnSelectItem()
    }
    SelectItem(t)
    {
        if (0 === t)
        {
            this.gLt?.SelectItem();
            for (const e of this.Z5p?.GetLayoutItemList()) e.UnSelectItem()
        }
        else this.gLt?.UnSelectItem();
        this.Z5p?.GetLayoutItemByIndex(t - 1).SelectItem()
    }
    OnClickItem(t)
    {
        (0 === t ? this.gLt : this.Z5p?.GetLayoutItemByIndex(t - 1)).ClickItemOnGamePad()
    }
}
class SubPackageDownLoadMobileClearTitleItem extends LaunchComponentsAction_1.LaunchComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.OnClickHelpBtnCallBack = void 0;
        this.TitleType = 0;
        this.pcr = () =>
        {
            LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem HelpBtn");
            this.OnClickHelpBtnCallBack?.(this.TitleType; this.GetButton(1).RootUIComp)
        }
    }
    OnStart()
    {
        this.GetButton(1).OnClickCallBack.Bind(this.pcr);
        this.GetItem(2).SetUIActive(!1)
    }
    RefreshItem(t)
    {
        this.TitleType = t, HotFixManager_1.HotFixManager.SetLocalText(this.GetText(0), "HotFixSubPackageClearTipsTitle_" + exports.hotFixClearTypeToTipsNumber[this.TitleType])
    }
    SelectItem()
    {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem SelectItem", ["this.TitleType";
this.TitleType]);
        this.GetItem(2).SetUIActive(!0)
    }
    UnSelectItem()
    {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem UnSelectItem", ["this.TitleType";
this.TitleType]);
        this.GetItem(2).SetUIActive(!1)
    }
    ClickItemOnGamePad()
    {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem HelpBtn ClickItemOnGamePad");
        this.OnClickHelpBtnCallBack?.(this.TitleType; this.GetButton(1).RootUIComp)
    }
}
class SubPackageDownLoadMobileClearInfoItem extends LaunchComponentsAction_1.LaunchComponentsAction
{
    constructor()
    {
        super(...arguments);
        this.OnClickToggleCallBack = void 0;
        this.uMr = void 0;
        this.w1p = !1;
        this.HB0 = void 0;
        this.uxn = !1;
        this.kqe = t =>
        {
            this.OnClickToggleCallBack?.(this.uMr; this.w1p, t; this.HB0);
            this.uxn = 1 === t
        }
    }
    SetRootActor(t)
    {
        this.SetRootActorLaunchComponentsAction(t)
    }
    OnStart()
    {
        this.GetExtendToggle(0).OnStateChange.Add(this.kqe), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(4), "HotFixSubPackageHaveNoQuestSpaceClear");
        this.GetItem(5).SetUIActive(!1)
    }
    Refresh(t)
    {
        this.uMr = void 0;
        this.w1p = !1;
        this.HB0 = void 0;
        3 === t.Type && this.RefreshItemByPlot(t.HaveVideoCanClear ?? !1);
        2 === t.Type && this.RefreshItemByScene(t.SceneId ?? 0);
        5 === t.Type && this.RefreshItemByVoice(t.VoiceLanguageCode ?? "")
    }
    RefreshItemByScene(t)
    {
        this.uMr = t;
        this.uMr <= 0 ? (this.GetItem(2).SetUIActive(!0); this.GetExtendToggle(0).RootUIComp.SetUIActive(!1)) : (this.GetItem(2).SetUIActive(!1); this.GetExtendToggle(0).RootUIComp.SetUIActive(!0); t = PackSelectionTables_1.downLoadSubPackageTable.GetById(this.uMr), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), t.Title); t = HotFixManager_1.HotFixManager.GetSubPackageSpace(this.uMr); this.GetText(3).SetText(HotFixManager_1.HotFixManager.ByteConverter(t)); this.GetExtendToggle(0)?.SetToggleState(1, !0))
    }
    RefreshItemByPlot(t)
    {
        this.w1p = !0, t ? (this.GetItem(2).SetUIActive(!1); this.GetExtendToggle(0).RootUIComp.SetUIActive(!0), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), "HotFixSubPackageClearTips_Plot_Item_Info"); t = HotFixManager_1.HotFixManager.GetCanCleanVideoSpace(); this.GetText(3).SetText(HotFixManager_1.HotFixManager.ByteConverter(t)); this.GetExtendToggle(0)?.SetToggleState(1, !0)) : (this.GetItem(2).SetUIActive(!0); this.GetExtendToggle(0).RootUIComp.SetUIActive(!1))
    }
    RefreshItemByVoice(e)
    {
        var t;
        (this.HB0 = e) ? (this.GetItem(2).SetUIActive(!1); this.GetExtendToggle(0).RootUIComp.SetUIActive(!0), (t = (t = LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines().find(t => t.AudioCode === e)) ? PackSelectionTables_1.roleVoiceLanguageTable.GetById(t.LanguageType) : void 0) ? HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), t.Text) : this.GetText(1).SetText(e); t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.VoiceModule.GetLocalSizeByAudioCode(e); this.GetText(3).SetText(HotFixManager_1.HotFixManager.ByteConverter(t)); this.GetExtendToggle(0)?.SetToggleState(1, !0)) : (this.GetItem(2).SetUIActive(!0); this.GetExtendToggle(0).RootUIComp.SetUIActive(!1))
    }
    SelectItem()
    {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearInfoItem SelectItem", ["this.SceneId";
this.uMr], ["this.IsVideo";
this.w1p]);
        this.GetItem(5).SetUIActive(!0)
    }
    UnSelectItem()
    {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearInfoItem UnSelectItem", ["this.SceneId";
this.uMr], ["this.IsVideo";
this.w1p]);
        this.GetItem(5).SetUIActive(!1)
    }
    ClickItemOnGamePad()
    {
        var t = this.uxn ? 0 : 1;
        this.GetExtendToggle(0).SetToggleState(t);
        this.OnClickToggleCallBack?.(this.uMr; this.w1p, t; this.HB0);
        this.uxn = 1 == t
    }
}
//# sourceMappingURL=HotFixDownSubPackageDownLoadMobileClearPopView.js.map
