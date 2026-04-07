"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotFixDownSubPackageDownLoadMobileClearPopView = exports.hotFixClearTypeToTipsNumber = void 0;
const ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager"),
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
        super(...arguments), this.zep = void 0, this.Nep = new Set, this.Vep = !1, this._Nm = void 0, this.Hep = 0, this.OnCloseCallBack = void 0, this.ShowConfirmBox = void 0, this.L3e = () => {
            LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView ConfirmBtn"), 0 < this.Nep.size ? this.ShowConfirmBox?.(() => {
                HotFixManager_1.HotFixManager.ClearSubPackage([...this.Nep], this.Vep), this.OnCloseCallBack?.()
            }) : (HotFixManager_1.HotFixManager.ClearSubPackage([...this.Nep], this.Vep), this.OnCloseCallBack?.()), this.SetActive(!1)
        }, this.$ep = (t, i, e) => {
            1 === e ? t ? this.Nep.add(t) : i && (this.Vep = !0) : t ? this.Nep.delete(t) : i && (this.Vep = !1), this.ZGe()
        }, this.pcr = (t, i) => {
            this._Nm?.RefreshItemByClearType(t, i.D_K2_GetComponentLocation()), this._Nm?.SetActive(!0)
        }
    }
    async OnInitTipsView() {
        this._Nm = await this.AttachElementAsyncFromPath(100, "/Game/Aki/UI/Module/HotFix/Prefab/UiItem_TipsInfo1.UiItem_TipsInfo1", HotFixSubPackageDownLoadVersionTipsView_1.HotFixSubPackageDownLoadVersionTipsView), this._Nm.SetActive(!1)
    }
    OnStart() {
        this.AttachElement(0, HotFixBtnUiItem_1.HotFixBtnUiItem).BindClickCallback(this.L3e), this.GetButton(9)?.OnClickCallBack.Bind(() => {
            LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView CancelBtn"), this.SetActive(!1), this.OnCloseCallBack?.(), this.OnCloseCallBack = void 0
        }), this.GetExtendToggle(1).OnStateChange.Add(t => {
            LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView AutoClearToggle", ["state:", t]), HotFixManager_1.HotFixManager.HandleAutoClear = 1 === t
        });
        var t = this.GetLayout(2),
            i = this.GetItem(3).GetOwner();
        this.zep = new HotFixLayout_1.HotFixLayout(t, () => {
            var t = new SubPackageDownLoadMobileClearItem;
            return t.OnClickToggleCallBack = this.$ep, t.OnClickHelpBtnCallBack = this.pcr, t
        }, i), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(6), "HotFixSubPackageClearTipsTitle"), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(7), "HotFixSubPackageClearTipsTitle_AutoClear")
    }
    Kep() {
        var t = [];
        t.push({
            Type: 1,
            TitleId: 3
        }), t.push(...this.Qep(3));
        return t.push({
            Type: 1,
            TitleId: 2
        }), t.push(...this.Qep(2)), t
    }
    Qep(t) {
        var i = [];
        if (2 === t) {
            for (const s of HotFixManager_1.HotFixManager.GetCanCleanSceneIdList()) {
                var e, o = HotFixManager_1.HotFixManager.GetSubPackageSpace(s);
                o && (e = {
                    Type: 2,
                    SceneId: s
                }, i.push(e), this.Hep += Number(o))
            }
            i.length <= 0 && i.push({
                Type: 2,
                SceneId: -1
            })
        } else 3 === t && (t = Number(HotFixManager_1.HotFixManager.GetCanCleanVideoSpace()), this.Hep += t, i.push({
            Type: 2,
            HaveVideoCanClear: 0 < t
        }));
        return i
    }
    OnShow() {
        this.Og(), this.ZGe()
    }
    Og() {
        this.zep?.RefreshByData(this.Kep())
    }
    ZGe() {
        this.GetButton(0).SetSelfInteractive(0 < this.Nep.size || this.Vep);
        let t = this.Vep ? Number(HotFixManager_1.HotFixManager.GetCanCleanVideoSpace()) : 0;
        for (const i of this.Nep) t += Number(HotFixManager_1.HotFixManager.GetSubPackageSpace(i));
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(5), "HotFixSubPackageClearButton", HotFixManager_1.HotFixManager.ByteConverter(t), HotFixManager_1.HotFixManager.ByteConverter(this.Hep))
    }
}
exports.HotFixDownSubPackageDownLoadMobileClearPopView = HotFixDownSubPackageDownLoadMobileClearPopView;
class SubPackageDownLoadMobileClearItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.OnClickHelpBtnCallBack = void 0, this.OnClickToggleCallBack = void 0, this.gLt = void 0, this.xKt = void 0
    }
    SetRootActor(t) {
        this.SetRootActorLaunchComponentsAction(t)
    }
    OnStart() {
        this.gLt = new SubPackageDownLoadMobileClearTitleItem, this.gLt.SetRootActorLaunchComponentsAction(this.GetItem(0).GetOwner()), this.xKt = new SubPackageDownLoadMobileClearInfoItem, this.xKt.SetRootActorLaunchComponentsAction(this.GetItem(2).GetOwner()), this.gLt.OnClickHelpBtnCallBack = this.OnClickHelpBtnCallBack, this.xKt.OnClickToggleCallBack = this.OnClickToggleCallBack
    }
    Refresh(t) {
        1 === t.Type ? (t.TitleId && this.gLt?.RefreshItem(t.TitleId), this.gLt?.SetActive(!0), this.xKt?.SetActive(!1)) : 2 === t.Type && (t.SceneId ? this.xKt?.RefreshItemByScene(t.SceneId) : void 0 !== t.HaveVideoCanClear && this.xKt?.RefreshItemByPlot(t.HaveVideoCanClear), this.gLt?.SetActive(!1), this.xKt?.SetActive(!0))
    }
}
class SubPackageDownLoadMobileClearTitleItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.OnClickHelpBtnCallBack = void 0, this.Xep = 0, this.pcr = () => {
            LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem HelpBtn"), this.OnClickHelpBtnCallBack?.(this.Xep, this.GetButton(1).RootUIComp)
        }
    }
    OnStart() {
        this.GetButton(1).OnClickCallBack.Bind(this.pcr)
    }
    RefreshItem(t) {
        this.Xep = t, HotFixManager_1.HotFixManager.SetLocalText(this.GetText(0), "HotFixSubPackageClearTipsTitle_" + exports.hotFixClearTypeToTipsNumber[this.Xep])
    }
}
class SubPackageDownLoadMobileClearInfoItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.OnClickToggleCallBack = void 0, this.uMr = void 0, this.Yep = !1, this.kqe = t => {
            this.OnClickToggleCallBack?.(this.uMr, this.Yep, t)
        }
    }
    OnStart() {
        this.GetExtendToggle(0).OnStateChange.Add(this.kqe), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(4), "HotFixSubPackageHaveNoQuestSpaceClear")
    }
    RefreshItemByScene(t) {
        this.uMr = t, this.uMr <= 0 ? (this.GetItem(2).SetUIActive(!0), this.GetExtendToggle(0).RootUIComp.SetUIActive(!1)) : (this.GetItem(2).SetUIActive(!1), this.GetExtendToggle(0).RootUIComp.SetUIActive(!0), t = ResourceUpdateManager_1.ResourceDiffUpdaterManager.GetDownLoadSubPackageTableById(this.uMr), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), t.Title), t = HotFixManager_1.HotFixManager.GetSubPackageSpace(this.uMr), this.GetText(3).SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), this.GetExtendToggle(0)?.SetToggleState(1, !0))
    }
    RefreshItemByPlot(t) {
        this.Yep = !0, t ? (this.GetItem(2).SetUIActive(!1), this.GetExtendToggle(0).RootUIComp.SetUIActive(!0), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1), "HotFixSubPackageClearTips_Plot_Item_Info"), t = HotFixManager_1.HotFixManager.GetCanCleanVideoSpace(), this.GetText(3).SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), this.GetExtendToggle(0)?.SetToggleState(1, !0)) : (this.GetItem(2).SetUIActive(!0), this.GetExtendToggle(0).RootUIComp.SetUIActive(!1))
    }
}
//# sourceMappingURL=HotFixDownSubPackageDownLoadMobileClearPopView.js.map