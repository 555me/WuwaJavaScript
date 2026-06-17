"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CalabashSkinTabView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiCameraAnimationManager_1 = require("../../../UiCameraAnimation/UiCameraAnimationManager"),
    UiCameraHandleData_1 = require("../../../UiCameraAnimation/UiCameraContext/UiCameraHandleData"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SkinObtainItem_1 = require("../../Skip/SkinObtainItem"),
    CalabashSkinDefine_1 = require("./CalabashSkinDefine"),
    CalabashSkinGridItem_1 = require("./CalabashSkinGridItem"),
    CalabashSkinViewProxy_1 = require("./CalabashSkinViewProxy");
class CalabashSkinTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.L9m = void 0, this.yil = void 0, this.GridLayout = void 0, this.ObtainLayout =
            void 0, this.HuluObserver = void 0, this.TsUiSceneRoleActor = void 0, this.Draggable = void 0, this
            .TimeHandler = void 0, this.W2e = () => {
                var i = new CalabashSkinGridItem_1.CalabashSkinGridItem;
                return i.BindOnExtendToggleStateChanged(this.V9m), i.BindOnCanExecuteChange(this.yil
                    .CalabashGridItemCanExecuteChange), i
            }, this.qil = () => new SkinObtainItem_1.SkinObtainItem, this.fTu = i => {
                var e, t;
                1 === i ? (t = this.yil.GetDataIndexBySkinId(this.yil.PrevEquipSkinId), e = this.yil
                    .GetDataIndexBySkinId(this.yil.GetSelectedSkinId()), this.RefreshGridSelect(t, e), this
                    .RefreshConfirmBox(!0), this.ShowEquipTips(), this.RefreshMainRoleHulu()) : 2 === i && (
                    t = this.yil.GetSelectedSkinId(), this.j9m(), this.SwitchHuluObserver(t))
            }, this.q9m = () => this.GetDraggable(9), this.mmo = i => {
                "CalabashSkinTabView" === i.ViewName && this.yil.NeedLoadModel && (this.yil.NeedLoadModel = !1,
                    this.xBd(this.yil.GetSelectedSkinId()))
            }, this.H9m = i => {
                1 === i ? (this.ShowView(), this.L9m.SetRootUiVisible(!0), this.SwitchHuluRotate(!1), this
                .kBd(), this.ResetCamera()) : (this.HideView(), this.L9m.SetRootUiVisible(!1), this
                    .SwitchHuluRotate(this.yil.NeedStopRotate), this.OBd())
            }, this.$9m = async () => {
                this.TimeHandler || (ControllerHolder_1.ControllerHolder.SkinController
                    .CheckCanWearSkinAndShowTip() ? await ControllerHolder_1.ControllerHolder
                    .CalabashSkinController.RequestCalabashSkinTakeOn(this.yil.GetSelectedSkinId()) &&
                    this.yil.SetEquipSkinId(this.yil.GetSelectedSkinId()) : this.qBd())
            }, this.V9m = i => {
                i = i.Data.SkinId;
                this.yil.SetSelectedSkinId(i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILayoutBase],
            [2, UE.UIItem],
            [3, UE.UIExtendToggle],
            [4, UE.UIButtonComponent],
            [5, UE.UILayoutBase],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIDraggableComponent]
        ], this.BtnBindInfo = [
            [3, this.H9m],
            [4, this.$9m]
        ]
    }
    OnStart() {
        this.L9m = this.ExtraParams, this.yil = new CalabashSkinViewProxy_1.CalabashSkinViewProxy, this.yil
            .Init(this.L9m.ViewData), this.yil.SetGetDragItemFunc(this.q9m), this.yil.Bind(this.fTu), this
            .Draggable = this.GetDraggable(9), this.Draggable.RootUIComp.SetUIActive(!1), this.uvt(), this
        .UBd(), this.TsUiSceneRoleActor = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor(), this
            .ObtainLayout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(5), this.qil, this.GetItem(6)
                .GetOwner()), this.GetExtendToggle(3)
            ?.SetToggleState(1)
    }
    OnBeforeShow() {
        this.L9m.SetModelState(3), this.j9m(), this.TryPushCamera()
    }
    async OnBeforeShowAsyncImplement() {
        await this.GridLayout.RefreshByDataAsync(this.yil.GetSkinDataList())
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo)
    }
    OnBeforeHide() {
        this.BBd()
    }
    OnBeforeDestroy() {
        this.yil.UnBind(this.fTu), this.ReleaseHuluObserver(), this.FBd()
    }
    uvt() {
        this.GridLayout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(1), this.W2e, this.GetItem(2)
            .GetOwner())
    }
    UBd() {
        this.HuluObserver = UiSceneManager_1.UiSceneManager.InitHuluObserver();
        var i = this.HuluObserver.Model;
        i.CheckGetComponent(1)
            ?.SetTransformByTag(CalabashSkinDefine_1.DEFAULT_CALABASH_SKIN_CASE), i.CheckGetComponent(0)
            ?.SetLoadingIconFollowState(!1)
    }
    BBd() {
        this.HuluObserver && UiSceneManager_1.UiSceneManager.HideObserver(this.HuluObserver,
            "ShowHideWeaponEffect")
    }
    xBd(i) {
        ControllerHolder_1.ControllerHolder.CalabashSkinController.SelectedCalabashSkinChange(i, this.L9m
            .RoleId, this.HuluObserver?.Model)
    }
    SwitchHuluRotate(i) {
        var e = this.HuluObserver?.Model?.CheckGetComponent(9);
        i ? e?.StopRotate() : e?.StartRotate()
    }
    ReleaseHuluObserver() {
        this.HuluObserver && UiSceneManager_1.UiSceneManager.HideObserverWithCallback(this.HuluObserver,
            "ShowHideWeaponEffect", i => {
                UiSceneManager_1.UiSceneManager.DestroyHuluObserver()
            })
    }
    HideView() {
        this.Draggable.RootUIComp.SetUIActive(!0), this.GetItem(0)
            ?.SetUIActive(!1), this.L9m.SetRootUiVisible(!1), this.L9m.SetMoveGamepadKeyTipActive(!0)
    }
    ShowView() {
        this.L9m.SetMoveGamepadKeyTipActive(!1), this.GetItem(0)
            ?.SetUIActive(!0), this.L9m.SetRootUiVisible(!0), this.Draggable.RootUIComp.SetUIActive(!1)
    }
    SelectedGrid(i) {
        this.GridLayout.DeselectCurrentGridProxy(), this.GridLayout.SelectGridProxy(i, !0)
    }
    RefreshText(i, e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), i), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(8), e)
    }
    RefreshConfirmBox(i) {
        this.GetButton(4)
            ?.SetSelfInteractive(!i)
    }
    RefreshGridSelect(i, e) {
        this.GridLayout.GetLayoutItemByIndex(i)
            ?.RefreshVisible(), this.GridLayout.GetLayoutItemByIndex(e)
            ?.RefreshVisible()
    }
    RefreshBottom(i, e) {
        var t = i.GetIsLock();
        this.GetButton(4)
            ?.RootUIComp.SetUIActive(!t), this.ObtainLayout.SetActive(t), t ? (t = ConfigManager_1.ConfigManager
                .SkinConfig.GetCalabashSkinConfig(i.SkinId), i = this.L9m.GetSkinSkipDataList(i.SkinId, t
                    .ItemAccess), this.ObtainLayout.SetActive(0 !== i.length), 0 < i.length && this.ObtainLayout
                .RefreshByData(i)) : this.GetButton(4)
            ?.SetSelfInteractive(!e)
    }
    ShowEquipTips() {
        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
            "TerminalSkin_Change_Success")
    }
    SwitchHuluObserver(i) {
        ControllerHolder_1.ControllerHolder.CalabashSkinController.SelectedCalabashSkinChange(i, this.L9m
            .RoleId, this.HuluObserver?.Model)
    }
    RefreshMainRoleHulu() {
        var i = this.TsUiSceneRoleActor.Model?.GetComponent(20);
        i && i.Refresh()
    }
    j9m() {
        var i = this.yil.GetSelectedSkinId(),
            e = this.yil.GetDataIndexBySkinId(i),
            t = this.yil.GetSkinDataByIndex(e);
        this.RefreshBottom(t, this.yil.GetEquipSkinId() === i), this.RefreshText(t.Name, t.Description), this
            .SelectedGrid(e)
    }
    qBd() {
        this.TimeHandler || (this.TimeHandler = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.TimeHandler = void 0
        }, this.yil.FailRequestCd))
    }
    FBd() {
        this.TimeHandler && (TimerSystem_1.GameplayTimerSystem.Remove(this.TimeHandler), this.TimeHandler =
            void 0)
    }
    OBd() {
        var i = this.yil.GetCalabashSkinTabCameraInputData();
        this.L9m.StartCameraInput(i, !0, !0)
    }
    kBd() {
        this.L9m.EndCameraInput()
    }
    ResetCamera() {
        var i = UiCameraHandleData_1.UiCameraHandleData.NewByView("CalabashSkinTabView");
        UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(i, !0, !0, "1001")
    }
    TryPushCamera() {
        this.yil.NeedLoadModel = !0;
        var i = UiCameraHandleData_1.UiCameraHandleData.NewByView("CalabashSkinTabView");
        UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(i, !0, !0, "10010")
    }
}
exports.CalabashSkinTabView = CalabashSkinTabView;
//# sourceMappingURL=CalabashSkinTabView.js.map
