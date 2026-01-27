"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CalabashSkinViewProxy = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiCameraAnimationManager_1 = require("../../../UiCameraAnimation/UiCameraAnimationManager"),
    UiCameraHandleData_1 = require("../../../UiCameraAnimation/UiCameraContext/UiCameraHandleData"),
    CalabashSkinData_1 = require("./CalabashSkinData"),
    CalabashSkinDefine_1 = require("./CalabashSkinDefine");
class CalabashSkinViewProxy {
    constructor() {
        this.View = void 0, this.SkinRootViewModel = void 0, this.TimeHandler = void 0, this.FailRequestCd = 0, this.NeedStopRotate = !1, this.SkinDataList = [], this.EquipSkinId = CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID, this.SelectedSkinId = CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID, this.SkinIdFromSkip = CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID, this.NeedLoadModel = !1, this.CalabashHideUiClick = i => {
            1 === i ? (this.View?.ShowView(), this.SkinRootViewModel.ShowRootView(), this.View?.SwitchHuluRotate(!1), this.kBd(), this.iHa()) : (this.View?.HideView(), this.SkinRootViewModel.HideRootView(), this.View?.SwitchHuluRotate(this.NeedStopRotate), this.OBd())
        }, this.CalabashConfirmClick = async () => {
            var i, a;
            this.TimeHandler || (ControllerHolder_1.ControllerHolder.SkinController.CheckCanWearSkinAndShowTip() ? await ControllerHolder_1.ControllerHolder.CalabashSkinController.RequestCalabashSkinTakeOn(this.SelectedSkinId) && (i = this.Ril(this.EquipSkinId), a = this.Ril(this.SelectedSkinId), this.View?.RefreshGridSelect(i, a), this.View?.RefreshConfirmBox(!0), this.View?.ShowEquipTips(), this.View?.RefreshMainRoleHulu(), this.EquipSkinId = this.SelectedSkinId) : this.qBd())
        }, this.CalabashGridItemClick = i => {
            i = i.Data.SkinId;
            this.Pil(i), this.View?.SwitchHuluObserver(i), this.SelectedSkinId = i
        }, this.CalabashGridItemCanExecuteChange = i => {
            i = i.SkinId;
            return this.SelectedSkinId !== i
        }
    }
    RegisterView(i, a) {
        this.View = i, this.SkinRootViewModel = a, this.FailRequestCd = ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinFailRequestCd(), this.NeedStopRotate = ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinNeedStopRotate()
    }
    GBd(i) {
        return new CalabashSkinData_1.CalabashSkinData(i)
    }
    Ril(a) {
        var i = this.SkinDataList.findIndex(i => i.SkinId === a);
        return i < 0 ? 0 : i
    }
    Pil(i) {
        var a = this.Ril(i),
            t = this.SkinDataList[a];
        this.View?.RefreshBottom(t, this.EquipSkinId === i), this.View?.RefreshText(t.Name, t.Description), this.View?.SelectedGrid(a)
    }
    qBd() {
        this.TimeHandler || (this.TimeHandler = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.TimeHandler = void 0
        }, this.FailRequestCd))
    }
    FBd() {
        this.TimeHandler && (TimerSystem_1.GameplayTimerSystem.Remove(this.TimeHandler), this.TimeHandler = void 0)
    }
    NBd() {
        var i, a;
        this.SkinRootViewModel.CameraInputComponent && (a = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(CalabashSkinDefine_1.CALABASH_CONFIG_TAG), i = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(CalabashSkinDefine_1.DEFAULT_CALABASH_SKIN_CASE), 1).D_K2_GetActorLocation(), a = {
            DragComponent: this.View.GetDragItem(),
            CameraSettingConfig: a,
            SourceLocation: i
        }, this.SkinRootViewModel.CameraInputComponent.InitData(a))
    }
    OBd() {
        this.SkinRootViewModel.CameraInputComponent && (this.NBd(), this.SkinRootViewModel.CameraInputComponent.CanCameraInput = !0, this.SkinRootViewModel.CameraInputComponent.Start(), this.SkinRootViewModel.CameraInputComponent.Activate())
    }
    kBd() {
        this.SkinRootViewModel.CameraInputComponent && (this.SkinRootViewModel.CameraInputComponent.CanCameraInput = !1, this.SkinRootViewModel.CameraInputComponent.End())
    }
    iHa() {
        var i = UiCameraHandleData_1.UiCameraHandleData.NewByView("CalabashSkinTabView");
        UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(i, !0, !0, "1001")
    }
    TryPushCamera() {
        this.NeedLoadModel = !0;
        var i = UiCameraHandleData_1.UiCameraHandleData.NewByView("CalabashSkinTabView");
        UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(i, !0, !0, "10010")
    }
    InitGridSelected() {
        this.SkinIdFromSkip !== CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID ? this.SelectedSkinId = this.SkinIdFromSkip : this.SelectedSkinId = ModelManager_1.ModelManager.CalabashSkinModel.GetCurrentEquipSkinId(), this.EquipSkinId = ModelManager_1.ModelManager.CalabashSkinModel.GetCurrentEquipSkinId(), this.Pil(this.SelectedSkinId)
    }
    InitSkinDataList() {
        var i = ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinConfigList();
        const a = this.GBd(CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID);
        this.SkinDataList.push(a);
        for (const s of i) {
            var t = ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinConfig(s.Id);
            if (t) {
                var e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t.Id);
                if (!(e <= 0) || t.ShowWhenLocked) {
                    const a = this.GBd(s.Id);
                    this.SkinDataList.push(a)
                }
            }
        }
        this.SkinDataList.sort((i, a) => {
            var t;
            return i.IsEmptyData !== a.IsEmptyData ? i.IsEmptyData ? -1 : 1 : (t = i.GetIsLock()) !== a.GetIsLock() ? t ? 1 : -1 : a.SortIndex - i.SortIndex
        })
    }
    BeforeDestroy() {
        this.View?.ReleaseHuluObserver(), this.FBd()
    }
}
exports.CalabashSkinViewProxy = CalabashSkinViewProxy;
//# sourceMappingURL=CalabashSkinViewProxy.js.map