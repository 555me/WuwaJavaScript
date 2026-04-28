"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleOrnamentShowView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiCameraInputComponent_1 = require("../Common/UiCamera/UiCameraInputComponent"),
    UiCameraControlRotationComponent_1 = require("../UiCamera/UiCameraComponent/UiCameraControlRotationComponent"),
    UiCameraManager_1 = require("../UiCamera/UiCameraManager"),
    UiCameraAnimationManager_1 = require("../UiCameraAnimation/UiCameraAnimationManager"),
    UiCameraHandleData_1 = require("../UiCameraAnimation/UiCameraContext/UiCameraHandleData"),
    UiSceneManager_1 = require("../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../UiModel/UiModelUtil"),
    LguiUtil_1 = require("../Util/LguiUtil");
class RoleOrnamentShowView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.BIl = void 0, this.HHC = void 0, this.CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent, this.lqe = void 0, this.dmo = void 0, this.$Ge = () => {
            this.CloseMe()
        }, this.Lyl = () => {
            const i = this.GetItem(28).bIsUIActive;
            i ? this.PlaySequence("UiOut", () => {
                this.IsDestroyOrDestroying || this.GetItem(28).SetUIActive(!i)
            }, !0) : (this.GetItem(28).SetUIActive(!i), this.PlaySequence("UiIn", () => {}, !0)), this.GetItem(54)?.SetUIActive(i), this.x11(), this.UKC()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIExtendToggle],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIExtendToggle],
            [9, UE.UIItem],
            [10, UE.UIHorizontalLayout],
            [11, UE.UIItem],
            [14, UE.UITexture],
            [12, UE.UIText],
            [13, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIText],
            [17, UE.UIButtonComponent],
            [18, UE.UIItem],
            [19, UE.UIText],
            [20, UE.UIItem],
            [21, UE.UIText],
            [22, UE.UITexture],
            [23, UE.UITexture],
            [24, UE.UITexture],
            [25, UE.UIItem],
            [26, UE.UITexture],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIDraggableComponent],
            [30, UE.UITexture],
            [31, UE.UIExtendToggle],
            [32, UE.UIItem],
            [33, UE.UIItem],
            [34, UE.UITexture],
            [35, UE.UIText],
            [36, UE.UITexture],
            [37, UE.UIText],
            [45, UE.UIItem],
            [46, UE.UIItem],
            [51, UE.UIItem],
            [54, UE.UIItem],
            [55, UE.UITexture]
        ], this.BtnBindInfo = [
            [1, this.Lyl]
        ]
    }
    OnStart() {
        this.Fq(), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.$Ge), this.lqe.SetTitleLocalText("UiDynamicTab_222_TabName"), this.lqe.SetTitleIcon("/Game/Aki/UI/UIResources/Common/Atlas/TabIcon/SP_IconRoleAccessoriesSkin.SP_IconRoleAccessoriesSkin"), this.lqe.SetHelpBtnActive(!1), this.GetItem(7).SetUIActive(!1), this.GetItem(25).SetUIActive(!1), this.GetItem(13).SetUIActive(!1), this.GetButton(2).RootUIComp.SetUIActive(!1), this.GetItem(45)?.SetUIActive(!1), this.GetItem(46)?.SetUIActive(!1), this.GetItem(54)?.SetUIActive(!1), this.GetButton(3)?.RootUIComp.SetUIActive(!1), this.GetButton(4)?.RootUIComp.SetUIActive(!1), this.GetItem(51)?.SetUIActive(!1), this.GetItem(9).SetUIActive(!1), this.GetTexture(55).SetUIActive(!0)
    }
    OnHandleLoadScene() {
        this.jHC(), this.F3f()
    }
    OnBeforeDestroy() {
        UiCameraManager_1.UiCameraManager.Get().DestroyUiCameraComponent(UiCameraControlRotationComponent_1.UiCameraControlRotationComponent), UiSceneManager_1.UiSceneManager.DestroyRoleSystemRoleActor(this.dmo), this.dmo = void 0
    }
    OnBeforeShow() {
        this.x11(!1), this.Og(), this.CameraInputComponent.Start(), this.CameraInputComponent.TryActivate(), this.DKC()
    }
    OnBeforeHide() {
        this.CameraInputComponent.End()
    }
    Fq() {
        this.HHC = this.OpenParam.OrnamentId;
        let i = this.OpenParam.SkinId;
        if (void 0 === i) {
            var e = ModelManager_1.ModelManager.RoleOrnamentModel.GetRoleOrnamentData(this.HHC).GetRoleSkinIds();
            for (const t of e) {
                var a = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(t).GetRoleId();
                if (!ModelManager_1.ModelManager.RoleModel.IsMainRole(a)) {
                    i = t;
                    break
                }
                if (ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(a).Gender === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender()) {
                    i = t;
                    break
                }
            }
            this.BIl = i ?? e[0]
        }
    }
    jHC() {
        this.dmo = UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(12);
        (this.dmo?.Model?.CheckGetComponent(1))?.SetTransformByTag("RoleCase");
        var i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(this.BIl);
        ControllerHolder_1.ControllerHolder.RoleController.RefreshUiSceneRoleActorByConfigId(i.GetRoleId(), i.GetItemId(), () => {
            this.zqC()
        })
    }
    x11(i = !0) {
        let e = "";
        var a = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.HHC),
            t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(this.BIl),
            a = this.xKC() ? a.HideUiCamera : a.UiCamera,
            t = (e = !ModelManager_1.ModelManager.RoleModel.IsMainRole(t.RoleId) || 1 === ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(t.RoleId).Gender ? a[0] : a[1], UiCameraHandleData_1.UiCameraHandleData.NewByHandleName(e));
        i ? (UiLayer_1.UiLayer.SetShowMaskLayer("RoleOrnamentShowView", !0), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(t, !0, !0, "1001", !0, () => {
            UiLayer_1.UiLayer.SetShowMaskLayer("RoleOrnamentShowView", !1)
        })) : UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(t, !1, !1)
    }
    U9m() {
        var i = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.HHC);
        let e = this.xKC() ? i.HideUiCameraConfig : i.UiCameraConfig;
        e = e || ConfigManager_1.ConfigManager.PayShopConfig.GetBuySkinDetailRoleCameraConfigId();
        var i = this.xKC() ? i.HideUiCameraOffsetConfig : i.UiCameraOffsetConfig,
            a = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(e),
            i = i ? ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraOffsetConfig(i) : void 0,
            t = this.dmo.D_K2_GetActorLocation();
        return {
            DragComponent: this.GetDraggable(29),
            CameraSettingConfig: a,
            CameraOffsetConfig: i,
            SourceLocation: t
        }
    }
    F3f() {
        var i = this.U9m();
        this.CameraInputComponent.InitData(i), this.CameraInputComponent.CanCameraInput = this.BKC()
    }
    UKC() {
        var i = this.U9m();
        this.CameraInputComponent.UpdateData(i), this.CameraInputComponent.CanCameraInput = this.BKC()
    }
    Og() {
        var i;
        this.HHC && (i = ModelManager_1.ModelManager.RoleOrnamentModel.GetRoleOrnamentData(this.HHC), this.GetItem(33).SetUIActive(!1), this.GetItem(32).SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i.GetName()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), i.GetTypeDescription()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), i.GetBgDescription()), this.SetTextureByPath(i.GetPreviewTextureInBuyView(), this.GetTexture(23)), this.SetTextureByPath(i.GetBuyPreviewQualityBgPath(), this.GetTexture(22)), this.GetItem(18).SetUIActive(!1), this.GetItem(20).SetUIActive(!1))
    }
    zqC() {
        var i = [UiModelUtil_1.UiModelUtil.BuildOrnamentModelContext(this.BIl, this.HHC)];
        this.dmo.Model?.CheckGetComponent(24)?.RefreshModels(i)
    }
    BKC() {
        var i = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.HHC);
        return this.xKC() ? i.AllowHideUiCameraRotate : i.AllowUiCameraRotate
    }
    xKC() {
        return 1 === this.GetExtendToggle(1).GetToggleState()
    }
    DKC() {
        ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(this.HHC).UiRoleState && ControllerHolder_1.ControllerHolder.RoleController.PlayRoleMontage(13)
    }
}
exports.RoleOrnamentShowView = RoleOrnamentShowView;
//# sourceMappingURL=RoleOrnamentShowView.js.map