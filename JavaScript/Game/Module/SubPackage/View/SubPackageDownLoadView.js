"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SubPackageDownLoadView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    VideoResUpdate_1 = require("../../../../Launcher/DiffPatch/Update/VideoResUpdate"),
    NetworkDefine_1 = require("../../../../Launcher/NetworkDefine"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    DynScrollView_1 = require("../../Util/ScrollView/DynScrollView"),
    SubPackageDefine_1 = require("../SubPackageDefine"),
    SubPackageDownLoadDynamicItem_1 = require("./SubPackageDownLoadDynamicItem"),
    SubPackageDownLoadItem_1 = require("./SubPackageDownLoadItem"),
    SubPackageDownLoadVersionTipsView_1 = require("./SubPackageDownLoadVersionTipsView"),
    startTag = new UE.FName("Start"),
    closeTag = new UE.FName("Close");
class SubPackageDownLoadView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.lNm = void 0, this._Nm = void 0, this.bhd = void 0, this
            .Lhd = void 0, this.uNm = void 0, this.cNm = [], this.i$m = 0, this.r$m = [], this.o$m = [], this
            .TDe = void 0, this.zaf = !1, this.tpf = void 0, this.NPn = () => {
                var e = new SubPackageDownLoadItem_1.SubPackageDownLoadItem;
                return e.OnClickCallBack = this.mNm, e.OnClickHelpBtnCallBack = this.fNm, e.OnClickBtnCallBack =
                    this.ipf, this.cNm.push(e), e
            }, this.C5e = () => {
                var e = new SubPackageTab;
                return e.OnClickCallBack = this.Dhd, e
            }, this.mNm = (i, e) => {
                var t = 0 === this.i$m ? this.r$m : this.o$m;
                if (e) {
                    let e = -1;
                    for (const a of t) a.VersionId === i && (e = t.indexOf(a));
                    if (e < 0) return;
                    t[e].IsShowItem = !0;
                    var o = [];
                    for (const n of ConfigManager_1.ConfigManager.SubPackageConfig
                            .GetDownLoadSubPackageListByVersion(i) ?? []) {
                        var r = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
                        r.SubPackageId = n.Id, o.push(r)
                    }
                    o.sort(this.gNm), t.splice(e + 1, 0, ...o)
                } else
                    for (let e = 0; e < t.length; e++) {
                        t[e].VersionId === i && (t[e].IsShowItem = !1);
                        var s = t[e].SubPackageId;
                        s && ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(s)
                            ?.Version === i && (t.splice(e, 1), e--)
                    }
                this.lNm?.RefreshByData(t, !0, !0), this.lNm?.BindLateUpdate(() => {
                    for (const e of this.cNm)
                        if (e.GetData()
                            ?.VersionId === i) {
                            ControllerHolder_1.ControllerHolder.UiNavigationNewController
                                .SetNavigationFocusForView(e.GetInteractItem(), !0, !0);
                            break
                        } this.lNm?.UnBindLateUpdate()
                })
            }, this.CNm = () => {
                var e = [];
                for (const o of 0 === this.i$m ? this.r$m : this.o$m)
                    if (!o.SubPackageId && (e.push(o), o.IsShowItem)) {
                        var i = [];
                        for (const r of ConfigManager_1.ConfigManager.SubPackageConfig
                                .GetDownLoadSubPackageListByVersion(o.VersionId) ?? []) {
                            var t = new SubPackageDefine_1.SubPackageDownLoadDynamicData;
                            t.SubPackageId = r.Id, i.push(t)
                        }
                        i.sort(this.gNm), e.push(...i)
                    } 0 === this.i$m ? (this.r$m = e, this.lNm?.RefreshByData(this.r$m, !0, !0)) : (this.o$m =
                    e, this.lNm?.RefreshByData(this.o$m, !0, !0)), this.lNm?.BindLateUpdate(() => {
                    for (const i of this.cNm) {
                        var e = i.GetData();
                        if (e?.VersionId && e.VersionId === this.tpf?.VersionId || e?.SubPackageId && e
                            .SubPackageId === this.tpf?.SubPackageId) {
                            ControllerHolder_1.ControllerHolder.UiNavigationNewController
                                .SetNavigationFocusForView(i.GetInteractItem(), !0, !0);
                            break
                        }
                    }
                    this.tpf = void 0, this.lNm?.UnBindLateUpdate()
                }), this.nWm()
            }, this.sif = () => {
                this.GetExtendToggle(3)
                    .SetToggleState(1, !0)
            }, this.gNm = (e, i) => {
                var t = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadItemStateById(e
                        .SubPackageId),
                    o = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadItemStateById(i
                        .SubPackageId);
                return t !== o ? t - o : (t = ModelManager_1.ModelManager.SubPackageDownLoadModel
                        .SubPackageDownLoadList.indexOf(e.SubPackageId)) === (o = ModelManager_1.ModelManager
                        .SubPackageDownLoadModel.SubPackageDownLoadList.indexOf(i.SubPackageId)) && -1 === t ? e
                    .SubPackageId - i.SubPackageId : t === o || -1 !== t && -1 !== o ? t !== o ? t - o : e
                    .SubPackageId - i.SubPackageId : o - t
            }, this.hNm = () => {
                this.pNm(), this.nWm()
            }, this.fNm = (e, i) => {
                this._Nm?.RefreshItem(e, i.D_K2_GetComponentLocation()), this._Nm?.SetUiActive(!0)
            }, this.Dhd = (e, i) => {
                this.Lhd?.SetToggleStateForce(0), this.Lhd = e, this.i$m = i, this.vNm(i)
            }, this.tPu = () => {
                var e;
                ModelManager_1.ModelManager.SubPackageDownLoadModel.IsKeyPackageDownLoadingFinish() ? (this
                    .CloseMe(), ControllerHolder_1.ControllerHolder.ResourceManagerController
                    .LoginPrepareResCheckPromise?.SetResult()) : ((e = new ConfirmBoxDefine_1
                        .ConfirmBoxDataNew(397))
                    .FunctionMap.set(1, () => {
                        ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
                    }), e.FunctionMap.set(2, () => {
                        ControllerHolder_1.ControllerHolder.SubPackageController
                            .RestartSubPackageDownLoading(SubPackageDefine_1.KEY_SUBPACKAGE_ID)
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(
                        e))
            }, this.yNm = e => {
                var e = 1 === e;
                LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                    .SubDownLoadAgreeUseCellData, e);
                const i = ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId;
                !e && ModelManager_1.ModelManager.SubPackageDownLoadModel.NetworkListener.GetNetworkType() ===
                    NetworkDefine_1.ENetworkType.Cell && 0 < i && (ControllerHolder_1.ControllerHolder
                        .SubPackageController.StopSubPackageDownLoading(i), (e = new ConfirmBoxDefine_1
                            .ConfirmBoxDataNew(398))
                        .FunctionMap.set(1, () => {
                            ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
                        }), e.FunctionMap.set(2, () => {
                            this.sif(), ControllerHolder_1.ControllerHolder.SubPackageController
                                .RestartSubPackageDownLoading(i)
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(
                            e))
            }, this.ipf = e => {
                this.tpf = e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIVerticalLayout],
            [3, UE.UIExtendToggle],
            [4, UE.UIDynScrollViewComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.tPu],
            [3, this.yNm]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState, this.hNm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority, this
                .CNm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshSubPackUseCellData, this
                .sif)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority, this
            .CNm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState,
            this.hNm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnRefreshSubPackUseCellData, this.sif)
    }
    async OnBeforeStartAsync() {
        this.zaf = LevelSequencePlayer_1.LevelSequencePlayer.GetBanned(), LevelSequencePlayer_1
            .LevelSequencePlayer.SetBanned(!1);
        var e = [],
            i = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.lqe.CreateThenShowByActorAsync(i
                .GetOwner())), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.uNm = new SubPackageDownLoadDynamicItem_1.SubPackageDownLoadDynamicItem, this.lNm =
            new DynScrollView_1.DynamicScrollView(this.GetUIDynScrollViewComponent(4), this.GetItem(8), this
                .uNm, this.NPn), e.push(this.lNm.Init()), this.bhd = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(2), this.C5e), this._Nm = new SubPackageDownLoadVersionTipsView_1
            .SubPackageDownLoadVersionTipsView, e.push(this._Nm.CreateByResourceIdAsync("UiItem_TipsInfo1", this
                .GetItem(7))), await Promise.all(e)
    }
    OnStart() {
        ModelManager_1.ModelManager.SubPackageDownLoadModel.UpdaterDownLoadSize(), ModelManager_1.ModelManager
            .SubPackageDownLoadModel.UpdaterFinishState(), ControllerHolder_1.ControllerHolder
            .ResourceManagerController.ChangeHttpTickFrequency();
        var i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .SubDownLoadAgreeUseCellData) ?? !1;
        this.GetExtendToggle(3)
            .SetToggleState(i ? 1 : 0);
        const t = this.OpenParam,
            o = [];
        for (const s of t?.SubPackageIdList ?? []) s && o.push(s);
        this.bhd?.RefreshByData([0, 1], () => {
            if (t && 0 < o.length)
                for (const e of o)
                    if (e)
                        if (4 === ConfigManager_1.ConfigManager.SubPackageConfig
                            .GetDownLoadSubPackageById(e)
                            ?.Type) return void this.bhd?.GetLayoutItemByIndex(1)
                            ?.SelectToggle();
            this.bhd?.GetLayoutItemByIndex(0)
                ?.SelectToggle()
        });
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetLogoPathByLanguage("LoginLogo");
        this.SetTextureByPath(i, this.GetTexture(1)), ModelManager_1.ModelManager.SubPackageDownLoadModel
            .IsKeyPackageDownLoadingNone() ? ControllerHolder_1.ControllerHolder.SubPackageController
            .AutoDownLoadKeySubPackage() : ModelManager_1.ModelManager.SubPackageDownLoadModel
            .IsKeyPackageDownLoadingFinish() && 0 < o.length && ControllerHolder_1.ControllerHolder
            .SubPackageController.PrioritySubPackageDownLoading(o), this.TDe = TimerSystem_1.GameplayTimerSystem
            .Forever(() => {
                this.WF1()
            }, TimeUtil_1.TimeUtil.InverseMillisecond), t ? (this.lqe?.SetCloseBtnActive(t.IsShowCloseBtn), this
                .GetButton(5)
                .RootUIComp?.SetUIActive(!t.IsShowCloseBtn), this.GetText(9)
                .SetUIActive(!t.IsShowCloseBtn)) : (this.lqe?.SetCloseBtnActive(!0), this.GetButton(5)
                .RootUIComp?.SetUIActive(!1), this.GetText(9)
                .SetUIActive(!1)), this.pNm(), this.nWm();
        const [e, r] = ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckGuideQuestNeedDownLoad();
        i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .SubPackageRecommendConfirmShown) ?? !1;
        if (e && !i) {
            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .SubPackageRecommendConfirmShown, !0);
            i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(531);
            let e = BigInt(0);
            for (const a of r) e += ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageSpace(a);
            i.SetTextArgs(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(e)), i.FunctionMap
                .set(2, () => {
                    ControllerHolder_1.ControllerHolder.SubPackageController.PrioritySubPackageDownLoading(
                        r)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowNetWorkConfirmBoxView(i)
        }
        this.AniPlay(startTag)
    }
    WF1() {
        for (const e of this.cNm) e.RefreshDownLoadState()
    }
    pNm() {
        var e = VideoResUpdate_1.VideoResUpdate.GetFreeSpace();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "SubPackageDownLoad_FreeSpace", ModelManager_1
            .ModelManager.SubPackageDownLoadModel.ByteConverter(e))
    }
    OnBeforeHide() {
        this.AniPlay(closeTag)
    }
    OnBeforeDestroy() {
        LevelSequencePlayer_1.LevelSequencePlayer.SetBanned(this.zaf), ControllerHolder_1.ControllerHolder
            .ResourceManagerController.RestoreHttpTickFrequency(), this.TDe && (TimerSystem_1
                .GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    vNm(e) {
        0 === e ? (this.r$m.length <= 0 && (this.r$m = ModelManager_1.ModelManager.SubPackageDownLoadModel
            .GetKeySubPackageData()), this.lNm?.RefreshByData(this.r$m, !0, !0)) : 1 === e && (this.o$m
            .length <= 0 && (this.o$m = ModelManager_1.ModelManager.SubPackageDownLoadModel
                .GetExpendSubPackageData()), this.lNm?.RefreshByData(this.o$m, !0, !0))
    }
    nWm() {
        var e = ModelManager_1.ModelManager.SubPackageDownLoadModel.IsKeyPackageDownLoadingFinish();
        this.GetButton(5)
            ?.SetSelfInteractive(e)
    }
    AniPlay(e) {
        this.GetItem(10)
            ?.GetOwner()
            ?.GetComponentsByTag(UE.UIInturnAnimController.StaticClass(), e)
            .Get(0)
            .Play()
    }
}
exports.SubPackageDownLoadView = SubPackageDownLoadView;
class SubPackageTab extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.a8e = 0, this.OnClickCallBack = void 0, this.N8e = () => {
            this.OnClickCallBack?.(this.GetExtendToggle(0), this.a8e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    Refresh(e, i, t) {
        0 === e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "SubPackageDownLoad_Key_Tab"), 1 ===
            e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "SubPackageDownLoad_Expend_Tab"), this
            .a8e = e
    }
    SelectToggle() {
        this.GetExtendToggle(0)
            .SetToggleState(1, !0)
    }
}
//# sourceMappingURL=SubPackageDownLoadView.js.map
