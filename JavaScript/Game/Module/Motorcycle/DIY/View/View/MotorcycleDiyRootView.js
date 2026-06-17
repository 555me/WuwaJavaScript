"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyRootView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiLayer_1 = require("../../../../../Ui/UiLayer"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    CommonTabComponentData_1 = require("../../../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../../../Common/TabComponent/TabComponentWithCaptionItem"),
    TabViewComponent_1 = require("../../../../Common/TabComponent/TabViewComponent"),
    UiCameraInputComponent_1 = require("../../../../Common/UiCamera/UiCameraInputComponent"),
    UiCameraAnimationManager_1 = require("../../../../UiCameraAnimation/UiCameraAnimationManager"),
    MotorcycleTabItem_1 = require("../../../Develop/TabItem/MotorcycleTabItem"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiyRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yvt = [], this.Ivt = void 0, this.Tvt = void 0, this.L6e = void 0, this.TDe =
            void 0, this.rSf = void 0, this.CameraInputComponent = new UiCameraInputComponent_1
            .UiCameraInputComponent, this.dIf = !0, this.mIf = !0, this.rmo = void 0, this.lIg = 0, this._Ig =
            0, this.SHg = !1, this.DYg = !1, this.R6e = (e, t) => {
                var i = new MotorcycleTabItem_1.MotorcycleTabItem;
                return i.OnRegisterViewCallback = e => {
                    e && (e.OnTabCameraClick = this.uPg, e.OnSelectItemClick = this.TDp)
                }, i
            }, this.uPg = e => {
                this.lIg = e, this.fIf(e), this.Ezf()
            }, this.Bpt = e => {
                var t;
                return !!Info_1.Info.IsInGamepad() || (t = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "panel_interval_time"), !this.L6e) || Time_1.Time.Now - this.L6e >= t
            }, this.pqe = e => {
                this.L6e = Time_1.Time.Now;
                var t = this.yvt[e],
                    i = t.ChildViewName,
                    e = this.Ivt.GetTabItemByIndex(e);
                0 < this._Ig ? (this.Tvt.ToggleCallBack(t, i, e, this._Ig), this._Ig = 0) : this.Tvt
                    .ToggleCallBack(t, i, e), this.rmo = i
            }, this.yqe = e => {
                e = this.yvt[e];
                return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e
                    .TabName))
            }, this.Kmf = () => {
                this.rSf.SetEnableClick(!1)
            }, this.TDp = (e, t, i) => {
                this.oSf(e, t, i)
            }, this.gIf = () => {
                this.mIf = !this.mIf, this.fIf(3), this.Ezf()
            }, this.sSf = () => {
                var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList();
                ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorStickerRequest(e)
            }, this.tSf = () => {
                this.dIf = !this.dIf;
                const e = this.dIf;
                e ? (this.GetItem(0)
                        .SetUIActive(e), this.PlaySequence("UiIn", () => {}, !0), this.CameraInputComponent
                        .End()) : (this.PlaySequence("UiOut", () => {
                        this.GetItem(0)
                            .SetUIActive(e)
                    }, !0), this.CameraInputComponent.Start(), this.CameraInputComponent.TryActivate()), this
                    .fIf(this.lIg)
            }, this.CloseClick = () => {
                this.SHg ? (ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo(),
                    MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadEquippedMotor(() => {
                        this.CloseMe()
                    })) : this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIExtendToggle],
            [4, UE.UIButtonComponent],
            [5, UE.UIExtendToggle],
            [6, UE.UIDraggableComponent]
        ], this.BtnBindInfo = [
            [3, this.gIf],
            [5, this.tSf]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        e && (this.rmo = e.OpenTabView, this._Ig = e.PartTabIndex ?? 0, this.SHg = e.IsNeedResetMotor ?? !1),
            this.InitTabComponent(), this.rSf = new ButtonItem_1.ButtonItem, await this.rSf
            .CreateThenShowByActorAsync(this.GetButton(4)
                .RootUIComp.GetOwner()), this.rSf.SetFunction(this.sSf), this.rSf.SetUiActive(!1)
    }
    OnHandleLoadScene() {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId(),
            t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!1),
            i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList(!1),
            e = (MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.CreateMotor(), {
                FrameId: e,
                StickerIds: t,
                DecorationIds: i
            });
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(e)
    }
    OnBeforeShow() {
        var e;
        this.RefreshTabListAsync(), this.F3f(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0),
            this.Tvt && (e = this.Tvt.GetCurrentTabView()) && (e.RefreshItemScrollView(), e.OnTabCameraClick?.(
                this.lIg)), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.IsMotorCreated() && (e = {
                FrameId: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId(),
                StickerIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!1),
                DecorationIds: ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationIdList(!
                    1)
            }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(e))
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
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.Kmf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.Kmf)
    }
    InitTabComponent() {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe);
        this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), e, this
                .CloseClick), this.L6e = void 0, this.Ivt.SetCanChange(this.Bpt), this.Tvt =
            new TabViewComponent_1.TabViewComponent(this.GetItem(2))
    }
    F3f() {
        var e, t;
        this.DYg || (t = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(
                MotorcycleDiyDefine_1.MOTORCYCLE_DIY_ROOT_VIEW_CAMERA_CONFIG_ID), e = UE
            .KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"), 1)
            .D_K2_GetActorLocation(), t = {
                DragComponent: this.GetDraggable(6),
                CameraSettingConfig: t,
                SourceLocation: e
            }, this.CameraInputComponent.InitData(t), this.DYg = !0)
    }
    async RefreshTabListAsync() {
        UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !0);
        var e, t, i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetMotorDiyTabList(
            "MotorcycleDiyRootView"),
            o = this.yvt.toString() !== i.toString(),
            r = (this.yvt = i, this.yvt.length),
            a = this.Ivt.CreateTabItemDataByLength(r);
        for (let e = 0; e < r; e++) {
            var n = this.yvt[e].ChildViewName;
            a[e].RedDotName = this.GetRedDotName(n)
        }
        await this.Ivt.RefreshTabItemAsync(a, o)
            .finally(() => {
                UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !1)
            });
        for ([e, t] of this.Ivt.GetTabItemMap()) {
            var s = this.yvt[e].ChildViewName,
                s = this.GetPreviewRedDotName(s);
            s && t.BindPreviewRedDot(s)
        }
        if (o) {
            let t = 0;
            for (let e = 0; e < this.yvt.length; e++)
                if (this.yvt[e].ChildViewName === this.rmo) {
                    t = e;
                    break
                } this.Ivt.SelectToggleByIndex(t, !0)
        } else this.Tvt?.SetCurrentTabViewState(!0)
    }
    GetRedDotName(e) {
        return "MotorcycleDiyFrameTabView" === e ? "MotorcycleDiyFrameTab" : "MotorcycleDiyStickerTabView" ===
            e ? "MotorcycleDiyStickerTab" : "MotorcycleDiyDecorationTabView" === e ?
            "MotorcycleDiyDecorationTab" : void 0
    }
    GetPreviewRedDotName(e) {
        return "MotorcycleDiyFrameTabView" === e ? "MotorcycleDiyFramePreTab" :
            "MotorcycleDiyStickerTabView" === e ? "MotorcycleDiyStickerPreTab" :
            "MotorcycleDiyDecorationTabView" === e ? "MotorcycleDiyDecorationPreTab" : void 0
    }
    oSf(e, t, i) {
        3 === e || 1 === e ? this.GetExtendToggle(3)
            .RootUIComp.SetUIActive(!1) : this.GetExtendToggle(3)
            .RootUIComp.SetUIActive(3 === t)
    }
    n8_() {
        this.TDe && (TimerSystem_1.RealTimeTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    Ezf() {
        this.n8_();
        var e = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorDiyChangeBPartDelay");
        void 0 !== e && (UiLayer_1.UiLayer.SetShowMaskLayer("DiyChangeBPartPos", !0), this.TDe = TimerSystem_1
            .RealTimeTimerSystem.Delay(() => {
                this.n8_(), UiLayer_1.UiLayer.SetShowMaskLayer("DiyChangeBPartPos", !1)
            }, 1e3 * e))
    }
    fIf(t) {
        let i = void 0;
        if ("MotorcycleDiyFrameTabView" === this.rmo ? i = ConfigManager_1.ConfigManager.MotorDiyConfig
            .GetMotorFramePartConfig() : "MotorcycleDiyStickerTabView" === this.rmo ? 0 < t && (i =
                ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(t)) :
            "MotorcycleDiyDecorationTabView" === this.rmo && 0 < t && (i = ConfigManager_1.ConfigManager
                .MotorDiyConfig.GetMotorDecorationPartConfig(t)), i && !(i.CameraIds.length <= 0)) {
            const o = [];
            (this.dIf ? i.CameraIds : i.DetailCameraIds)
            .forEach((e, t) => {
                o.push(e)
            });
            let e = o[0];
            3 === t && (e = this.mIf ? o[0] : o[1]), this.CameraInputComponent.CanCameraInput = !this.dIf,
                UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(e, !0, !0,
                    "1001")
        }
    }
}
exports.MotorcycleDiyRootView = MotorcycleDiyRootView;
//# sourceMappingURL=MotorcycleDiyRootView.js.map
