"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotFixDownSubPackageDownLoadMobileClearPopView = exports.hotFixClearTypeToTipsNumber = void 0;
const InputDevice_1 = require("../../InputDevice/InputDevice"),
    HotPatchInputManager_1 = require("../../PlayerInput/HotPatchInputManager"),
    ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LaunchComponentsAction_1 = require("../LaunchComponentsAction"),
    HotFixBtnUiItem_1 = require("./HotFixBtnUiItem"),
    HotFixLayout_1 = require("./HotFixLayout"),
    HotFixManager_1 = require("./HotFixManager"),
    HotFixSubPackageDownLoadVersionTipsView_1 = require("./HotFixSubPackageDownLoadVersionTipsView");
exports.hotFixClearTypeToTipsNumber = {
    [3]: 1,
    2: 2
};
class HotFixDownSubPackageDownLoadMobileClearPopView extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.zep = void 0, this.Nep = new Set, this.Vep = !1, this._Nm = void 0, this.Hep = 0, this.OnCloseCallBack = void 0, this.ShowConfirmBox = void 0, this.HRu = 0, this.bgp = 0, this.wgp = 0, this.L3e = () => {
            LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView ConfirmBtn"), 0 < this.Nep.size ? this.ShowConfirmBox?.(() => {
                HotFixManager_1.HotFixManager.ClearSubPackage([...this.Nep], this.Vep), this.OnCloseCallBack?.()
            }) : (HotFixManager_1.HotFixManager.ClearSubPackage([...this.Nep], this.Vep), this.OnCloseCallBack?.()), this.SetActive(!1)
        }, this.$ep = (t, i, e) => {
            1 === e ? t ? this.Nep.add(t) : i && (this.Vep = !0) : t ? this.Nep.delete(t) : i && (this.Vep = !1), this.ZGe()
        }, this.pcr = (t, i) => {
            this._Nm?.GetRootItem()?.IsUIActiveSelf() || (this._Nm?.RefreshItemByClearType(t, i.D_K2_GetComponentLocation()), this._Nm?.SetActive(!0))
        }, this.Srt = (t, i) => {
            t && ("手柄左边上键" !== i && "手柄左摇杆上" !== i || this._5c(), "手柄左边下键" !== i && "手柄左摇杆下" !== i || this.l5c())
        }, this.Agp = t => {
            t && !this._Nm?.GetRootItem()?.IsUIActiveSelf() && this.zep?.GetLayoutItemByIndex(this.HRu <= this.wgp ? 0 : 1).OnClickItem(this.HRu <= this.wgp ? this.HRu : this.HRu - (this.wgp + 1))
        }, this.Ugp = () => {
            InputDevice_1.InputDevice.IsInGamepad() ? (this.zep?.GetLayoutItemByIndex(0).SelectItem(0), this.zep?.GetLayoutItemByIndex(1).UnSelectItem(), this.HRu = 0) : (this.zep?.GetLayoutItemByIndex(0).UnSelectItem(), this.zep?.GetLayoutItemByIndex(1).UnSelectItem())
        }
    }
    async OnInitTipsView() {
        this._Nm = await this.AttachElementAsyncFromPath(100, "/Game/Aki/UI/Module/HotFix/Prefab/UiItem_TipsInfo1.UiItem_TipsInfo1", HotFixSubPackageDownLoadVersionTipsView_1.HotFixSubPackageDownLoadVersionTipsView), this._Nm.SetActive(!1)
    }
    OnStart() {
        this.AttachElement(0, HotFixBtnUiItem_1.HotFixBtnUiItem).BindClickCallback(this.L3e), this.GetButton(9)?.OnClickCallBack.Bind(() => {
            LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView CancelBtn"), this.SetActive(!1), this.OnCloseCallBack?.(), this.OnCloseCallBack = void 0
        }), this.GetExtendToggle(1).RootUIComp.SetUIActive(!1), this.GetExtendToggle(1).OnStateChange.Add(t => {
            LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView AutoClearToggle", ["state:", t]), HotFixManager_1.HotFixManager.HandleAutoClear = 1 === t
        });
        var t = this.GetLayout(2),
            i = this.GetItem(3).GetOwner();
        this.zep = new HotFixLayout_1.HotFixLayout(t, () => {
            var t = new SubPackageDownLoadMobileClearItem;
            return t.OnClickToggleCallBack = this.$ep, t.OnClickHelpBtnCallBack = this.pcr, t
        }, i), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(6), "HotFixSubPackageClearTipsTitle"), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(7), "HotFixSubPackageClearTipsTitle_AutoClear")
    }
    OnShow() {
        this.Og(), this.ZGe(), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左摇杆上", this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左摇杆下", this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左边上键", this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左边下键", this.Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄右边下键", this.Agp), InputDevice_1.InputDevice.RegisterInputChangeDelegate(this.Ugp)
    }
    OnHide() {
        HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左摇杆上", this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左摇杆下", this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边上键", this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边下键", this.Srt), HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄右边下键", this.Agp), InputDevice_1.InputDevice.UnRegisterInputChangeDelegate(this.Ugp)
    }
    Kep() {
        this.Hep = 0, this.bgp = 0, this.HRu = 0;
        var t = [],
            i = {
                TitleId: 3
            },
            i = (i.HaveVideoCanClear = this.Tgp(), t.push(i), this.bgp++, this.wgp = this.bgp - 1, {
                TitleId: 2
            });
        return i.SceneIdList = this.Rgp(), t.push(i), this.bgp++, t
    }
    Rgp() {
        var t = [];
        for (const e of HotFixManager_1.HotFixManager.GetCanCleanSceneIdList()) {
            var i = HotFixManager_1.HotFixManager.GetSubPackageSpace(e);
            i && (t.push(e), this.bgp++, this.Hep += Number(i))
        }
        return t.length <= 0 && t.push(-1), t
    }
    Tgp() {
        var t = Number(HotFixManager_1.HotFixManager.GetCanCleanVideoSpace());
        return this.Hep += t, 0 < t && this.bgp++, 0 < t
    }
    Og() {
        this.zep?.RefreshByData(this.Kep());
        var t = this.zep?.GetLayoutItemByIndex(0);
        InputDevice_1.InputDevice.IsInGamepad() ? t.SelectItem(0) : t.UnSelectItem(), this.zep?.GetLayoutItemByIndex(1).UnSelectItem()
    }
    ZGe() {
        this.GetButton(0).SetSelfInteractive(0 < this.Nep.size || this.Vep);
        let t = this.Vep ? Number(HotFixManager_1.HotFixManager.GetCanCleanVideoSpace()) : 0;
        for (const i of this.Nep) t += Number(HotFixManager_1.HotFixManager.GetSubPackageSpace(i));
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(5), "HotFixSubPackageClearButton", HotFixManager_1.HotFixManager.ByteConverter(t), HotFixManager_1.HotFixManager.ByteConverter(this.Hep))
    }
    _5c() {
        this.Dgp(Math.max(0, this.HRu - 1))
    }
    l5c() {
        this.Dgp(Math.min(this.bgp - 1, this.HRu + 1))
    }
    Dgp(t) {
        this.HRu !== t && (0 <= this.HRu && this.zep?.GetLayoutItemByIndex(this.HRu <= this.wgp ? 0 : 1).UnSelectItem(), LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView SelectCanSelectIndex", ["this.SelectIndex", this.HRu], ["newIndex", t]), this.HRu = t, this.zep?.GetLayoutItemByIndex(this.HRu <= this.wgp ? 0 : 1).SelectItem(this.HRu <= this.wgp ? this.HRu : this.HRu - (this.wgp + 1)), t = 0 < this.bgp ? this.HRu / (this.bgp - 1) : 0, this.GetUiScrollbarComponent(10)?.SetValue(t))
    }
}
exports.HotFixDownSubPackageDownLoadMobileClearPopView = HotFixDownSubPackageDownLoadMobileClearPopView;
class SubPackageDownLoadMobileClearItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.Lgp = void 0, this.OnClickHelpBtnCallBack = void 0, this.OnClickToggleCallBack = void 0, this.gLt = void 0
    }
    SetRootActor(t) {
        this.SetRootActorLaunchComponentsAction(t)
    }
    OnStart() {
        this.gLt = new SubPackageDownLoadMobileClearTitleItem, this.gLt.SetRootActorLaunchComponentsAction(this.GetItem(0).GetOwner()), this.gLt.OnClickHelpBtnCallBack = this.OnClickHelpBtnCallBack;
        var t = this.GetLayout(1),
            i = this.GetItem(2).GetOwner();
        this.Lgp = new HotFixLayout_1.HotFixLayout(t, () => {
            var t = new SubPackageDownLoadMobileClearInfoItem;
            return t.OnClickToggleCallBack = this.OnClickToggleCallBack, t
        }, i)
    }
    Refresh(t) {
        var i = t,
            e = (this.gLt?.RefreshItem(i.TitleId), this.gLt?.SetActive(!0), []);
        if (3 === i.TitleId) {
            t = {
                Type: i.TitleId,
                HaveVideoCanClear: i.HaveVideoCanClear
            };
            e.push(t)
        } else if (2 === i.TitleId)
            for (const a of i.SceneIdList ?? []) {
                var s = {
                    Type: i.TitleId,
                    SceneId: a
                };
                e.push(s)
            }
        this.Lgp?.RefreshByData(e)
    }
    UnSelectItem() {
        this.gLt?.UnSelectItem();
        for (const t of this.Lgp?.GetLayoutItemList()) t.UnSelectItem()
    }
    SelectItem(t) {
        if (0 === t) {
            this.gLt?.SelectItem();
            for (const i of this.Lgp?.GetLayoutItemList()) i.UnSelectItem()
        } else this.gLt?.UnSelectItem(), this.Lgp?.GetLayoutItemByIndex(t - 1).SelectItem()
    }
    OnClickItem(t) {
        (0 === t ? this.gLt : this.Lgp?.GetLayoutItemByIndex(t - 1)).ClickItemOnGamePad()
    }
}
class SubPackageDownLoadMobileClearTitleItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.OnClickHelpBtnCallBack = void 0, this.TitleType = 0, this.pcr = () => {
            LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem HelpBtn"), this.OnClickHelpBtnCallBack?.(this.TitleType, this.GetButton(1).RootUIComp)
        }
    }
    OnStart() {
        this.GetButton(1).OnClickCallBack.Bind(this.pcr), this.GetItem(2).SetUIActive(!1)
    }
    RefreshItem(t) {
        this.TitleType = t, HotFixManager_1.HotFixManager.SetLocalText(this.GetText(0), "HotFixSubPackageClearTipsTitle_" + exports.hotFixClearTypeToTipsNumber[this.TitleType])
    }
    SelectItem() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem SelectItem", ["this.TitleType", this.TitleType]), this.GetItem(2).SetUIActive(!0)
    }
    UnSelectItem() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem UnSelectItem", ["this.TitleType", this.TitleType]), this.GetItem(2).SetUIActive(!1)
    }
    ClickItemOnGamePad() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem HelpBtn ClickItemOnGamePad"), this.OnClickHelpBtnCallBack?.(this.TitleType, this.GetButton(1).RootUIComp)
    }
}
class SubPackageDownLoadMobileClearInfoItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.OnClickToggleCallBack = void 0, this.uMr = void 0, this.Yep = !1, this.uxn = !1, this.kqe = t => {
            this.OnClickToggleCallBack?.(this.uMr, this.Yep, t), this.uxn = 1 === t
        }
    }
    SetRootActor(t) {
        this.SetRootActorLaunchComponentsAction(t)
    }
    OnStart() {
        this.GetExtendToggle(0).OnStateChange.Add(this.kqe), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(4), "HotFixSubPackageHaveNoQuestSpaceClear"), this.GetItem(5).SetUIActive(!1)
    }
    Refresh(t) {
        3 === t.Type && this.RefreshItemByPlot(t.HaveVideoCanClear ?? !1), 2 === t.Type && this.RefreshItemByScene(t.SceneId ?? 0)
    }
    RefreshItemByScene(t) {
        this.uMr = t, this.uMr <= 0 ? (this.GetItem(2).SetUIActive(!0), this.GetExtendToggle(0).RootUIComp.SetUIActive(!1)) : (this.GetItem(2).SetUIActive(!1), this.GetExtendToggle(0).RootUIComp.SetUIActive(!0), t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetDownLoadSubPackageTableById(this.uMr), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), t.Title), t = HotFixManager_1.HotFixManager.GetSubPackageSpace(this.uMr), this.GetText(3).SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), this.GetExtendToggle(0)?.SetToggleState(1, !0))
    }
    RefreshItemByPlot(t) {
        this.Yep = !0, t ? (this.GetItem(2).SetUIActive(!1), this.GetExtendToggle(0).RootUIComp.SetUIActive(!0), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), "HotFixSubPackageClearTips_Plot_Item_Info"), t = HotFixManager_1.HotFixManager.GetCanCleanVideoSpace(), this.GetText(3).SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), this.GetExtendToggle(0)?.SetToggleState(1, !0)) : (this.GetItem(2).SetUIActive(!0), this.GetExtendToggle(0).RootUIComp.SetUIActive(!1))
    }
    SelectItem() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearInfoItem SelectItem", ["this.SceneId", this.uMr], ["this.IsVideo", this.Yep]), this.GetItem(5).SetUIActive(!0)
    }
    UnSelectItem() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearInfoItem UnSelectItem", ["this.SceneId", this.uMr], ["this.IsVideo", this.Yep]), this.GetItem(5).SetUIActive(!1)
    }
    ClickItemOnGamePad() {
        var t = this.uxn ? 0 : 1;
        this.GetExtendToggle(0).SetToggleState(t), this.OnClickToggleCallBack?.(this.uMr, this.Yep, t), this.uxn = 1 == t
    }
}
//# sourceMappingURL=HotFixDownSubPackageDownLoadMobileClearPopView.js.map