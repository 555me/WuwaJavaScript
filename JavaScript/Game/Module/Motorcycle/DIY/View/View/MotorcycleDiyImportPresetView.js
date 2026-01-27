"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyImportPresetView = void 0;
const UE = require("ue"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    UiCameraInputComponent_1 = require("../../../../Common/UiCamera/UiCameraInputComponent"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil"),
    MotorcycleDiyPresetItem_1 = require("../../Item/MotorcycleDiyPresetItem"),
    MotorcycleDiyPresetStickerItem_1 = require("../../Item/MotorcycleDiyPresetStickerItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiyImportPresetView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.$Pf = void 0, this.WPf = void 0, this.NCf = void 0, this.QPf = void 0, this.ebl = void 0, this.CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent, this.KPf = [], this.XPf = (e, t) => {
            this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), this.YPf(e)
        }, this.zPf = () => {
            var e = new MotorcycleDiyPresetItem_1.MotorcycleDiyPresetItem;
            return e.OnClickToggleBack = this.XPf, e
        }, this.JPf = () => new MotorcycleDiyPresetStickerItem_1.MotorcycleDiyPresetStickerItem, this.opf = () => {
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(404);
            e.FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorStickerRequest(this.KPf, () => {
                    ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectStickerInfo(), this.CloseMe()
                })
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
        }, this.lPe = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIVerticalLayout],
            [3, UE.UIExtendToggle],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UITexture],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIHorizontalLayout],
            [9, UE.UIItem],
            [10, UE.UIScrollViewWithScrollbarComponent],
            [11, UE.UIHorizontalLayout],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIDraggableComponent]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.WPf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.zPf), this.NCf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.JPf), this.QPf = new ButtonItem_1.ButtonItem, this.$Pf = new MotorcycleDiyPresetItem_1.MotorcycleDiyPresetItem, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(14).GetOwner()), this.QPf.CreateThenShowByActorAsync(this.GetItem(13).GetOwner()), this.$Pf.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())]), this.lqe.SetCloseCallBack(this.lPe), this.lqe.SetHelpBtnActive(!1), this.$Pf.OnClickToggleBack = this.XPf, this.$Pf.SetUiActive(!1), this.QPf.SetFunction(this.opf), this.eAf(), this.GetItem(15).SetUIActive(!1), this.GetItem(16).SetUIActive(!0), this.GetItem(17).SetUIActive(!1), this.InitCameraInputData()
    }
    OnAfterShow() {
        this.CameraInputComponent.Start(), this.CameraInputComponent.TryActivate()
    }
    OnBeforeHide() {
        this.CameraInputComponent.End()
    }
    eAf() {
        var t, i = [];
        for (const r of ConfigManager_1.ConfigManager.MotorDiyConfig.GetAllMotorPresetList()) {
            let e = r.Show;
            for (const o of r.Sticker)
                if (!ModelManager_1.ModelManager.MotorcycleDiyModel.HasSticker(o)) {
                    e = !1;
                    break
                } e && (t = {
                IsSelf: !1,
                PresetId: r.Id
            }, i.push(t))
        }
        this.WPf.RefreshByData(i, () => {
            this.WPf.SelectGridProxy(0)
        })
    }
    YPf(e) {
        let t = [];
        var i;
        t = e.IsSelf ? ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList() : (i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorPresetConfig(e.PresetId)).Sticker.length <= 0 ? [0, 0, 0] : i.Sticker, this.KPf = t, this.tAf(t), this.QPf.SetUiActive(!e.IsSelf), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ChangeMotorByParam(t)
    }
    tAf(t) {
        var i = [];
        for (let e = 0; e < t.length; e++) {
            var r = new MotorcycleDiyDefine_1.MotorcycleDiyStickerItemData(e + 1, t[e]);
            i.push(r)
        }
        this.NCf.RefreshByData(i)
    }
    InitCameraInputData() {
        var e = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(MotorcycleDiyDefine_1.MOTORCYCLE_DIY_IMPORT_VIEW_CAMERA_CONFIG_ID),
            t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"), 1).D_K2_GetActorLocation(),
            e = {
                DragComponent: this.GetDraggable(18),
                CameraSettingConfig: e,
                SourceLocation: t
            };
        this.CameraInputComponent.InitData(e)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("Preset" === e[0]) {
            const t = Number(e[1]);
            var e = this.WPf.GetGenericLayout()?.GetDatas();
            return e ? (e = e.findIndex(e => e.PresetId === t), (e = this.WPf.GetGenericLayout()?.GetGridByDisplayIndex(e)) ? [e, e] : void 0) : void 0
        }
    }
}
exports.MotorcycleDiyImportPresetView = MotorcycleDiyImportPresetView;
//# sourceMappingURL=MotorcycleDiyImportPresetView.js.map