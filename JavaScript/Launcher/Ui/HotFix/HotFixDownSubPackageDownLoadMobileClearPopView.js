"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HotFixDownSubPackageDownLoadMobileClearPopView = exports.hotFixClearTypeToTipsNumber = void 0;
const InputDevice_1 = require("../../InputDevice/InputDevice"),
    HotPatchInputManager_1 = require("../../PlayerInput/HotPatchInputManager"),
    LanguageUpdateManager_1 = require("../../Update/LanguageUpdateManager"),
    ResourceUpdateManager_1 = require("../../Update/ResourceDiffUpdate/ResourceUpdateManager"),
    LauncherLanguageLib_1 = require("../../Util/LauncherLanguageLib"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LaunchComponentsAction_1 = require("../LaunchComponentsAction"),
    HotFixBtnUiItem_1 = require("./HotFixBtnUiItem"),
    HotFixLayout_1 = require("./HotFixLayout"),
    HotFixManager_1 = require("./HotFixManager"),
    HotFixSubPackageDownLoadVersionTipsView_1 = require("./HotFixSubPackageDownLoadVersionTipsView");
exports.hotFixClearTypeToTipsNumber = {
    [3]: 1,
    2: 2,
    5: 3
};
class HotFixDownSubPackageDownLoadMobileClearPopView extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.P1p = void 0, this.y1p = new Set, this.S1p = !1, this.sB0 = new Set, this
            ._Nm = void 0, this.M1p = 0, this.OnCloseCallBack = void 0, this.ShowConfirmBox = void 0, this.HRu =
            0, this.X5p = 0, this.Y5p = 0, this.cB0 = 0, this.L3e = () => {
                LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView ConfirmBtn"), 0 <
                    this.y1p.size ? this.ShowConfirmBox?.(() => {
                        HotFixManager_1.HotFixManager.ClearSubPackage([...this.y1p], this.S1p), this.sB0
                            .size, this.OnCloseCallBack?.()
                    }) : (this.S1p && HotFixManager_1.HotFixManager.ClearSubPackage([], this.S1p), this.sB0
                        .size, this.OnCloseCallBack?.()), this.SetActive(!1)
            }, this.I1p = (t, i, e, s) => {
                1 === e ? t ? this.y1p.add(t) : i ? this.S1p = !0 : s && this.sB0.add(s) : t ? this.y1p.delete(
                    t) : i ? this.S1p = !1 : s && this.sB0.delete(s), this.ZGe()
            }, this.pcr = (t, i) => {
                this._Nm?.GetRootItem()
                    ?.IsUIActiveSelf() || (this._Nm?.RefreshItemByClearType(t, i.D_K2_GetComponentLocation()),
                        this._Nm?.SetActive(!0))
            }, this.Srt = (t, i) => {
                t && ("手柄左边上键" !== i && "手柄左摇杆上" !== i || this._5c(), "手柄左边下键" !== i && "手柄左摇杆下" !== i || this
                    .l5c())
            }, this.J5p = t => {
                t && !this._Nm?.GetRootItem()
                    ?.IsUIActiveSelf() && this.P1p?.GetLayoutItemByIndex(this.dB0(this.HRu))
                    .OnClickItem(this.mB0(this.HRu))
            }, this.Z5p = () => {
                InputDevice_1.InputDevice.IsInGamepad() ? (this.P1p?.GetLayoutItemByIndex(0)
                    .SelectItem(0), this.P1p?.GetLayoutItemByIndex(1)
                    .UnSelectItem(), this.P1p?.GetLayoutItemByIndex(2)
                    .UnSelectItem(), this.HRu = 0) : (this.P1p?.GetLayoutItemByIndex(0)
                    .UnSelectItem(), this.P1p?.GetLayoutItemByIndex(1)
                    .UnSelectItem(), this.P1p?.GetLayoutItemByIndex(2)
                    .UnSelectItem())
            }
    }
    async OnInitTipsView() {
        this._Nm = await this.AttachElementAsyncFromPath(100,
                "/Game/Aki/UI/Module/HotFix/Prefab/UiItem_TipsInfo1.UiItem_TipsInfo1",
                HotFixSubPackageDownLoadVersionTipsView_1.HotFixSubPackageDownLoadVersionTipsView), this._Nm
            .SetActive(!1)
    }
    OnStart() {
        this.AttachElement(0, HotFixBtnUiItem_1.HotFixBtnUiItem)
            .BindClickCallback(this.L3e), this.GetButton(9)
            ?.OnClickCallBack.Bind(() => {
                LauncherLog_1.LauncherLog.Info("HotFixDownSubPackageDownLoadMobileClearPopView CancelBtn"),
                    this.SetActive(!1), this.OnCloseCallBack?.(), this.OnCloseCallBack = void 0
            }), this.GetExtendToggle(1)
            .RootUIComp.SetUIActive(!1), this.GetExtendToggle(1)
            .OnStateChange.Add(t => {
                LauncherLog_1.LauncherLog.Info(
                        "HotFixDownSubPackageDownLoadMobileClearPopView AutoClearToggle", ["state:", t]),
                    HotFixManager_1.HotFixManager.HandleAutoClear = 1 === t
            });
        var t = this.GetLayout(2),
            i = this.GetItem(3)
            .GetOwner();
        this.P1p = new HotFixLayout_1.HotFixLayout(t, () => {
                var t = new SubPackageDownLoadMobileClearItem;
                return t.OnClickToggleCallBack = this.I1p, t.OnClickHelpBtnCallBack = this.pcr, t
            }, i), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(6),
            "HotFixSubPackageClearTipsTitle"), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(7),
                "HotFixSubPackageClearTipsTitle_AutoClear")
    }
    OnShow() {
        this.Og(), this.ZGe(), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左摇杆上", this
                .Srt), HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左摇杆下", this.Srt),
            HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左边上键", this.Srt),
            HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄左边下键", this.Srt),
            HotPatchInputManager_1.HotPatchInputManager.RegisterInputAction("手柄右边下键", this.J5p), InputDevice_1
            .InputDevice.RegisterInputChangeDelegate(this.Z5p)
    }
    OnHide() {
        HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左摇杆上", this.Srt),
            HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左摇杆下", this.Srt),
            HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边上键", this.Srt),
            HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄左边下键", this.Srt),
            HotPatchInputManager_1.HotPatchInputManager.UnRegisterInputAction("手柄右边下键", this.J5p), InputDevice_1
            .InputDevice.UnRegisterInputChangeDelegate(this.Z5p)
    }
    R1p() {
        this.M1p = 0, this.X5p = 0, this.HRu = 0;
        var t = [],
            i = {
                TitleId: 3
            },
            i = (i.HaveVideoCanClear = this.W5p(), t.push(i), this.X5p++, this.Y5p = this.X5p - 1, {
                TitleId: 2
            }),
            i = (i.SceneIdList = this.K5p(), t.push(i), this.X5p++, this.cB0 = this.X5p - 1, {
                TitleId: 5
            });
        return i.VoiceLanguageCodeList = this.aB0(), t.push(i), this.X5p++, t
    }
    K5p() {
        var t = [];
        for (const e of HotFixManager_1.HotFixManager.GetCanCleanSceneIdList()) {
            var i = HotFixManager_1.HotFixManager.GetSubPackageSpace(e);
            i && (t.push(e), this.X5p++, this.M1p += Number(i))
        }
        return t.length <= 0 && t.push(-1), t
    }
    W5p() {
        var t = Number(HotFixManager_1.HotFixManager.GetCanCleanVideoSpace());
        return this.M1p += t, 0 < t && this.X5p++, 0 < t
    }
    aB0() {
        var t = [],
            i = LauncherLanguageLib_1.LauncherLanguageLib.GetPackageAudioLanguage(),
            e = LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines(),
            s = new Set;
        for (const o of e) {
            var a, h = o.AudioCode;
            s.has(h) || (s.add(h), h !== i && (a = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(
                h)) && 2 === a.Status && (t.push(h), this.X5p++, this.M1p += Number(a.TotalDiskSize)))
        }
        return t.length <= 0 && t.push(""), t
    }
    Og() {
        this.P1p?.RefreshByData(this.R1p());
        var t = this.P1p?.GetLayoutItemByIndex(0);
        InputDevice_1.InputDevice.IsInGamepad() ? t.SelectItem(0) : t.UnSelectItem(), this.P1p
            ?.GetLayoutItemByIndex(1)
            .UnSelectItem(), this.P1p?.GetLayoutItemByIndex(2)
            .UnSelectItem()
    }
    ZGe() {
        this.GetButton(0)
            .SetSelfInteractive(0 < this.y1p.size || this.S1p || 0 < this.sB0.size);
        let t = this.S1p ? Number(HotFixManager_1.HotFixManager.GetCanCleanVideoSpace()) : 0;
        for (const e of this.y1p) t += Number(HotFixManager_1.HotFixManager.GetSubPackageSpace(e));
        for (const s of this.sB0) {
            var i = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(s);
            i && (t += Number(i.TotalDiskSize))
        }
        HotFixManager_1.HotFixManager.SetLocalText(this.GetText(5), "HotFixSubPackageClearButton",
            HotFixManager_1.HotFixManager.ByteConverter(t), HotFixManager_1.HotFixManager.ByteConverter(this
                .M1p))
    }
    _5c() {
        this.e6p(Math.max(0, this.HRu - 1))
    }
    l5c() {
        this.e6p(Math.min(this.X5p - 1, this.HRu + 1))
    }
    dB0(t) {
        return t <= this.Y5p ? 0 : t <= this.cB0 ? 1 : 2
    }
    mB0(t) {
        return t <= this.Y5p ? t : t <= this.cB0 ? t - (this.Y5p + 1) : t - (this.cB0 + 1)
    }
    e6p(t) {
        this.HRu !== t && (0 <= this.HRu && this.P1p?.GetLayoutItemByIndex(this.dB0(this.HRu))
            .UnSelectItem(), LauncherLog_1.LauncherLog.Info(
                "HotFixDownSubPackageDownLoadMobileClearPopView SelectCanSelectIndex", ["this.SelectIndex",
                    this.HRu
                ], ["newIndex", t]), this.HRu = t, this.P1p?.GetLayoutItemByIndex(this.dB0(this.HRu))
            .SelectItem(this.mB0(this.HRu)), t = 0 < this.X5p ? this.HRu / (this.X5p - 1) : 0, this
            .GetUiScrollbarComponent(10)
            ?.SetValue(t))
    }
}
exports.HotFixDownSubPackageDownLoadMobileClearPopView = HotFixDownSubPackageDownLoadMobileClearPopView;
class SubPackageDownLoadMobileClearItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.Q5p = void 0, this.OnClickHelpBtnCallBack = void 0, this
            .OnClickToggleCallBack = void 0, this.gLt = void 0
    }
    SetRootActor(t) {
        this.SetRootActorLaunchComponentsAction(t)
    }
    OnStart() {
        this.gLt = new SubPackageDownLoadMobileClearTitleItem, this.gLt.SetRootActorLaunchComponentsAction(this
            .GetItem(0)
            .GetOwner()), this.gLt.OnClickHelpBtnCallBack = this.OnClickHelpBtnCallBack;
        var t = this.GetLayout(1),
            i = this.GetItem(2)
            .GetOwner();
        this.Q5p = new HotFixLayout_1.HotFixLayout(t, () => {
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
            for (const h of i.SceneIdList ?? []) {
                var s = {
                    Type: i.TitleId,
                    SceneId: h
                };
                e.push(s)
            } else if (5 === i.TitleId)
                for (const o of i.VoiceLanguageCodeList ?? []) {
                    var a = {
                        Type: i.TitleId,
                        VoiceLanguageCode: o
                    };
                    e.push(a)
                }
        this.Q5p?.RefreshByData(e)
    }
    UnSelectItem() {
        this.gLt?.UnSelectItem();
        for (const t of this.Q5p?.GetLayoutItemList()) t.UnSelectItem()
    }
    SelectItem(t) {
        if (0 === t) {
            this.gLt?.SelectItem();
            for (const i of this.Q5p?.GetLayoutItemList()) i.UnSelectItem()
        } else this.gLt?.UnSelectItem(), this.Q5p?.GetLayoutItemByIndex(t - 1)
            .SelectItem()
    }
    OnClickItem(t) {
        (0 === t ? this.gLt : this.Q5p?.GetLayoutItemByIndex(t - 1))
        .ClickItemOnGamePad()
    }
}
class SubPackageDownLoadMobileClearTitleItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.OnClickHelpBtnCallBack = void 0, this.TitleType = 0, this.pcr = () => {
            LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem HelpBtn"), this
                .OnClickHelpBtnCallBack?.(this.TitleType, this.GetButton(1)
                    .RootUIComp)
        }
    }
    OnStart() {
        this.GetButton(1)
            .OnClickCallBack.Bind(this.pcr), this.GetItem(2)
            .SetUIActive(!1)
    }
    RefreshItem(t) {
        this.TitleType = t, HotFixManager_1.HotFixManager.SetLocalText(this.GetText(0),
            "HotFixSubPackageClearTipsTitle_" + exports.hotFixClearTypeToTipsNumber[this.TitleType])
    }
    SelectItem() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem SelectItem", ["this.TitleType",
                this.TitleType
            ]), this.GetItem(2)
            .SetUIActive(!0)
    }
    UnSelectItem() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem UnSelectItem", ["this.TitleType",
                this.TitleType
            ]), this.GetItem(2)
            .SetUIActive(!1)
    }
    ClickItemOnGamePad() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearTitleItem HelpBtn ClickItemOnGamePad"),
            this.OnClickHelpBtnCallBack?.(this.TitleType, this.GetButton(1)
                .RootUIComp)
    }
}
class SubPackageDownLoadMobileClearInfoItem extends LaunchComponentsAction_1.LaunchComponentsAction {
    constructor() {
        super(...arguments), this.OnClickToggleCallBack = void 0, this.uMr = void 0, this.w1p = !1, this.hB0 =
            void 0, this.uxn = !1, this.kqe = t => {
                this.OnClickToggleCallBack?.(this.uMr, this.w1p, t, this.hB0), this.uxn = 1 === t
            }
    }
    SetRootActor(t) {
        this.SetRootActorLaunchComponentsAction(t)
    }
    OnStart() {
        this.GetExtendToggle(0)
            .OnStateChange.Add(this.kqe), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(4),
                "HotFixSubPackageHaveNoQuestSpaceClear"), this.GetItem(5)
            .SetUIActive(!1)
    }
    Refresh(t) {
        this.uMr = void 0, this.w1p = !1, this.hB0 = void 0, 3 === t.Type && this.RefreshItemByPlot(t
                .HaveVideoCanClear ?? !1), 2 === t.Type && this.RefreshItemByScene(t.SceneId ?? 0), 5 === t
            .Type && this.RefreshItemByVoice(t.VoiceLanguageCode ?? "")
    }
    RefreshItemByScene(t) {
        this.uMr = t, this.uMr <= 0 ? (this.GetItem(2)
            .SetUIActive(!0), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!1)) : (this.GetItem(2)
            .SetUIActive(!1), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!0), t = ResourceUpdateManager_1.ResourceDiffUpdaterManager
            .GetDownLoadSubPackageTableById(this.uMr), HotFixManager_1.HotFixManager.SetLocalText(this
                .GetText(1), t.Title), t = HotFixManager_1.HotFixManager.GetSubPackageSpace(this.uMr), this
            .GetText(3)
            .SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), this.GetExtendToggle(0)
            ?.SetToggleState(1, !0))
    }
    RefreshItemByPlot(t) {
        this.w1p = !0, t ? (this.GetItem(2)
            .SetUIActive(!1), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!0), HotFixManager_1.HotFixManager.SetLocalText(this.GetText(1),
                "HotFixSubPackageClearTips_Plot_Item_Info"), t = HotFixManager_1.HotFixManager
            .GetCanCleanVideoSpace(), this.GetText(3)
            .SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), this.GetExtendToggle(0)
            ?.SetToggleState(1, !0)) : (this.GetItem(2)
            .SetUIActive(!0), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!1))
    }
    RefreshItemByVoice(i) {
        var t;
        (this.hB0 = i) ? (this.GetItem(2)
            .SetUIActive(!1), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!0), (t = (t = LauncherLanguageLib_1.LauncherLanguageLib
                    .GetAllLanguageDefines()
                    .find(t => t.AudioCode === i)) ? ResourceUpdateManager_1.ResourceDiffUpdaterManager
                .GetRoleVoiceLanguageTableById(t.LanguageType) : void 0) ? HotFixManager_1.HotFixManager
            .SetLocalText(this.GetText(1), t.Text) : this.GetText(1)
            .SetText(i), t = (t = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(i)) ? t
            .TotalDiskSize : BigInt(0), this.GetText(3)
            .SetText(HotFixManager_1.HotFixManager.ByteConverter(t)), this.GetExtendToggle(0)
            ?.SetToggleState(1, !0)) : (this.GetItem(2)
            .SetUIActive(!0), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!1))
    }
    SelectItem() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearInfoItem SelectItem", ["this.SceneId", this
                .uMr
            ], ["this.IsVideo", this.w1p]), this.GetItem(5)
            .SetUIActive(!0)
    }
    UnSelectItem() {
        LauncherLog_1.LauncherLog.Info("SubPackageDownLoadMobileClearInfoItem UnSelectItem", ["this.SceneId",
                this.uMr
            ], ["this.IsVideo", this.w1p]), this.GetItem(5)
            .SetUIActive(!1)
    }
    ClickItemOnGamePad() {
        var t = this.uxn ? 0 : 1;
        this.GetExtendToggle(0)
            .SetToggleState(t), this.OnClickToggleCallBack?.(this.uMr, this.w1p, t, this.hB0), this.uxn = 1 == t
    }
}
//# sourceMappingURL=HotFixDownSubPackageDownLoadMobileClearPopView.js.map
