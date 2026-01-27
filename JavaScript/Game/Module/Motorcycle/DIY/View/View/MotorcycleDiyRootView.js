"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyRootView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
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
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
class MotorcycleDiyRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yvt = [], this.Ivt = void 0, this.Tvt = void 0, this.L6e = void 0, this.rmo = void 0, this.npf = void 0, this.CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent, this.TDe = void 0, this.Yyf = !0, this.zyf = !0, this.zFf = 0, this.R6e = (e, t) => {
            return new MotorcycleTabItem_1.MotorcycleTabItem
        }, this.Bpt = e => {
            var t;
            return !!Info_1.Info.IsInGamepad() || (t = CommonParamById_1.configCommonParamById.GetIntConfig("panel_interval_time"), !this.L6e) || Time_1.Time.Now - this.L6e >= t
        }, this.pqe = e => {
            this.L6e = Time_1.Time.Now;
            var t = this.yvt[e],
                i = t.ChildViewName,
                e = this.Ivt.GetTabItemByIndex(e);
            this.Tvt.ToggleCallBack(t, i, e), this.rmo = i
        }, this.yqe = e => {
            e = this.yvt[e];
            return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e.TabName))
        }, this.kcf = () => {
            this.npf.SetEnableClick(!1)
        }, this.PVi = (e, t) => {
            this.zFf !== e && (this.zFf = e, this.spf(e, t), this.Jyf(e), this.m6f())
        }, this.Zyf = () => {
            this.zyf = !this.zyf, this.Jyf(3), this.m6f()
        }, this.hpf = () => {
            var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList();
            ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorStickerRequest(e)
        }, this.rpf = () => {
            this.Yyf = !this.Yyf;
            const e = this.Yyf;
            e ? (this.GetItem(0).SetUIActive(e), this.PlaySequence("UiIn", () => {}, !0)) : this.PlaySequence("UiOut", () => {
                this.GetItem(0).SetUIActive(e)
            }, !0), this.Jyf(this.zFf)
        }, this.CloseClick = () => {
            ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectStickerInfo(), this.CloseMe()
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
            [3, this.Zyf],
            [5, this.rpf]
        ]
    }
    async OnBeforeStartAsync() {
        this.InitTabComponent(), this.npf = new ButtonItem_1.ButtonItem, await Promise.all([this.npf.CreateThenShowByActorAsync(this.GetButton(4).RootUIComp.GetOwner()), this.RefreshTabListAsync()]), this.npf.SetFunction(this.hpf), this.npf.SetUiActive(!1)
    }
    OnHandleLoadScene() {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel.CurSkinId,
            t = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerIdList(!1);
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.CreateMotor(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(e, t)
    }
    OnBeforeShow() {
        this.jkf(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0), 0 !== this.zFf && (this.Jyf(this.zFf), this.m6f(), this.Tvt) && "MotorcycleDiyStickerTabView" === this.Tvt.GetCurrentTabViewName() && this.Tvt.GetCurrentTabView()?.RefreshPartScrollView()
    }
    OnAfterShow() {
        this.CameraInputComponent.Start(), this.CameraInputComponent.TryActivate()
    }
    OnBeforeHide() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!1), this.CameraInputComponent.End()
    }
    OnHandleReleaseScene() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
    OnBeforeDestroy() {
        this.Ivt && (this.Ivt.Destroy(), this.Ivt = void 0), this.Tvt && (this.Tvt.DestroyTabViewComponent(), this.Tvt = void 0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.kcf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyOnSelectToggleClick, this.PVi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyInfoUpdate, this.kcf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyOnSelectToggleClick, this.PVi)
    }
    InitTabComponent() {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe);
        this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), e, this.CloseClick), this.L6e = void 0, this.Ivt.SetCanChange(this.Bpt), this.Ivt.SetTabComponentShowState(!1), this.Tvt = new TabViewComponent_1.TabViewComponent(this.GetItem(2))
    }
    jkf() {
        var e = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(MotorcycleDiyDefine_1.MOTORCYCLE_DIY_ROOT_VIEW_CAMERA_CONFIG_ID),
            t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"), 1).D_K2_GetActorLocation(),
            e = {
                DragComponent: this.GetDraggable(6),
                CameraSettingConfig: e,
                SourceLocation: t
            };
        this.CameraInputComponent.InitData(e)
    }
    async RefreshTabListAsync() {
        UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !0);
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetMotorDiyTabList(),
            t = this.yvt.toString() !== e.toString(),
            i = (this.yvt = e, this.yvt.length),
            o = this.Ivt.CreateTabItemDataByLength(i);
        for (let e = 0; e < i; e++) {
            var n = this.yvt[e].ChildViewName;
            o[e].RedDotName = this.GetRedDotName(n)
        }
        if (await this.Ivt.RefreshTabItemAsync(o, t).finally(() => {
                UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !1)
            }), t) {
            let t = 0;
            for (let e = 0; e < this.yvt.length; e++)
                if (this.yvt[e].ChildViewName === this.rmo) {
                    t = e;
                    break
                } this.Ivt.SelectToggleByIndex(t, !0)
        } else this.Tvt?.SetCurrentTabViewState(!0)
    }
    GetRedDotName(e) {
        if ("MotorcycleDiyStickerTabView" === e) return "MotorcycleDiyStickerTab"
    }
    spf(e, t) {
        this.GetExtendToggle(3).RootUIComp.SetUIActive(3 === e)
    }
    n8_() {
        this.TDe && (TimerSystem_1.RealTimeTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    m6f() {
        this.n8_();
        var e = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorDiyChangeBPartDelay");
        void 0 !== e && (UiLayer_1.UiLayer.SetShowMaskLayer("DiyChangeBPartPos", !0), this.TDe = TimerSystem_1.RealTimeTimerSystem.Delay(() => {
            this.n8_(), UiLayer_1.UiLayer.SetShowMaskLayer("DiyChangeBPartPos", !1)
        }, 1e3 * e))
    }
    Jyf(t) {
        var i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(t);
        if (i && !(i.CameraIds.length <= 0)) {
            const o = [];
            (this.Yyf ? i.CameraIds : i.DetailCameraIds).forEach((e, t) => {
                o.push(e)
            });
            let e = o[0];
            3 === t && (e = this.zyf ? o[0] : o[1]), this.CameraInputComponent.CanCameraInput = !this.Yyf, UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(e, !0, !0, "1001")
        }
    }
}
exports.MotorcycleDiyRootView = MotorcycleDiyRootView;
//# sourceMappingURL=MotorcycleDiyRootView.js.map