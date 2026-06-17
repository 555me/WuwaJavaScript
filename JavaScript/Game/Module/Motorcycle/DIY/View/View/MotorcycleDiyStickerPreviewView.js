"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyStickerPreviewView = void 0;
const UE = require("ue"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    UiCameraInputComponent_1 = require("../../../../Common/UiCamera/UiCameraInputComponent"),
    UiCameraAnimationManager_1 = require("../../../../UiCameraAnimation/UiCameraAnimationManager"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    SkinRewardItemGrid_1 = require("../../../../Skin/SkinRewardItemGrid");
class MotorcycleDiyStickerPreviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dIf = !0, this.lqe = void 0, this.E4g = void 0, this.T4g = void 0, this
            .CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent, this.W2e = () => {
                return new SkinRewardItemGrid_1.SkinRewardItemGrid
            }, this.B6e = () => {
                UiManager_1.UiManager.CloseView("MotorcycleDiyStickerPreviewView")
            }, this.tSf = () => {
                this.dIf = !this.dIf, this.GetItem(3)
                    .SetUIActive(!this.dIf);
                const i = this.dIf;
                i ? (this.GetItem(3)
                    .SetUIActive(i), this.PlaySequence("UiIn", () => {}, !0)) : this.PlaySequence("UiOut",
                () => {
                    this.GetItem(3)
                        .SetUIActive(i)
                }, !0), this.I4g()
            }
    }
    lOe(i) {
        var e = [];
        for (const a of i) {
            var t = [{
                    IncId: 0,
                    ItemId: a
                }, 1],
                r = new SkinRewardItemGrid_1.SkinRewardData;
            r.ItemData = t, r.FinishState = !1, e.push(r)
        }
        return e.sort((i, e) => {
            var i = i.ItemData[0].ItemId,
                e = e.ItemData[0].ItemId,
                t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(i),
                r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e),
                t = t ? t.QualityId : 0,
                r = r ? r.QualityId : 0;
            return t !== r ? r - t : i - e
        }), e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIDraggableComponent],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIHorizontalLayout],
            [8, UE.UIText],
            [9, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.tSf]
        ]
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(2)), this.lqe.SetCloseCallBack(this
            .B6e), this.lqe.SetHelpBtnActive(!1), this.lqe.SetTitleTextActive(!1), this.lqe.SetTitleIconVisible(
                !1);
        var i = this.OpenParam,
            i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorGeneralPreviewConfig(i);
        i && (this.E4g = i, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), i.IconTitle), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(4), i.Title), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(5), i.SubTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), i.Describe),
            this.T4g = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.W2e), i = this
            .lOe(i.Sticker), this.T4g.RefreshByData(i))
    }
    OnHandleLoadScene() {
        this.H7f()
    }
    OnBeforeShow() {
        this.F3f(this.E4g.FreeCameraConfig), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0)
    }
    OnHandleReleaseScene() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
    OnAfterShow() {
        this.CameraInputComponent.Start(), this.CameraInputComponent.TryActivate()
    }
    OnBeforeHide() {
        this.CameraInputComponent.End(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!1)
    }
    H7f() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.CreateMotor();
        var i = {
            FrameId: this.E4g.Frame,
            StickerIds: this.E4g.Sticker
        };
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(i)
    }
    F3f(i) {
        var i = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(i),
            e = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"),
                1)
            .D_K2_GetActorLocation(),
            i = {
                DragComponent: this.GetDraggable(0),
                CameraSettingConfig: i,
                SourceLocation: e
            };
        this.CameraInputComponent.InitData(i), this.CameraInputComponent.CanCameraInput = this.E4g.IsFree
    }
    I4g() {
        var i = this.dIf ? this.E4g.CameraId : this.E4g.FreeCamera;
        this.E4g.IsFree || (this.CameraInputComponent.CanCameraInput = !this.dIf), UiCameraAnimationManager_1
            .UiCameraAnimationManager.PushCameraHandleByHandleName(i, !0, !0, "1001")
    }
}
exports.MotorcycleDiyStickerPreviewView = MotorcycleDiyStickerPreviewView;
//# sourceMappingURL=MotorcycleDiyStickerPreviewView.js.map
