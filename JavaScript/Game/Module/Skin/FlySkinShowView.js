"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlySkinShowView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    EffectUtil_1 = require("../../Utils/EffectUtil"),
    UiCameraInputComponent_1 = require("../Common/UiCamera/UiCameraInputComponent"),
    HelpController_1 = require("../Help/HelpController"),
    UiCameraControlRotationComponent_1 = require("../UiCamera/UiCameraComponent/UiCameraControlRotationComponent"),
    UiCameraManager_1 = require("../UiCamera/UiCameraManager"),
    UiCameraAnimationManager_1 = require("../UiCameraAnimation/UiCameraAnimationManager"),
    UiSceneManager_1 = require("../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../UiModel/UiModelUtil"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    SkinDefine_1 = require("./SkinDefine"),
    FlySkinDefine_1 = require("./Tab/Fly/FlySkinDefine");
class FlySkinShowView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Idm = void 0, this.y31 = 1, this.Vkc = void 0, this.CameraInputComponent =
            new UiCameraInputComponent_1.UiCameraInputComponent, this.x01 = void 0, this.lqe = void 0, this
            .U01 = !1, this.$Ge = () => {
                this.CloseMe()
            }, this.Lyl = () => {
                const i = this.GetItem(28)
                    .bIsUIActive;
                i ? this.PlaySequence("UiOut", () => {
                        this.IsDestroyOrDestroying || this.GetItem(28)
                            .SetUIActive(!i)
                    }, !0) : (this.GetItem(28)
                        .SetUIActive(!i), this.PlaySequence("UiIn", () => {}, !0)), this.GetItem(46)
                    ?.SetUIActive(i), this.CameraInputComponent.CanCameraInput = i, this.x11()
            }, this.mmo = i => {
                i.HandleName === this.x01 && (this.x01 = void 0, this.U01 || (this.U01 = !0, this
                .TryLoadModel()))
            }, this.dtt = () => {
                HelpController_1.HelpController.OpenHelpById(SkinDefine_1.FLY_SKIN_HELP_ID)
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
            [51, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Lyl]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo)
    }
    OnStart() {
        var i = this.OpenParam;
        this.Idm = ModelManager_1.ModelManager.FlySkinModel.GetFlySkinData(i), this.y31 = this.Idm
            .GetFlySkinConfig()
            .SkinType, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe
            .SetCloseCallBack(this.$Ge), this.lqe.SetTitleLocalText("FlySkinShopTitle_Text"), this.lqe
            .SetTitleIconByResourceId("FlySkinShopTitle_Icon"), this.lqe.SetHelpBtnActive(!1), this.lqe
            .SetHelpCallBack(this.dtt), this.GetItem(7)
            .SetUIActive(!1), this.GetItem(25)
            .SetUIActive(!1), this.GetItem(13)
            .SetUIActive(!1), this.GetButton(2)
            .RootUIComp.SetUIActive(!1), this.GetItem(45)
            ?.SetUIActive(!1), this.GetItem(46)
            ?.SetUIActive(!1), this.GetButton(3)
            ?.RootUIComp.SetUIActive(!1), this.GetButton(4)
            ?.RootUIComp.SetUIActive(!1), this.GetItem(51)
            ?.SetUIActive(!1), this.GetItem(9)
            .SetUIActive(!1)
    }
    OnHandleLoadScene() {
        this.Kkc(), this.InitCameraInputData()
    }
    Kkc() {
        UiSceneManager_1.UiSceneManager.InitGliderSkeletalHandle();
        var i = UiSceneManager_1.UiSceneManager.GetGliderSkeletalHandle();
        i.Model.CheckGetComponent(1)
            .SetTransformByTag(FlySkinDefine_1.DEFAULT_FLY_SKIN_CASE), this.Vkc = i
    }
    InitCameraInputData() {
        var i, e = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig("翱翔滑翔皮肤旋转查看");
        this.Vkc?.Model && (i = FlySkinDefine_1.flySkinTypeToCase[this.y31], i = UE.KuroCollectActorComponent
            .GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(i), 1)
            .D_K2_GetActorLocation(), e = {
                DragComponent: this.GetDraggable(29),
                CameraSettingConfig: e,
                SourceLocation: i
            }, this.CameraInputComponent.InitData(e), this.CameraInputComponent.CanCameraInput = !1)
    }
    OnBeforeShow() {
        this.x11(), this.TryLoadModel(), this.Og(), this.CameraInputComponent.Start(), this.CameraInputComponent
            .TryActivate()
    }
    Og() {
        var i;
        this.Idm && (i = 1 === this.Idm.GetSkinGrade(), this.GetItem(33)
            .SetUIActive(i), this.GetItem(32)
            .SetUIActive(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), this.Idm.GetTitleName()),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), this.Idm.GetSubTitle()), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(12), this.Idm.GetDesc()), this.SetTextureByPath(this.Idm
                .GetPreviewTextureInBuyView(), this.GetTexture(23)), this.SetTextureByPath(this.Idm
                .GetBuyPreviewQualityBgPath(), this.GetTexture(22)), this.GetItem(18)
            .SetUIActive(!1), this.GetItem(20)
            .SetUIActive(!1))
    }
    x11() {
        var i = ConfigManager_1.ConfigManager.SkinConfig.GetFlySkinModelCameraId(this.y31);
        this.x01 = i, UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(i, !0, !
            0, "10010")
    }
    TryLoadModel() {
        var i = this.Vkc?.Model;
        if (i) {
            var e = FlySkinDefine_1.flySkinTypeToCase[this.y31];
            if (this.U01) {
                var t = ConfigManager_1.ConfigManager.SkinConfig,
                    n = this.y31,
                    r = this.Idm.GetFlySkinConfig();
                const a = r.StandAnim;
                var s = t.GetFlySkinSpawnEffectId(n),
                    t = t.GetFlySkinSpawnMaterialController(n),
                    n = EffectUtil_1.EffectUtil.GetEffectPath(s);
                const o = EffectUtil_1.EffectUtil.GetEffectPath(t);
                s = [a, n, o];
                const h = i.CheckGetComponent(2),
                    U = i.CheckGetComponent(1);
                U.SetTransformByTag(e);
                h.LoadModelByModelId(r.ModelId, !0, () => {
                    var i, e, t = this.Vkc?.Model;
                    t && (UiModelUtil_1.UiModelUtil.SetVisible(t, !0), (i = h?.GetLoadedResource(a)) ||
                        Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 71,
                            "[FlySkin] 商城飞行皮肤待机动画预加载失败"), t.CheckGetComponent(10)
                        .PlayAnimation(i, !0), i = t.CheckGetComponent(5), (e = h.GetLoadedResource(
                            o)) && i?.AddRenderingMaterialByData(e), UiModelUtil_1.UiModelUtil
                        .PlayEffectOnRoot(t, "GliderEffect"))
                }, s)
            } else {
                UiModelUtil_1.UiModelUtil.SetVisible(i, !1);
                const U = i.CheckGetComponent(1);
                void U.SetTransformByTag(e)
            }
        }
    }
    OnBeforeHide() {
        this.CameraInputComponent?.End()
    }
    OnBeforeDestroy() {
        UiCameraManager_1.UiCameraManager.Get()
            .DestroyUiCameraComponent(UiCameraControlRotationComponent_1.UiCameraControlRotationComponent), this
            .Xkc()
    }
    Xkc() {
        UiSceneManager_1.UiSceneManager.DestroyGliderSkeletalHandle(), this.Vkc = void 0
    }
}
exports.FlySkinShowView = FlySkinShowView;
//# sourceMappingURL=FlySkinShowView.js.map
