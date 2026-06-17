"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyEditRootView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiLayer_1 = require("../../../../../Ui/UiLayer"),
    CommonTabComponentData_1 = require("../../../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../../../Common/TabComponent/TabComponentWithCaptionItem"),
    TabViewComponent_1 = require("../../../../Common/TabComponent/TabViewComponent"),
    UiCameraInputComponent_1 = require("../../../../Common/UiCamera/UiCameraInputComponent"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    UiCameraAnimationManager_1 = require("../../../../UiCameraAnimation/UiCameraAnimationManager"),
    MotorcycleTabItem_1 = require("../../../Develop/TabItem/MotorcycleTabItem"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiyEditRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yvt = [], this.Ivt = void 0, this.Tvt = void 0, this.L6e = void 0, this.TDe =
            void 0, this.CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent, this
            .dIf = !0, this.mIf = !0, this.rmo = void 0, this.lIg = 0, this._Ig = 0, this.DYg = !1, this.EDp = !
            1, this.IDp = void 0, this.bGp = void 0, this.R6e = (i, t) => {
                var e = new MotorcycleTabItem_1.MotorcycleEditTabItem;
                return e.OnRegisterViewCallback = i => {
                    i && (i.OnTabCameraClick = this.uPg, i.OnSelectItemClick = this.TDp, i
                        .GetLocalPresetData = this.RDp, i.OnEditPresetChanged = this.WQp)
                }, e
            }, this.Bpt = i => {
                var t;
                return !!Info_1.Info.IsInGamepad() || (t = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "panel_interval_time"), !this.L6e) || Time_1.Time.Now - this.L6e >= t
            }, this.pqe = i => {
                this.L6e = Time_1.Time.Now;
                var t = this.yvt[i],
                    e = t.ChildViewName,
                    i = this.Ivt.GetTabItemByIndex(i);
                0 < this._Ig ? (this.Tvt.ToggleCallBack(t, e, i, this._Ig), this._Ig = 0) : this.Tvt
                    .ToggleCallBack(t, e, i), this.rmo = e
            }, this.yqe = i => {
                i = this.yvt[i];
                return new CommonTabData_1.CommonTabData(i.Icon, new CommonTabTitleData_1.CommonTabTitleData(i
                    .TabName))
            }, this.uPg = i => {
                this.lIg = i, this.fIf(i), this.Ezf()
            }, this.TDp = (i, t, e) => {
                this.oSf(i, t, e)
            }, this.WQp = (i, e) => {
                if (this.Ivt && 0 !== this.yvt.length) {
                    let t = void 0;
                    switch (i) {
                        case 1:
                            t = "MotorcycleDiyEditFrameTabView";
                            break;
                        case 2:
                            t = "MotorcycleDiyEditStickerTabView";
                            break;
                        case 3:
                            t = "MotorcycleDiyEditDecorationTabView"
                    }
                    if (void 0 !== t)
                        for (let i = 0; i < this.yvt.length; i++)
                            if (this.yvt[i].ChildViewName === t) {
                                this.Ivt.GetTabItemByIndex(i)
                                    ?.SetSubRedDotVisible(e);
                                break
                            }
                }
            }, this.RDp = () => {
                if (0 !== this.bGp) return this.IDp
            }, this.gIf = () => {
                this.mIf = !this.mIf, this.fIf(3), this.Ezf()
            }, this.sSf = () => {
                this.KQp()
            }, this.tSf = () => {
                this.dIf = !this.dIf;
                const i = this.dIf;
                i ? (this.GetItem(0)
                        .SetUIActive(i), this.PlaySequence("UiIn", () => {}, !0), this.CameraInputComponent
                        .End()) : (this.PlaySequence("UiOut", () => {
                        this.GetItem(0)
                            .SetUIActive(i)
                    }, !0), this.CameraInputComponent.Start(), this.CameraInputComponent.TryActivate()), this
                    .GetItem(0)
                    .SetUIActive(i), this.fIf(this.lIg)
            }, this.CloseClick = () => {
                var i = 0 === this.bGp;
                this.EDp || i ? (i = i ? 511 : 490, (i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(i))
                    .FunctionMap.set(1, () => {
                        var i = {
                            FrameId: this.IDp.FrameId,
                            StickerIds: this.IDp.StickerIds,
                            DecorationIds: this.IDp.DecorateIds
                        };
                        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(i, () => {
                            this.CloseMe()
                        })
                    }), i.FunctionMap.set(2, () => {
                        this.KQp()
                    }), i.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(i)) : this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIExtendToggle],
            [7, UE.UIButtonComponent],
            [5, UE.UIExtendToggle],
            [6, UE.UIDraggableComponent]
        ], this.BtnBindInfo = [
            [3, this.gIf],
            [5, this.tSf],
            [7, this.sSf]
        ]
    }
    OnStart() {
        var i = this.OpenParam;
        i && (this.rmo = i.OpenTabView, this.IDp = i.PresetData, this.bGp = i.CustomMode), this
            .InitTabComponent(), this.GetButton(7)
            .RootUIComp.SetUIActive(!0), this._rm()
    }
    OnBeforeShow() {
        var i;
        this.RIc(), this.F3f(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0), this.Tvt && (i =
                this.Tvt.GetCurrentTabView()) && (i.RefreshItemScrollView(), i.OnTabCameraClick?.(this.lIg)),
            MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.IsMotorCreated() && (i = {
                FrameId: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId(),
                StickerIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!1),
                DecorationIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList(!
                    1)
            }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(i))
    }
    OnBeforeHide() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!1)
    }
    OnHandleReleaseScene() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
    OnBeforeDestroy() {
        this.Ivt && (this.Ivt.Destroy(), this.Ivt = void 0), this.Tvt && (this.Tvt.DestroyTabViewComponent(),
            this.Tvt = void 0)
    }
    InitTabComponent() {
        var i = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe);
        this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), i, this
                .CloseClick), this.L6e = void 0, this.Ivt.SetCanChange(this.Bpt), this.Tvt =
            new TabViewComponent_1.TabViewComponent(this.GetItem(2))
    }
    F3f() {
        var i, t;
        this.DYg || (t = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(
                MotorcycleDiyDefine_1.MOTORCYCLE_DIY_ROOT_VIEW_CAMERA_CONFIG_ID), i = UE
            .KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"), 1)
            .D_K2_GetActorLocation(), t = {
                DragComponent: this.GetDraggable(6),
                CameraSettingConfig: t,
                SourceLocation: i
            }, this.CameraInputComponent.InitData(t), this.DYg = !0)
    }
    async RIc() {
        UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !0);
        var i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetMotorDiyTabList("MotorcycleDiyEditRootView"),
            t = this.yvt.toString() !== i.toString(),
            i = (this.yvt = i, this.yvt.length),
            i = this.Ivt.CreateTabItemDataByLength(i);
        if (await this.Ivt.RefreshTabItemAsync(i, t)
            .finally(() => {
                UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !1)
            }), t) {
            let t = 0;
            for (let i = 0; i < this.yvt.length; i++)
                if (this.yvt[i].ChildViewName === this.rmo) {
                    t = i;
                    break
                } this.Ivt.SelectToggleByIndex(t, !0)
        } else this.Tvt?.SetCurrentTabViewState(!0)
    }
    SwitchToTabPart(t, i) {
        var e = this.yvt.findIndex(i => i.ChildViewName === t); - 1 !== e && (this.lIg = i ?? 0, this.Ivt
            .SelectToggleByIndex(e))
    }
    oSf(i, t, e) {
        i = 2 === i, this.GetExtendToggle(3)
            .RootUIComp.SetUIActive(i && 3 === t), i = this.bDp(), t = 0 === this.bGp;
        this.GetButton(7)
            .SetSelfInteractive(i || t), this.EDp = i
    }
    bDp() {
        var i, t, e, o, r, s;
        return !!this.IDp && (i = (e = ModelManager_1.ModelManager.MotorcycleDiyModel)
            .GetSelectedStickerIdList(), t = e.GetSelectedDecorationIdList(), e = e.GetSelectedFrameId(),
            o = this.IDp.StickerIds ?? [], r = this.IDp.DecorateIds ?? [], s = this.IDp.FrameId ?? 0, !this
            .wDp(i, o) || !this.wDp(t, r) || e !== s)
    }
    wDp(t, e) {
        if (t !== e) {
            if (!t || !e || t.length !== e.length) return !1;
            for (let i = 0; i < t.length; i++)
                if (t[i] !== e[i]) return !1
        }
        return !0
    }
    KQp() {
        0 === this.bGp ? this.QQp()
            .then(i => {
                i && (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "DIYProjectTips02"), this.CloseMe())
            }) : this.LDp()
            .then(i => {
                i && (this.GetButton(7)
                    .SetSelfInteractive(!1), this.EDp = !1, ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("DIYProjectTips04"), this.CloseMe())
            })
    }
    async QQp(i = !1) {
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel,
            e = t.GetSelectedStickerIdList(),
            o = t.GetSelectedDecorationIdList(),
            r = t.GetSelectedFrameId(),
            s = this.IDp.Name;
        return await ControllerHolder_1.ControllerHolder.MotorcycleDiyController
            .CreateMotorOutlookPresetRequestAsync(e, o, r, s) === Protocol_1.Aki.Protocol.Q4n.KRs && (0 <= (e =
                t.GetAllPresetDataList(!0)
                .length - 1) && !i && this.OpenParam.OnNewCustomPresetCreated?.(e), !0)
    }
    async LDp() {
        var i, t, e, o, r;
        return !(!this.EDp || !this.IDp || (i = ModelManager_1.ModelManager.MotorcycleDiyModel
            .GetSelectedStickerIdList(), t = ModelManager_1.ModelManager.MotorcycleDiyModel
            .GetSelectedDecorationIdList(), e = ModelManager_1.ModelManager.MotorcycleDiyModel
            .GetSelectedFrameId(), o = this.IDp.CustomId, r = this.IDp.Name, await ControllerHolder_1
            .ControllerHolder.MotorcycleDiyController.EditMotorOutlookPresetRequestAsync(o, i, t, e,
            r) !== Protocol_1.Aki.Protocol.Q4n.KRs) || (this.IDp.StickerIds = i, this.IDp.DecorateIds =
            t, this.IDp.FrameId = e, 0))
    }
    n8_() {
        this.TDe && (TimerSystem_1.RealTimeTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    Ezf() {
        this.n8_();
        var i = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorDiyChangeBPartDelay");
        void 0 !== i && (UiLayer_1.UiLayer.SetShowMaskLayer("DiyChangeBPartPos", !0), this.TDe = TimerSystem_1
            .RealTimeTimerSystem.Delay(() => {
                this.n8_(), UiLayer_1.UiLayer.SetShowMaskLayer("DiyChangeBPartPos", !1)
            }, 1e3 * i))
    }
    fIf(t) {
        let e = void 0;
        if ("MotorcycleDiyEditFrameTabView" === this.rmo ? e = ConfigManager_1.ConfigManager.MotorDiyConfig
            .GetMotorFramePartConfig() : "MotorcycleDiyEditStickerTabView" === this.rmo ? 0 < t && (e =
                ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(t)) :
            "MotorcycleDiyEditDecorationTabView" === this.rmo && 0 < t && (e = ConfigManager_1.ConfigManager
                .MotorDiyConfig.GetMotorDecorationPartConfig(t)), e && !(e.EditCameraIds.length <= 0)) {
            const o = [];
            (this.dIf ? e.EditCameraIds : e.EditDetailCameraIds)
            .forEach((i, t) => {
                o.push(i)
            });
            let i = o[0];
            3 === t && (i = this.mIf ? o[0] : o[1]), this.CameraInputComponent.CanCameraInput = !this.dIf,
                UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(i, !0, !0,
                    "1001")
        }
    }
    _rm() {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () => {
            0 === this.bGp ? await this.QQp(!0) : await this.LDp()
        })
    }
}
exports.MotorcycleDiyEditRootView = MotorcycleDiyEditRootView;
//# sourceMappingURL=MotorcycleDiyEditRootView.js.map
