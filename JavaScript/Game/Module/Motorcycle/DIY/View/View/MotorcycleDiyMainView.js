"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyMainView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    UiCameraInputComponent_1 = require("../../../../Common/UiCamera/UiCameraInputComponent"),
    UiCameraAnimationManager_1 = require("../../../../UiCameraAnimation/UiCameraAnimationManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine"),
    MotorcycleDiyDecoratePanel_1 = require("./MotorcycleDiyDecoratePanel"),
    MotorcycleDiyFramePanel_1 = require("./MotorcycleDiyFramePanel"),
    MotorcycleDiyStickerPanel_1 = require("./MotorcycleDiyStickerPanel");
class MotorcycleDiyMainView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.zyf = void 0, this.Jyf = void 0, this.Zyf = void 0, this
            .CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent, this.eSf = !1, this
            .yw0 = !1, this.tSf = () => {
                this.eSf = !this.eSf;
                const e = this.eSf;
                e ? (this.UiViewSequence.AddSequenceFinishEvent("UiOut", () => {
                        this.GetItem(12)
                            .SetUIActive(!e)
                    }), this.UiViewSequence.StopSequenceByKey("UiOut"), this.UiViewSequence
                    .PlaySequencePurely("UiOut")) : (this.GetItem(12)
                    .SetUIActive(!e), this.UiViewSequence.StopSequenceByKey("UiIn"), this.UiViewSequence
                    .PlaySequencePurely("UiIn"));
                var i = {
                        IsObserving: this.eSf
                    },
                    i = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopRootUpdate, i),
                        this.GetDraggable(13)
                        .RootUIComp.SetUIActive(this.eSf), this.CameraInputComponent.CanCameraInput = this.eSf,
                        this.eSf ? "MotorDiyMainCameraIdIn" : "MotorDiyMainCameraIdOut"),
                    i = CommonParamById_1.configCommonParamById.GetStringConfig(i) ?? "";
                UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(i, !0, !0,
                    "1001")
            }, this.Sw0 = () => {
                UiManager_1.UiManager.OpenView("MotorcycleDiySkinView")
            }, this.iSf = () => {
                UiManager_1.UiManager.OpenView("MotorcycleDiyImportPresetView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UITexture],
            [4, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem],
            [13, UE.UIDraggableComponent],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.tSf],
            [2, this.Sw0],
            [11, this.iSf]
        ]
    }
    async OnBeforeStartAsync() {
        this.zyf = new MotorcycleDiyFramePanel_1.MotorcycleDiyFramePanel, this.Jyf =
            new MotorcycleDiyStickerPanel_1.MotorcycleDiyStickerPanel, this.Zyf =
            new MotorcycleDiyDecoratePanel_1.MotorcycleDiyDecoratePanel;
        var e = [this.zyf.CreateThenShowByActorAsync(this.GetItem(8)
            .GetOwner()), this.Jyf.CreateThenShowByActorAsync(this.GetItem(9)
            .GetOwner()), this.Zyf.CreateThenShowByActorAsync(this.GetItem(10)
            .GetOwner())];
        await Promise.all(e), this.InitCameraInputData()
    }
    OnBeforeShow() {
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedSkinId(),
            e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(e);
        this.yw0 = e.Editable, this.SetTextureByPath(e.Icon, this.GetTexture(3)), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e
                .BgDescription), this.zyf.Refresh(ModelManager_1.ModelManager.MotorcycleDiyModel
                .GetEquippedFrameId()), this.zyf.SetEditable(this.yw0), this.Jyf.Refresh(ModelManager_1
                .ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList()), this.Jyf.SetEditable(this.yw0),
            this.Zyf.Refresh(ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList()), this
            .Zyf.SetEditable(this.yw0), this.GetButton(11)
            .RootUIComp.SetUIActive(this.yw0), this.GetDraggable(13)
            .RootUIComp.SetUIActive(this.eSf), this.CameraInputComponent.CanCameraInput = this.eSf,
            ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateSelectedTreeType(0), this.GetItem(14)
            .SetUIActive(ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewSkin())
    }
    OnAfterShow() {
        this.CameraInputComponent.Start(), this.CameraInputComponent.TryActivate(), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.OnMotorDiyViewShow)
    }
    OnBeforeHide() {
        this.CameraInputComponent.End()
    }
    InitCameraInputData() {
        var e = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(MotorcycleDiyDefine_1
                .MOTORCYCLE_DIY_TAB_VIEW_CAMERA_CONFIG_ID),
            i = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"),
                1)
            .D_K2_GetActorLocation(),
            e = {
                DragComponent: this.GetDraggable(13),
                CameraSettingConfig: e,
                SourceLocation: i
            };
        this.CameraInputComponent.InitData(e)
    }
}
exports.MotorcycleDiyMainView = MotorcycleDiyMainView;
//# sourceMappingURL=MotorcycleDiyMainView.js.map
