"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubPackageDownLoadMobileClearPopView = void 0;
const UE = require("ue"),
    LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem"),
    RoleVoiceLanguageByLanguageId_1 = require("../../../../Core/Define/ConfigQuery/RoleVoiceLanguageByLanguageId"),
    LanguageUpdateManager_1 = require("../../../../Launcher/Update/LanguageUpdateManager"),
    LauncherLanguageLib_1 = require("../../../../Launcher/Util/LauncherLanguageLib"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ReconnectDefine_1 = require("../../ReConnect/ReconnectDefine"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    SubPackageController_1 = require("../SubPackageController"),
    SubPackageDefine_1 = require("../SubPackageDefine"),
    SubPackageDownLoadVersionTipsView_1 = require("./SubPackageDownLoadVersionTipsView"),
    mbBytes = BigInt(1048576);
class SubPackageDownLoadMobileClearPopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.v1p = void 0, this.y1p = new Set, this.S1p = !1, this.sB0 = new Set, this
            ._Nm = void 0, this.M1p = 0, this.E1p = () => {
                var e = new SubPackageDownLoadMobileClearItem;
                return e.OnClickToggleCallBack = this.I1p, e.OnClickHelpBtnCallBack = this.pcr, e
            }, this.T1p = e => {
                1 === e ? LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .SubDownLoadClearOnLogin, !0) : 0 === e && LocalStorage_1.LocalStorage.SetPlayer(
                    LocalStorageDefine_1.ELocalStoragePlayerKey.SubDownLoadClearOnLogin, !1)
            }, this.L3e = () => {
                var e;
                0 < this.y1p.size ? ModelManager_1.ModelManager.GameModeModel.IsMulti ? ControllerHolder_1
                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ConnectBanCleanResource") : ((
                            e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(488))
                        .IsEscViewTriggerCallBack = !1, e.FunctionMap.set(2, () => {
                            ControllerHolder_1.ControllerHolder.SubPackageController.ClearSubPackage([...
                                    this.y1p
                                ], this.S1p), this.sB0.size, ControllerHolder_1.ControllerHolder
                                .ScrollingTipsController.ShowTipsByTextId("ClearBlockFinishTips"),
                                ControllerHolder_1.ControllerHolder.ReConnectController.Logout(
                                    ReconnectDefine_1.ELogoutReason.ClearBlockReLogin), this.CloseMe(),
                                UiManager_1.UiManager.IsViewShow("SubPackageDownLoadFreeSpaceTipsView") &&
                                UiManager_1.UiManager.CloseView("SubPackageDownLoadFreeSpaceTipsView"),
                                UiManager_1.UiManager.IsViewShow("SubPackageDownLoadView") && UiManager_1
                                .UiManager.CloseView("SubPackageDownLoadView")
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(
                            e)) : (this.S1p && ControllerHolder_1.ControllerHolder.SubPackageController
                        .ClearSubPackage([], this.S1p), this.sB0.size, ControllerHolder_1.ControllerHolder
                        .ScrollingTipsController.ShowTipsByTextId("ClearBlockFinishTips"), this.CloseMe())
            }, this.I1p = (e, i, t, a) => {
                1 === t ? e ? this.y1p.add(e) : i ? this.S1p = !0 : a && this.sB0.add(a) : e ? this.y1p.delete(
                    e) : i ? this.S1p = !1 : a && this.sB0.delete(a), this.ZGe()
            }, this.pcr = (e, i) => {
                this._Nm?.RefreshItemByClearType(e, i.D_K2_GetComponentLocation()), this._Nm?.SetUiActive(!0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIExtendToggle],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.L3e],
            [1, this.T1p]
        ]
    }
    async OnBeforeStartAsync() {
        this._Nm = new SubPackageDownLoadVersionTipsView_1.SubPackageDownLoadVersionTipsView, await this._Nm
            .CreateByResourceIdAsync("UiItem_TipsInfo1", this.RootItem)
    }
    OnStart() {
        this.v1p = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this
            .E1p), this.v1p.RefreshByData(this.R1p(), () => {
                this.ZGe()
            });
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .SubDownLoadClearOnLogin);
        this.GetExtendToggle(1)
            .SetToggleState(e ? 1 : 0), SubPackageController_1.SubPackageController.MobileResCleanUpTraceId =
            Math.floor(1e6 * Math.random()), SubPackageController_1.SubPackageController
            .ReportInitialMobileResCleanUpViewLogEvent(this.M1p / Number(mbBytes), 3)
    }
    R1p() {
        var e = [],
            i = {
                TitleId: 3
            },
            i = (i.HaveVideoCanClear = this.W5p(), e.push(i), {
                TitleId: 2
            }),
            i = (i.SceneIdList = this.K5p(), e.push(i), {
                TitleId: 5
            });
        return i.VoiceLanguageCodeList = this.aB0(), e.push(i), e
    }
    K5p() {
        var e = [];
        for (const t of ModelManager_1.ModelManager.SubPackageDownLoadModel.GetCanCleanSceneIdList()) {
            var i = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageHaveDownLoadSpace(t);
            i && (e.push(t), this.M1p += Number(i))
        }
        return e.length <= 0 && e.push(-1), e
    }
    W5p() {
        var e = Number(ModelManager_1.ModelManager.SubPackageDownLoadModel.GetCanCleanVideoSpace());
        return this.M1p += e, 0 < e
    }
    aB0() {
        var e = [],
            i = LanguageSystem_1.LanguageSystem.PackageAudio,
            t = LauncherLanguageLib_1.LauncherLanguageLib.GetAllLanguageDefines(),
            a = new Set;
        for (const s of t) {
            var r, o = s.AudioCode;
            a.has(o) || (a.add(o), o !== i && (r = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(
                o)) && 2 === r.Status && (e.push(o), this.M1p += Number(r.TotalDiskSize)))
        }
        return e.length <= 0 && e.push(""), e
    }
    ZGe() {
        this.GetButton(0)
            .SetSelfInteractive(0 < this.y1p.size || this.S1p || 0 < this.sB0.size);
        let e = this.S1p ? Number(ModelManager_1.ModelManager.SubPackageDownLoadModel.GetCanCleanVideoSpace()) :
            0;
        for (const t of this.y1p) e += Number(ModelManager_1.ModelManager.SubPackageDownLoadModel
            .GetSubPackageHaveDownLoadSpace(t));
        for (const a of this.sB0) {
            var i = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(a);
            i && (e += Number(i.TotalDiskSize))
        }
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "SubPackageClearButton", ModelManager_1
            .ModelManager.SubPackageDownLoadModel.ByteConverter(e), ModelManager_1.ModelManager
            .SubPackageDownLoadModel.ByteConverter(this.M1p))
    }
}
exports.SubPackageDownLoadMobileClearPopView = SubPackageDownLoadMobileClearPopView;
class SubPackageDownLoadMobileClearItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickHelpBtnCallBack = void 0, this.OnClickToggleCallBack = void 0, this
            .Q5p = void 0, this.gLt = void 0, this.Tnp = () => {
                var e = new SubPackageDownLoadMobileClearInfoItem;
                return e.OnClickToggleCallBack = this.OnClickToggleCallBack, e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.gLt = new SubPackageDownLoadMobileClearTitleItem, e.push(this.gLt.CreateByActorAsync(this.GetItem(
                    0)
                .GetOwner())), await Promise.all(e), this.gLt.OnClickHelpBtnCallBack = this
            .OnClickHelpBtnCallBack, this.Q5p = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1),
                this.Tnp)
    }
    Refresh(e, i, t) {
        this.gLt?.RefreshItem(e.TitleId), this.gLt?.SetUiActive(!0);
        var a = [];
        if (3 === e.TitleId) {
            var r = {
                Type: e.TitleId,
                HaveVideoCanClear: e.HaveVideoCanClear
            };
            a.push(r)
        } else if (2 === e.TitleId)
            for (const n of e.SceneIdList ?? []) {
                var o = {
                    Type: e.TitleId,
                    SceneId: n
                };
                a.push(o)
            } else if (5 === e.TitleId)
                for (const h of e.VoiceLanguageCodeList ?? []) {
                    var s = {
                        Type: e.TitleId,
                        VoiceLanguageCode: h
                    };
                    a.push(s)
                }
        this.Q5p?.RefreshByData(a)
    }
}
class SubPackageDownLoadMobileClearTitleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickHelpBtnCallBack = void 0, this.b1p = 0, this.pcr = () => {
            this.OnClickHelpBtnCallBack?.(this.b1p, this.GetButton(1)
                .RootUIComp)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.pcr]
        ]
    }
    RefreshItem(e) {
        this.b1p = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "SubPackageClearTipsTitle_" +
            SubPackageDefine_1.clearTypeToTipsNumber[this.b1p])
    }
}
class SubPackageDownLoadMobileClearInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickToggleCallBack = void 0, this.uMr = void 0, this.w1p = !1, this.hB0 =
            void 0, this.kqe = e => {
                this.OnClickToggleCallBack?.(this.uMr, this.w1p, e, this.hB0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(e, i, t) {
        this.uMr = void 0, this.w1p = !1, this.hB0 = void 0, 3 === e.Type && this.RefreshItemByPlot(e
                .HaveVideoCanClear ?? !1), 2 === e.Type && this.RefreshItemByScene(e.SceneId ?? 0), 5 === e
            .Type && this.RefreshItemByVoice(e.VoiceLanguageCode ?? "")
    }
    RefreshItemByScene(e) {
        this.uMr = e, this.uMr <= 0 ? (this.GetItem(2)
            .SetUIActive(!0), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!1)) : (this.GetItem(2)
            .SetUIActive(!1), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!0), e = ConfigManager_1.ConfigManager.SubPackageConfig
            .GetDownLoadSubPackageById(this.uMr), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e
                .Title), e = ModelManager_1.ModelManager.SubPackageDownLoadModel
            .GetSubPackageHaveDownLoadSpace(this.uMr), this.GetText(3)
            .SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e)), this
            .GetExtendToggle(0)
            ?.SetToggleState(1, !0))
    }
    RefreshItemByPlot(e) {
        this.w1p = !0, e ? (this.GetItem(2)
            .SetUIActive(!1), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "SubPackageClearTips_Plot_Item_Info"), e = ModelManager_1.ModelManager
            .SubPackageDownLoadModel.GetCanCleanVideoSpace(), this.GetText(3)
            .SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e)), this
            .GetExtendToggle(0)
            ?.SetToggleState(1, !0)) : (this.GetItem(2)
            .SetUIActive(!0), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!1))
    }
    RefreshItemByVoice(i) {
        var e;
        (this.hB0 = i) ? (this.GetItem(2)
            .SetUIActive(!1), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!0), (e = (e = LauncherLanguageLib_1.LauncherLanguageLib
                    .GetAllLanguageDefines()
                    .find(e => e.AudioCode === i)) ? RoleVoiceLanguageByLanguageId_1
                .configRoleVoiceLanguageByLanguageId.GetConfig(e.LanguageType) : void 0) ? LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), e.Text) : this.GetText(1)
            .SetText(i), e = (e = LanguageUpdateManager_1.LanguageUpdateManager.GetUpdater(i)) ? e
            .TotalDiskSize : BigInt(0), this.GetText(3)
            .SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e)), this
            .GetExtendToggle(0)
            ?.SetToggleState(1, !0)) : (this.GetItem(2)
            .SetUIActive(!0), this.GetExtendToggle(0)
            .RootUIComp.SetUIActive(!1))
    }
}
//# sourceMappingURL=SubPackageDownLoadMobileClearPopView.js.map
