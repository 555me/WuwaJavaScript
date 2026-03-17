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
    MotorcycleDiyPresetDecorationItem_1 = require("../../Item/MotorcycleDiyPresetDecorationItem"),
    MotorcycleDiyPresetItem_1 = require("../../Item/MotorcycleDiyPresetItem"),
    MotorcycleDiyPresetStickerItem_1 = require("../../Item/MotorcycleDiyPresetStickerItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiyImportPresetView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.e2f = void 0, this.t2f = void 0, this.Gyf = void 0, this.KEg = void 0, this.i2f = void 0, this.ebl = void 0, this.CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent, this.r2f = [], this.XEg = [], this.YEg = 0, this.o2f = (e, t) => {
            this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), this.n2f(e)
        }, this.s2f = () => {
            var e = new MotorcycleDiyPresetItem_1.MotorcycleDiyPresetItem;
            return e.OnClickToggleBack = this.o2f, e
        }, this.a2f = () => new MotorcycleDiyPresetStickerItem_1.MotorcycleDiyPresetStickerItem, this.JEg = () => new MotorcycleDiyPresetDecorationItem_1.MotorcycleDiyPresetDecorationItem, this.iSf = () => {
            var e = this.YEg === ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
            ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() && !e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning02") : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(404)).FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorOutLookRequest(this.r2f, this.XEg, this.YEg, () => {
                    ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo(), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYTips02"), this.CloseMe()
                })
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
        }, this.lPe = () => {
            MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadEquippedMotor(() => {
                this.CloseMe()
            })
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
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.t2f = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.s2f), this.Gyf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.a2f), this.KEg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(10), this.JEg), this.i2f = new ButtonItem_1.ButtonItem, this.e2f = new MotorcycleDiyPresetItem_1.MotorcycleDiyPresetItem, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(14).GetOwner()), this.i2f.CreateThenShowByActorAsync(this.GetItem(13).GetOwner()), this.e2f.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())]), this.lqe.SetCloseCallBack(this.lPe), this.lqe.SetHelpBtnActive(!1), this.e2f.OnClickToggleBack = this.o2f, this.e2f.SetUiActive(!1), this.i2f.SetFunction(this.iSf), this.l2f(), this.InitCameraInputData()
    }
    OnAfterShow() {
        this.CameraInputComponent.Start(), this.CameraInputComponent.TryActivate()
    }
    OnBeforeHide() {
        this.CameraInputComponent.End()
    }
    OnHandleReleaseScene() {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
    l2f() {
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
        this.t2f.RefreshByData(i, () => {
            this.t2f.SelectGridProxy(0)
        })
    }
    n2f(e) {
        this.zEg(e), this.ZEg(e), this.eIg(e), this.i2f.SetUiActive(!e.IsSelf);
        e = {
            FrameId: this.YEg,
            StickerIds: this.r2f,
            DecorationIds: this.XEg
        };
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(e)
    }
    ZEg(e) {
        let t = [];
        t = e.IsSelf ? ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerIdList() : (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorPresetConfig(e.PresetId)).Sticker.length <= 0 ? [0, 0, 0] : e.Sticker;
        var i = [];
        let r = void 0;
        for (let e = 0; e < t.length; e++) {
            var o = t[e],
                s = (0 < o && (r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(o)), new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData);
            s.Part = e + 1, s.ItemId = o, s.QualityId = r ? r.QualityId : 0, s.SortIndex = r ? r.SortIndex : 0, s.IsSticker = !0, i.push(s)
        }
        this.Gyf.RefreshByData(i), this.r2f = t
    }
    eIg(e) {
        let t = [];
        t = e.IsSelf ? ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationIdList() : (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorPresetConfig(e.PresetId)).Decorations.length <= 0 ? ModelManager_1.ModelManager.MotorcycleDiyModel.GetDefaultDecorationIdList() : e.Decorations;
        var i = [];
        let r = void 0;
        for (let e = 0; e < t.length; e++) {
            var o = t[e],
                s = (0 < o && (r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(o)), new MotorcycleDiyDefine_1.MotorcycleDiyStickerDecoItemData);
            s.Part = e + 1, s.ItemId = o, s.QualityId = r ? r.QualityId : 0, s.SortIndex = r ? r.SortIndex : 0, s.IsSticker = !1, i.push(s)
        }
        this.KEg.RefreshByData(i), this.XEg = t
    }
    zEg(e) {
        var t;
        e.IsSelf ? this.YEg = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId() : (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorPresetConfig(e.PresetId), this.YEg = e.Frame, e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(this.YEg), t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFramePartConfig(), this.SetTextureByPath(t.Icon, this.GetTexture(5)), this.SetTextureByPath(e.ModelIconPath, this.GetTexture(6)))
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
            var e = this.t2f.GetGenericLayout()?.GetDatas();
            return e ? (e = e.findIndex(e => e.PresetId === t), (e = this.t2f.GetGenericLayout()?.GetGridByDisplayIndex(e)) ? [e, e] : void 0) : void 0
        }
    }
}
exports.MotorcycleDiyImportPresetView = MotorcycleDiyImportPresetView;
//# sourceMappingURL=MotorcycleDiyImportPresetView.js.map