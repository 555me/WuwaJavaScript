"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleRootView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioController_1 = require("../../../Core/Audio/AudioController"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    Queue_1 = require("../../../Core/Container/Queue"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    ObjectUtils_1 = require("../../../Core/Utils/ObjectUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    InputSettings_1 = require("../../InputSettings/InputSettings"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RedDotController_1 = require("../../RedDot/RedDotController"),
    RenderModuleController_1 = require("../../Render/Manager/RenderModuleController"),
    RenderUtil_1 = require("../../Render/Utils/RenderUtil"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    TouchFingerDefine_1 = require("../../Ui/TouchFinger/TouchFingerDefine"),
    TouchFingerManager_1 = require("../../Ui/TouchFinger/TouchFingerManager"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiManager_1 = require("../../Ui/UiManager"),
    EffectUtil_1 = require("../../Utils/EffectUtil"),
    CommonTabComponentData_1 = require("../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../Common/TabComponent/TabComponentWithCaptionItem"),
    RoleTabItem_1 = require("../Common/TabComponent/TabItem/RoleTabItem"),
    TabViewComponent_1 = require("../Common/TabComponent/TabViewComponent"),
    DynamicMaskButton_1 = require("../DynamicMask/DynamicMaskButton"),
    GuideConfig_1 = require("../Guide/GuideConfig"),
    UiCameraControlRotationComponent_1 = require("../UiCamera/UiCameraComponent/UiCameraControlRotationComponent"),
    UiCameraManager_1 = require("../UiCamera/UiCameraManager"),
    UiCameraAnimationManager_1 = require("../UiCameraAnimation/UiCameraAnimationManager"),
    UiSceneManager_1 = require("../UiComponent/UiSceneManager"),
    UiSceneUtils_1 = require("../UiComponent/UiSceneUtils"),
    RoleBackgroundMusicSwitchItem_1 = require("./Component/RoleBackgroundMusicSwitchItem"),
    RoleDevelopEntranceItem_1 = require("./Component/RoleDevelopEntranceItem"),
    RoleListComponent_1 = require("./Component/RoleListComponent"),
    RoleDefine_1 = require("./RoleDefine"),
    RoleUtils_1 = require("./RoleUtils");
class OperationParam {
    constructor(e, t) {
        this.OperationType = e, this.Param = t
    }
}
class RoleRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.RoleBackgroundMusicSwitchItem = void 0, this.RoleListComponent = void 0, this
            .TabViewComponent = void 0, this.TabComponent = void 0, this.dmo = void 0, this.TabDataList = [],
            this.Nlo = 0, this.RoleRootUiCameraHandleData = void 0, this.I6e = 0, this.rmo = void 0, this.RHt =
            void 0, this.nmo = 0, this.L6e = void 0, this.smo = !0, this.cVi = new Map, this.amo = new Map, this
            .U8i = !1, this.A8i = void 0, this.d1o = void 0, this.hmo = new Queue_1.Queue, this.pjt = !1, this
            .RDn = !0, this.B5p = void 0, this.St0 = void 0, this.OnRoleSelect = () => {
                var e;
                this.Rjt ? (e = new OperationParam(2), this.hmo.Push(e)) : (this.Ujt(), this.OnRoleSelectAsync()
                    .finally(() => {
                        this.Jft()
                    }))
            }, this.OnSelectRoleTabOutside = (e, t) => {
                this.Ujt(), this.SelectRoleTabOutSide(e, t)
                    .finally(() => {
                        this.Jft()
                    })
            }, this.CanToggleChange = (e, t) => {
                return !!t || (this.Ckd(e) ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController
                        .ShowTipsByTextId("Text_RoleInformalTrialTips_Text"), !1) : !!Info_1.Info
                    .IsInGamepad() || (t = CommonParamById_1.configCommonParamById.GetIntConfig(
                        "panel_interval_time"), !this.L6e) || Time_1.Time.Now - this.L6e >= t)
            }, this.kvC = e => {
                if (1 === this.d1o.Source) {
                    var t = this.d1o.GetCurSelectRoleId(),
                        t = ModelManager_1.ModelManager.WheelTowerModel.CheckConflict(t);
                    if (!t) return !1;
                    if (t.WeaponConflict && 4 === this.TabDataList[e].Id || t.PhantomConflict && 5 === this
                        .TabDataList[e].Id) return !0
                }
                return !1
            }, this.R6e = (e, t) => {
                var i = new RoleTabItem_1.RoleTabItem;
                return i.IsConflict = this.kvC, i
            }, this.pqe = e => {
                this.nmo++, this.L6e = Time_1.Time.Now;
                var t = this.TabDataList[e],
                    i = t.ChildViewName,
                    s = this.TabComponent.GetTabItemByIndex(e);
                this.rmo && this.d1o.SetPreSelectTabName(this.rmo), this.TabViewComponent.ToggleCallBack(t, i,
                        s, this.d1o), this.d1o.SetCurSelectTabName(i), this.I6e = e, this.rmo = i, this.lmo(e,
                        this.nmo), this.U8i = this.P8i(), this.nn_(i), this
                    .RefreshRoleBackgroundMusicSwitchItem(), this.hTd(), this.Mt0()
            }, this.q8i = e => {
                0 !== e && this.U8i && Info_1.Info.IsInGamepad() && this.A8i.AddPitchInput(-e)
            }, this.G8i = e => {
                0 !== e && this.U8i && Info_1.Info.IsInGamepad() && this.A8i.AddYawInput(e)
            }, this.PUn = (e, t) => {
                0 !== t && this.U8i && Info_1.Info.IsInGamepad() && this.A8i.AddZoomInput(t)
            }, this._mo = () => {
                var e;
                this.U8i && (e = UiCameraAnimationManager_1.UiCameraAnimationManager.GetLastHandleData()) &&
                    UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(e
                        .HandleName, !0, !0, "1001")
            }, this.Eqt = (e, t) => {
                this.U8i && 2 === t.TouchType && this.Egt()
            }, this.yqe = e => {
                e = this.TabDataList[e];
                return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e
                    .TabName))
            }, this.CloseClick = () => {
                1 === this.d1o.Source && this.m$C(), this.CloseMe()
            }, this.OnInternalViewQuit = () => {
                this.d1o.RoleViewState = 0, this._Vi(), this.TabComponent.ShowItem()
            }, this.OnInternalViewEnter = () => {
                this.d1o.RoleViewState = 1, this.umo(), this.TabComponent.HideItem()
            }, this.RoleListClick = () => {
                UiManager_1.UiManager.OpenView("RoleSelectionView", this.d1o)
            }, this.RoleDevClick = () => {
                ControllerHolder_1.ControllerHolder.RoleController.OpenRoleDevelopView(this.d1o
                    .GetCurSelectRoleId())
            }, this.x8i = void 0, this.w8i = e => {
                this.U8i && (this.x8i = e.GetLocalPointInPlane())
            }, this.B8i = e => {
                var t;
                !this.U8i || 1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ||
                    InputSettings_1.InputSettings.IsInputKeyDown("RightMouseButton") ? this.x8i = void 0 : (t =
                        this.x8i, this.x8i = e.GetLocalPointInPlane(), t && (e = this.x8i.X - t.X, t = this.x8i
                            .Y - t.Y, 0 != e && this.A8i.AddYawInput(e), 0 != t) && this.A8i.AddPitchInput(t))
            }, this.b8i = e => {
                this.U8i && (this.x8i = void 0)
            }, this.N8i = e => {
                this.U8i && 0 !== e.scrollAxisValue && this.A8i.AddZoomInput(-e.scrollAxisValue)
            }, this.cmo = () => {
                this.U8i = !1, this.A8i?.PauseTick()
            }, this.mmo = e => {
                var t;
                this.Z0l(e.ViewName) && (e = UiCameraManager_1.UiCameraManager.Get(), this.A8i = e
                    .AddUiCameraComponent(UiCameraControlRotationComponent_1
                        .UiCameraControlRotationComponent, !1), e = ConfigManager_1.ConfigManager
                    .UiRoleCameraConfig.GetDefaultRoleCameraConfig(), this.A8i.InitDataByConfig(e), this.A8i
                    .SetNeedFloorReflection(!0), this.U8i = this.P8i(), this.U8i ? (t = (e = this.dmo)
                        .D_K2_GetActorLocation(), e = (e.Model?.CheckGetComponent(13))
                        .RoleConfigId, e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e)
                        .RoleBody, e = ConfigManager_1.ConfigManager.UiRoleCameraConfig
                        .GetRoleCameraOffsetConfig(e), this.A8i.UpdateData(t, e.镜头浮动最大高度, e.镜头浮动最低高度, e
                            .镜头浮动最长臂长, e.镜头浮动最短臂长), this.A8i.Activate(), this.A8i.ResumeTick()) :
                    TimerSystem_1.TimerSystem.Next(() => {
                        UiSceneUtils_1.UiSceneUtils.SetSceneFloorReflection(!1, !1)
                    }))
            }, this.Cmo = e => {
                this.GetItem(2)
                    .SetUIActive(e)
            }, this.gmo = e => {
                this.UiViewSequence.PlaySequencePurely(e ? "hide" : "show")
            }, this.fmo = () => {
                var e;
                this.smo && (e = UiSceneManager_1.UiSceneManager.GetUiStartSequenceFrame(), e = new UE
                    .FrameNumber(e), e = new UE.FrameTime(e, 0), e = new UE
                    .MovieSceneSequencePlaybackParams(e, 0, "", 0, 1), this.RHt.SetPlaybackPosition(e))
            }, this.S9d = () => {
                this.hTd()
            }, this.Et0 = e => {
                ModelManager_1.ModelManager.RoleModel.IsShowSkillShowTag = e, EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnSkillShowTagToggleChanged, e), ControllerHolder_1
                    .ControllerHolder.RoleController.LogRoleDevelopSkillRecommendClick(this.d1o
                        .GetCurSelectRoleData()
                        .GetDataId(), e)
            }, this.It0 = () => {
                this.GetItem(15)
                    .bIsUIActive ? this.Tt0() : this.Rt0()
            }, this.Tt0 = () => {
                this.GetItem(15)
                    .SetUIActive(!1), this.St0 && (this.St0.ResetItemParent(), this.St0.SetActive(!1))
            }
    }
    get Rjt() {
        return this.pjt
    }
    Ujt() {
        this.pjt = !0
    }
    Jft() {
        if (this.pjt = !1, 0 !== this.hmo.Size) {
            var e = this.hmo.Pop();
            if (e) switch (e.OperationType) {
                case 0:
                    this.RefreshRoleList();
                    break;
                case 1:
                    this.RefreshTabList();
                    break;
                case 2:
                    this.OnRoleSelect()
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [6, UE.UIDraggableComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIExtendToggle],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.RoleListClick],
            [13, this.Et0],
            [14, this.It0]
        ]
    }
    async OnBeforeStartAsync() {
        this.d1o = this.OpenParam, void 0 === this.d1o ? Log_1.Log.CheckError() && Log_1.Log.Error("Role", 58,
            "RoleViewAgent为空", ["界面名称", "RoleRootView"]) : (this.RoleBackgroundMusicSwitchItem =
            new RoleBackgroundMusicSwitchItem_1.RoleBackgroundMusicSwitchItem, RenderUtil_1.RenderUtil
            .BeginPSOSyncMode(), this.RoleListComponent = new RoleListComponent_1.RoleListComponent,
            await Promise.all([this.RoleListComponent.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner(), this.d1o), this.RoleBackgroundMusicSwitchItem.CreateByActorAsync(this
                .GetItem(9)
                .GetOwner()), this.zug()]), this.InitTabComponent(), await this.k5p(), this.d1o
            .RoleViewState = 0, this.dmo = UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(1),
            AudioController_1.AudioController.SetSwitch("actor_ui_switch", "sys_ui", this.dmo), this.rmo =
            this.d1o.GetCurSelectTabName(), this.RefreshRoleSystemModeUiParam())
    }
    async k5p() {
        this.B5p = new RoleDevelopEntranceItem_1.RoleDevelopEntranceItem(this.d1o), await this.B5p
            .CreateByActorAsync(this.GetItem(10)
                .GetOwner())
    }
    async zug() {
        var e = [];
        for (const t of this.d1o.GetRoleIdList()) RoleUtils_1.RoleUtils.IsTrialRole(t) && e.push(t);
        0 < e.length && await ControllerHolder_1.ControllerHolder.RoleController.RobotRolePropRequest(e), 1 ===
            this.d1o.Source && this.g$C(e)
    }
    g$C(e) {
        for (const s of e) {
            var t, i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(s);
            i ? (t = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(s)
                .ParentId, t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t), i
                .GetResonanceData()
                .CopyFrom(t.GetResonanceData())) : Log_1.Log.CheckError() && Log_1.Log.Error("Role", 71,
                "角色数据不存在", ["角色Id", s])
        }
    }
    m$C() {
        var e = [];
        for (const i of this.d1o.GetRoleIdList()) RoleUtils_1.RoleUtils.IsTrialRole(i) && e.push(i);
        for (const s of e) {
            var t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(s);
            t ? t.GetResonanceData()
                .Clear() : Log_1.Log.CheckError() && Log_1.Log.Error("Role", 71, "角色数据不存在", ["角色Id", s])
        }
    }
    ADn() {
        var e;
        this.RDn ? (this.RDn = !1, this.dmo || (this.dmo = UiSceneManager_1.UiSceneManager
                .InitRoleSystemRoleActor(1)), this.LoadFloorEffect(), (this.dmo.Model?.CheckGetComponent(1))
            ?.SetTransformByTag("RoleCase")) : (e = UiSceneManager_1.UiSceneManager
        .GetRoleSystemRoleActor()) && (this.dmo = e)
    }
    OnHandleLoadScene() {
        this.ADn()
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SelectRoleTabOutside, this
            .OnSelectRoleTabOutside), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .RoleDevTargetRoleIdChange, this.S9d), this.hTd(), this.Mt0()
    }
    OnBeforeShow() {
        this.ADn(), this.RefreshRoleList()
    }
    RefreshRoleList() {
        var e;
        this.Rjt ? (e = new OperationParam(0), this.hmo.Push(e)) : (this.Ujt(), this.RefreshRoleListAsync()
            .finally(() => {
                this.Jft()
            }))
    }
    async RefreshRoleListAsync() {
        await this.JKm(this.d1o.GetCurSelectRoleId())
    }
    async JKm(i) {
        UiLayer_1.UiLayer.SetShowMaskLayer("RefreshRoleListAsync", !0);
        const s = this.d1o.GetRoleIdList();
        await this.RoleListComponent.UpdateComponent(s)
            .finally(() => {
                UiLayer_1.UiLayer.SetShowMaskLayer("RefreshRoleListAsync", !1);
                var e = s.indexOf(i);
                const t = this.RoleListComponent?.GetSelfScrollView()
                    ?.GetScrollItemByIndex(e);
                t && TimerSystem_1.TimerSystem.Next(() => {
                    this.RoleListComponent.GetSelfScrollView()
                        .ScrollTo(t.GetRootItem())
                })
            }), this.RoleListComponent?.SetCurSelection(i)
    }
    RefreshTabList() {
        var e;
        this.Rjt ? (e = new OperationParam(1), this.hmo.Push(e)) : (this.Ujt(), this.RefreshTabListAsync()
            .finally(() => {
                this.Jft()
            }))
    }
    async RefreshTabListAsync() {
        UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !0);
        var e = this.d1o.GetRoleTabDataList(),
            t = this.TabDataList.toString() !== e.toString(),
            i = (this.TabDataList = e, this.TabDataList.length),
            s = this.TabComponent.CreateTabItemDataByLength(i);
        if (this.d1o.GetRoleSystemUiParams()
            .TabRedDot) {
            var n = this.d1o?.GetCurSelectRoleData();
            for (let e = 0; e < i; e++) {
                var o = this.TabDataList[e].ChildViewName,
                    o = this.GetRedDotName(o);
                o && (s[e].RedDotName = o, s[e].RedDotUid = n.GetDataId())
            }
        }
        if (await this.TabComponent.RefreshTabItemAsync(s, t)
            .finally(() => {
                UiLayer_1.UiLayer.SetShowMaskLayer("RefreshTabListAsync", !1)
            }), t) {
            let t = 0;
            for (let e = 0; e < this.TabDataList.length; e++)
                if (this.TabDataList[e].ChildViewName === this.rmo) {
                    t = e;
                    break
                } this.TabComponent.SelectToggleByIndex(t, !0)
        } else this.TabViewComponent?.SetCurrentTabViewState(!0), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.ResetRoleFlag)
    }
    async OnRoleSelectAsync() {
        var e;
        UiLayer_1.UiLayer.SetShowMaskLayer("SelectRoleByDataIdAsync", !0), this.Ckd(this.I6e) && (e = this
                .TabDataList.findIndex((e, t) => !this.Ckd(t)), this.TabComponent.SelectToggleByIndex(e)), this
            .RefreshUiMode(), await this.RefreshTabListAsync()
            .finally(() => {
                UiLayer_1.UiLayer.SetShowMaskLayer("SelectRoleByDataIdAsync", !1)
            })
    }
    async SelectRoleTabOutSide(t, e) {
        var i = new CustomPromise_1.CustomPromise,
            i = (await Promise.all([this.UiViewSequence.PlaySequenceAsync("RoleListStart", i), this
                .SelectRoleOutside(e), this.TabComponent.ShowItemAsync()
            ]), this.d1o.RoleViewState = 0, this.TabDataList.findIndex(e => e.ChildViewName === t));
        this.TabComponent.SelectToggleByIndex(i)
    }
    async SelectRoleOutside(e) {
        e && e !== this.d1o.GetCurSelectRoleId() && await this.JKm(e)
    }
    InitTabComponent() {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe);
        this.TabComponent = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(2), e,
                this.CloseClick), this.L6e = void 0, this.TabComponent.SetCanChange(this.CanToggleChange), this
            .TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(4))
    }
    Ckd(e) {
        var t, i;
        return !(this.TabDataList.length <= 0 || (t = this.d1o.GetCurSelectRoleId(), t = ConfigManager_1
                .ConfigManager.RoleConfig.GetRoleConfig(t), 0 !== (i = this.d1o.GetRoleSystemMode()) &&
                4 !== i) || 5 !== t.RoleType || "RoleAttributeTabView" === this.TabDataList[e]
            .ChildViewName || "RolePhantomTabView" === this.TabDataList[e].ChildViewName ||
            "RolePreviewAttributeTabView" === this.TabDataList[e].ChildViewName)
    }
    hTd() {
        this.B5p.RefreshView()
    }
    nn_(e) {
        this.TabComponent?.SetHelpButtonShowState(!1), "RolePhantomTabView" === e && (this.TabComponent
            ?.SetHelpButtonCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(ConfigManager_1
                    .ConfigManager.PhantomBattleConfig.GetPhantomEquipHelpGroupId())
            }), this.TabComponent?.SetHelpButtonShowState(!0))
    }
    lmo(s, e) {
        const n = this.TabDataList[s].LightSequence;
        var t = this.cVi.get(s);
        t ? (this.RHt && (this.RHt.Stop(), this.smo = !1, this.RHt = void 0), (t = t.SequencePlayer)
            .Play(), this.smo = !0, this.RHt = t) : 1 !== this.amo.get(s) && (this.amo.set(s, 1),
            ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.LevelSequence, e => {
                var t, i;
                ObjectUtils_1.ObjectUtils.IsValid(e) ? (e = e, (i = new UE
                            .MovieSceneSequencePlaybackSettings)
                        .bRestoreState = !0, t = (0, puerts_1.$ref)(void 0), UE.LevelSequencePlayer
                        .CreateLevelSequencePlayer(GlobalData_1.GlobalData.World, e, new UE
                            .MovieSceneSequencePlaybackSettings, t), (t = (0, puerts_1.$unref)(t))
                        .PlaybackSettings = i, t.SetSequence(e), this.cVi.set(s, t), this.RHt && (this
                            .RHt.Stop(), this.smo = !1, this.RHt = void 0), this.I6e === s && (this
                            .RHt = t.SequencePlayer, t.bOverrideInstanceData = !0, i = t
                            .DefaultInstanceData, e = UE.KismetMathLibrary
                            .Conv_TransformDoubleToTransform(RenderModuleController_1
                                .RenderModuleController.GetKuroCurrentUiSceneTransform()), i
                            .TransformOrigin = e, this.RHt.Play(), this.smo = !0)) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("Role", 43, "加载level sequence失败:", ["sequencePath",
                        n
                    ]), this.amo.set(s, 0)
            }, 100, this.MemoryTag))
    }
    Egt() {
        var e;
        1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() && (e = TouchFingerManager_1
            .TouchFingerManager.GetFingerExpandCloseValue(TouchFingerDefine_1.EFingerIndex.One,
                TouchFingerDefine_1.EFingerIndex.Two), this.A8i.AddZoomInput(-e))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (this.Rjt) Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 43, "异步操作执行过程中不能触发引导");
        else {
            if ("Rover" === e[0]) {
                const s = this.d1o.GetRoleIdList(),
                    n = s.findIndex(e => ModelManager_1.ModelManager.RoleModel.IsMainRole(e));
                if (n < 0 || n >= s.length) return;
                const o = this.RoleListComponent?.GetSelfScrollView()
                    ?.GetScrollItemByIndex(n);
                if (!o) return;
                TimerSystem_1.TimerSystem.Next(() => {
                    this.RoleListComponent.GetSelfScrollView()
                        .ScrollTo(o.GetRootItem())
                });
                const r = o.RoleIconItem?.GetRootItem();
                return r ? [r, r] : void 0
            }
            if (2 === e.length && e[0] === GuideConfig_1.GuideConfig.TabTag) {
                this.TabComponent || (t = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this
                        .pqe, this.yqe), this.TabComponent = new TabComponentWithCaptionItem_1
                    .TabComponentWithCaptionItem(this.GetItem(2), t, this.CloseClick));
                var t = this.TabComponent.GetTabComponent()
                    .GetLayout();
                if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 16,
                    "角色界面聚焦引导的额外参数配置有误, 找不到Layout", ["configParams", e]));
                const n = Number(e[1]);
                t = t.GetLayoutItemByIndex(n);
                return t ? [t.GetRootItem(), t.GetIconSprite()] : void(Log_1.Log.CheckError() && Log_1.Log
                    .Error("Guide", 43, "Layout加载未完成"))
            }
            if (2 === e.length && e[0] === GuideConfig_1.GuideConfig.SlotTag) {
                const n = Number(e[1]);
                t = this.RoleListComponent.GetSelfScrollView()
                    .GetScrollItemByIndex(n)
                    .GetToggleForGuide()
                    .RootUIComp;
                return t ? [t, t] : void 0
            }
            t = 2 !== e.length ? e[0] : e.find(e => Number(e) === ModelManager_1.ModelManager.PlayerInfoModel
                .GetPlayerRoleId());
            const i = Number(t),
                s = this.d1o.GetRoleIdList(),
                n = s.findIndex(e => e === i);
            if (n < 0 || n >= s.length) Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 16,
                "角色界面聚焦引导的额外参数配置有误, 找不到角色Id", ["roleId", i]);
            else {
                const o = this.RoleListComponent?.GetSelfScrollView()
                    ?.GetScrollItemByIndex(n);
                if (o) {
                    TimerSystem_1.TimerSystem.Next(() => {
                        this.RoleListComponent.GetSelfScrollView()
                            .ScrollTo(o.GetRootItem())
                    });
                    const r = o.RoleIconItem?.GetRootItem();
                    if (r) return [r, r]
                }
                Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 43, "角色界面聚焦引导的额外参数配置有误, 找不到角色Id", ["roleId",
                    i
                ])
            }
        }
    }
    _Vi() {
        this.UiViewSequence.PlaySequence("RoleListStart")
    }
    umo() {
        this.UiViewSequence.PlaySequence("RoleListClose")
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SwitchRootTabState, this.Cmo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.AttributeComponentEvent, this.gmo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.UiRoleSequenceEndKeyFrame, this.fmo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SelectRoleTab, this.pqe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnRoleInternalViewEnter, this.OnInternalViewEnter), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRoleInternalViewQuit, this.OnInternalViewQuit),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayCameraAnimationStart, this.cmo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSystemChangeRole, this.OnRoleSelect);
        var e = this.GetDraggable(6);
        e.OnPointerBeginDragCallBack.Bind(this.w8i), e.OnPointerDragCallBack.Bind(this.B8i), e
            .OnPointerEndDragCallBack.Bind(this.b8i), e.OnPointerScrollCallBack.Bind(this.N8i), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerRoleLookUp, this.q8i), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerRoleTurn, this.G8i), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerRoleZoom, this.PUn), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.NavigationTriggerRoleReset, this._mo),
            InputDistributeController_1.InputDistributeController.BindTouches([InputMappingsDefine_1
                .touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2
            ], this.Eqt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SwitchRootTabState, this.Cmo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.AttributeComponentEvent, this.gmo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.UiRoleSequenceEndKeyFrame, this.fmo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SelectRoleTab, this.pqe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnRoleInternalViewEnter, this.OnInternalViewEnter), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleInternalViewQuit, this.OnInternalViewQuit),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSystemChangeRole, this.OnRoleSelect)
    }
    pmo() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayCameraAnimationStart, this.cmo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this
                .mmo);
        var e = this.GetDraggable(6);
        e.OnPointerBeginDragCallBack.Unbind(), e.OnPointerDragCallBack.Unbind(), e.OnPointerEndDragCallBack
            .Unbind(), e.OnPointerScrollCallBack.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.NavigationTriggerRoleLookUp, this.q8i), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.NavigationTriggerRoleTurn, this.G8i), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.NavigationTriggerRoleZoom, this.PUn), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.NavigationTriggerRoleReset, this._mo), InputDistributeController_1
            .InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1,
                InputMappingsDefine_1.touchIdMappings.Touch2
            ], this.Eqt)
    }
    P8i() {
        if (UiCameraAnimationManager_1.UiCameraAnimationManager.IsPlayingAnimation()) return !1;
        const t = this.TabViewComponent.GetCurrentTabViewName();
        let i = !1;
        return RoleDefine_1.UI_ROLE_CAN_ROTATE_TABVIEW.forEach(e => {
            t === e && (i = !0)
        }), i
    }
    Z0l(e) {
        for (const t of this.TabDataList)
            if (t.ChildViewName === e) return !0;
        return !1
    }
    RefreshUiMode() {
        this.RefreshRoleSystemModeUiParam()
    }
    RefreshRoleSystemModeUiParam() {
        var e = this.d1o.GetRoleSystemUiParams();
        this.BindRedDot(e.RoleListButtonRedDot), this.SetRoleListButtonVisible(e.RoleListButton), this
            .RoleListComponent.SetRoleSystemUiParams(e), this.RefreshRoleBackgroundMusicSwitchItem()
    }
    LoadFloorEffect() {
        var e = UiSceneManager_1.UiSceneManager.GetActorByTag("RoleFloorCase");
        e && (this.Nlo = EffectUtil_1.EffectUtil.SpawnUiEffect("RoleSystemFloorEffect",
            "[RoleRootView.LoadFloorEffect]", e.D_GetTransform(), new EffectContext_1.EffectContext(
                void 0, e)))
    }
    GetRedDotName(e) {
        return "RoleAttributeTabView" === e ? "RoleAttributeTab" : "RoleResonanceTabNewView" === e ?
            "RoleResonanceTab" : "RolePhantomTabView" === e ? "VisionTabRedDot" : "RoleWeaponTabView" === e ?
            "RoleWeaponTabBreakUp" : void 0
    }
    BindRedDot(e) {
        e ? RedDotController_1.RedDotController.BindRedDot("RoleSelectionList", this.GetItem(8)) : (
            RedDotController_1.RedDotController.UnBindGivenUi("RoleSelectionList", this.GetItem(8)), this
            .GetItem(8)
            .SetUIActive(!1))
    }
    UnBindRedDot() {
        for (const e of this.TabComponent.GetTabItemMap()
                .values()) e.UnBindRedDot();
        RedDotController_1.RedDotController.UnBindRedDot("RoleSelectionList")
    }
    SetRoleListButtonVisible(e) {
        this.GetButton(1)
            .RootUIComp.SetUIActive(e)
    }
    SetRoleListVisible(e) {
        this.GetItem(3)
            .SetUIActive(e)
    }
    RefreshRoleBackgroundMusicSwitchItem() {
        var e = this.d1o.GetRoleSystemUiParams(),
            t = this.d1o?.GetCurSelectRoleData();
        "RoleSkillTabView" === this.rmo && e.BackgroundMusicSwitch && void 0 !== t && !t.IsTrialRole() && t
            .GetRoleConfig()
            .EnableOperateSelfBgm ? (this.GetItem(9)
                .SetUIActive(!0), this.RoleBackgroundMusicSwitchItem?.RefreshByRoleData(t)) : this.GetItem(9)
            .SetUIActive(!1)
    }
    OnBeforeHide() {
        this.pmo(), this.U8i = !1, this.RHt && (this.smo = !1, this.RHt.Stop(), this.RHt = void 0),
            UiCameraManager_1.UiCameraManager.Get()
            .DestroyUiCameraComponent(UiCameraControlRotationComponent_1.UiCameraControlRotationComponent), this
            .A8i = void 0
    }
    OnHandleReleaseScene() {
        this.UDn()
    }
    OnAfterHide() {
        this.RoleListComponent.UnBindRedDot(), this.TabViewComponent.SetCurrentTabViewState(!1)
    }
    OnBeforeDestroy() {
        this.UnBindRedDot(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SelectRoleTabOutside,
                this.OnSelectRoleTabOutside), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .RoleDevTargetRoleIdChange, this.S9d), this.St0?.Destroy(), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Role", 43, "角色界面关闭")
    }
    UDn() {
        this.RDn || (this.RDn = !0, EffectSystem_1.EffectSystem.IsValid(this.Nlo) && EffectSystem_1.EffectSystem
            .StopEffectById(this.Nlo, "[RoleRootView.HandleReleaseScene]", !1), UiSceneManager_1
            .UiSceneManager.DestroyRoleSystemRoleActor(this.dmo), this.dmo = void 0, UiSceneManager_1
            .UiSceneManager.ClearUiSequenceFrame(), ModelManager_1.ModelManager.WeaponModel
            .SetCurSelectViewName(0), RenderUtil_1.RenderUtil.EndPSOSyncMode())
    }
    OnBeforeDestroyImplement() {
        this.UDn(), this.ClearData(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 43, "角色界面销毁")
    }
    ClearData() {
        this.TabViewComponent && (this.TabViewComponent.DestroyTabViewComponent(), this.TabViewComponent =
            void 0), EffectSystem_1.EffectSystem.IsValid(this.Nlo) && (EffectSystem_1.EffectSystem
            .StopEffectById(this.Nlo, "[RoleRootView.ClearData]", !0), this.Nlo = 0);
        for (const e of this.cVi.values()) e.SetShouldLatentDestroy(!0);
        this.cVi.clear(), this.I6e = 0, this.nmo = 0, UiCameraManager_1.UiCameraManager.Get()
            .DestroyUiCameraComponent(UiCameraControlRotationComponent_1.UiCameraControlRotationComponent), this
            .d1o.GetRoleIdList()
            .forEach(e => {
                ModelManager_1.ModelManager.SortModel.ClearSortConfigData(3, 10, e.toString()),
                    ModelManager_1.ModelManager.FilterModel.ClearFilterConfigData(3, 10, e.toString())
            })
    }
    Mt0() {
        var e = "RoleSkillTabView" === this.rmo,
            t = ModelManager_1.ModelManager.RoleModel,
            e = e && t.IsSkillShowTagUnlocked();
        this.GetItem(12)
            .SetUIActive(e), e && (e = t.IsShowSkillShowTag ? 1 : 0, this.GetExtendToggle(13)
                .SetToggleState(e)), this.GetItem(15)
            .SetUIActive(!1)
    }
    async Rt0() {
        this.GetItem(15)
            .SetUIActive(!0), this.St0 || (this.St0 = new DynamicMaskButton_1.DynamicMaskButton, this.St0
                .SetButtonFunction(this.Tt0), await this.St0.Init()), this.St0.SetAttachChildItem(this
                .GetButton(14)
                .RootUIComp), this.St0.SetActive(!0)
    }
}
exports.RoleRootView = RoleRootView;
//# sourceMappingURL=RoleRootView.js.map
