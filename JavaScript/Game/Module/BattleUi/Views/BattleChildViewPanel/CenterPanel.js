"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CenterPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    AutoPilotController_1 = require("../../../AutoPilot/AutoPilotController"),
    QuickHackMarksView_1 = require("../../../QuickHack/View/Marks/QuickHackMarksView"),
    AlterMarksView_1 = require("../AlterMarksView"),
    AutoPilotTrackedMarksView_1 = require("../AutoPilotTrackedMarksView"),
    BattleSkillSlideControlItem_1 = require("../BattleSkillSlideControlItem"),
    BreakWeaknessPanel_1 = require("../Execution/BreakWeaknessPanel"),
    ExecutionPanel_1 = require("../Execution/ExecutionPanel"),
    GrapplingHookPoint_1 = require("../GrapplingHookPoint/GrapplingHookPoint"),
    Joystick_1 = require("../Joystick"),
    JoystickStatic_1 = require("../JoystickStatic"),
    MotorcycleControlHudPanel_1 = require("../Motorcycle/MotorcycleControlHudPanel"),
    MotorcycleControlMobilePanel_1 = require("../Motorcycle/MotorcycleControlMobilePanel"),
    MotorcycleControlPanel_1 = require("../Motorcycle/MotorcycleControlPanel"),
    MotorcycleControlTopPanel_1 = require("../Motorcycle/MotorcycleControlTopPanel"),
    ScanTrackedMarksView_1 = require("../ScanTrackedMarksView"),
    TrackedMarksView_1 = require("../TrackedMarksView"),
    BattleChildViewPanel_1 = require("./BattleChildViewPanel"),
    MoveCursorPanel_1 = require("./MoveCursorPanel"),
    MoveSkillPanel_1 = require("./MoveSkillPanel"),
    forbidMoveTagId = 1616400338;
class CenterPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
        constructor() {
            super(...arguments), this.MJe = void 0, this.EJe = void 0, this.SJe = void 0, this.yJe = [], this.IJe =
                0, this.TJe = void 0, this.LJe = void 0, this.d_g = !1, this.Blg = void 0, this.UJe = void 0, this
                .$vf = void 0, this.X9e = void 0, this.H7m = void 0, this.x9p = void 0, this.Ttg = () => {
                    this.klg()
                }, this.kJe = () => {
                    var t = this.ChildViewData.GetChildVisible(17);
                    this.GetItem(0)
                        .SetUIActive(t), this.SJe?.OnBattleHudVisibleChanged(t)
                }, this.m_g = t => {
                    this.d_g = !t
                }, this.FJe = t => {
                    this.GetItem(2)
                        .SetUIActive(t), this.GetItem(2)
                        .SetRaycastTarget(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("BattleUiSet", 37,
                            "轮盘界面显隐，设置CenterPanel遮罩", ["bVisible", t])
                }, this.VJe = (t, e, i) => {
                    t ? 1 === i ? (this.UJe || (this.UJe = new ExecutionPanel_1.ExecutionPanel, this.UJe.Init(this
                        .RootItem)), this.UJe.ShowByEntity(e, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Battle", 17, "进入处决范围")) : 3 === i && (this.$vf || (this.$vf = new BreakWeaknessPanel_1
                            .BreakWeaknessPanel, Info_1.Info.IsInTouch() ? this.$vf.Init(this.RootItem, this
                                .GetItem(4)) : this.$vf.Init(UiLayer_1.UiLayer.GetBattleViewUnit(1), void 0)),
                        this.$vf.ShowByEntity(e, i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle", 17,
                        "进入破弱范围") : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "离开处决or破弱范围"), this
                        .UJe?.HideByEntity(e), this.$vf?.HideByEntity(e))
                }, this.HJe = t => {
                    this.GetItem(0)
                        .SetUIActive(t), this.GetItem(1)
                        .SetUIActive(t), this.GetItem(2)
                        .SetUIActive(t)
                }, this.fHe = () => {
                    var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
                    this.X9e = t.EntityHandle, this.jJe(), this.$vf?.ChangeRole()
                }, this.jef = void 0, this.$ef = void 0, this.t3f = void 0, this.Wef = () => {
                    this.Qef(), this.lxg()
                }, this.Clg = (t, e) => {
                    0 === t && this.Qef()
                }, this.Xqg = void 0, this.Yqg = t => {
                    this.zqg()
                }, this.G7g = () => {
                    this.lxg()
                }, this.$rC = t => {
                    this.GetItem(0)
                        .SetUIActive(t)
                }
        }
        OnRegisterComponent() {
            var t = this.GetOperationType();
            2 === t ? this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem],
                [2, UE.UIItem]
            ] : 1 === t && (this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem],
                [2, UE.UIItem],
                [3, UE.UIItem],
                [4, UE.UIItem]
            ])
        }
        InitializeTemp() {
            this.kJe(), this.X9e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
        }
        async InitializeAsync() {
            await Promise.all([this.WJe(), this.KJe(), this.QJe(), this.$7m(), this.B9p(), this.XJe()]), this
                .GetItem(2)
                .SetUIActive(!1), Info_1.Info.IsInTouch() && this.GetItem(4)
                .SetUIActive(!1), this.klg(), this.Qef()
        }
        OnShowBattleChildViewPanel() {
            this.TJe?.ShowBattleVisibleChildView(), this.lxg(), this.MJe?.OnShowBattleChildViewPanel(), this.H7m
                ?.OnShowBattleChildViewPanel(), this.$ef?.OnShowBattleChildViewPanel(), this.x9p
                ?.OnShowBattleChildViewPanel()
        }
        OnHideBattleChildViewPanel() {
            this.TJe?.HideBattleVisibleChildView(), this.MJe?.OnHideBattleChildViewPanel(), this.H7m
                ?.OnHideBattleChildViewPanel(), this.$ef?.OnHideBattleChildViewPanel()
        }
        SetEventVisible(t) {}
        Reset() {
            this.MJe = void 0, this.H7m = void 0, this.SJe = void 0, this.TJe = void 0, this.Blg?.Destroy(), this
                .Blg = void 0, this.UJe?.Destroy(), this.UJe = void 0, this.$vf?.Destroy(), this.$vf = void 0, this
                .jef && (this.jef.Destroy(), this.jef = void 0), this.$ef && (this.$ef.Destroy(), this.$ef =
                void 0), this.t3f && (this.t3f.Destroy(), this.t3f = void 0), this.Xqg && (this.Xqg.Destroy(), this
                    .Xqg = void 0, ModelManager_1.ModelManager.BattleUiModel.SlideControlData.ForceStop()), this.yJe
                .length = 0, super.Reset()
        }
        AddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.fHe),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ExploreComponentTargetChanged, this.Ttg),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRouletteViewVisibleChanged, this.FJe),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterOrExitExecutionRange, this.VJe),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GmOnlyShowJoyStick, this.HJe), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.Wef), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.EnableGrapplingHookMark, this.m_g), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnSetBattleUiChildCacheState, this.Clg), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.BattleUiSlideControlVisibleChanged, this.Yqg),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMotorcycleRoundJoystickChanged, this.G7g),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAutoPilotTrackMarkVisibleChanged, this
                .$rC), this.ChildViewData.AddCallback(17, this.kJe)
        }
        RemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.fHe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ExploreComponentTargetChanged, this.Ttg),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRouletteViewVisibleChanged, this.FJe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterOrExitExecutionRange, this.VJe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GmOnlyShowJoyStick, this.HJe),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.Wef),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnableGrapplingHookMark, this.m_g),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSetBattleUiChildCacheState, this.Clg),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiSlideControlVisibleChanged, this
                    .Yqg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnMotorcycleRoundJoystickChanged, this.G7g), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnAutoPilotTrackMarkVisibleChanged, this.$rC), this.ChildViewData.RemoveCallback(17,
                    this.kJe)
        }
        OnTickBattleChildViewPanel(t) {
            CenterPanel.$Je.Start(), this.TJe?.Tick(t), this.LJe?.Tick(t), this.jef?.Tick(t), this.$ef?.Tick(t),
                this.t3f?.Tick(t), this.Xqg?.Tick(t), CenterPanel.$Je.Stop(), CenterPanel.YJe.Start(), this.SJe
                .Update(t), this.qlg(), this.$vf?.Tick(t), CenterPanel.YJe.Stop()
        }
        OnAfterTickBattleChildViewPanel(t) {
            CenterPanel.JJe.Start(), this.MJe?.Update(t), CenterPanel.JJe.Stop(), CenterPanel.zJe.Start(), this.EJe
                .Update(), CenterPanel.zJe.Stop(), CenterPanel.ZJe.Start(), this.eze(), CenterPanel.ZJe.Stop(),
                CenterPanel.W7m.Start(), this.H7m?.Update(t), CenterPanel.W7m.Stop(), CenterPanel.k9p.Start(), this
                .x9p?.Update(), CenterPanel.k9p.Stop()
        }
        Olg(t) {
            var e;
            this.Blg ? (this.Blg.UpdateHookPointLocation(t.ToUeVector()), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Battle", 79, "已创建钩锁点交互提示, 更新位置")) : (e = UiLayer_1.UiLayer.GetBattleViewUnit(1), this.Blg =
                new GrapplingHookPoint_1.GrapplingHookPoint(t, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Battle", 79, "创建钩锁点交互提示"))
        }
        Glg() {
            this.Blg && (this.Blg.Destroy(), this.Blg = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle",
                79, "移除钩锁点交互提示")
        }
        qlg() {
            var t, e;
            this.Blg && (t = ModelManager_1.ModelManager.ExploreModel.GetActiveExploreComponent())
                ?.Valid && (e = t.FocusTarget, t.FocusTargetLegal) && e?.Valid && e.IsMovable() && this.Blg
                .UpdateHookPointLocation(e.HookLocation.ToUeVector())
        }
        klg() {
            var t, e = ModelManager_1.ModelManager.ExploreModel.GetActiveExploreComponent();
            !e?.Valid || (t = e.FocusTarget, e = e.FocusTargetLegal, !t) || this.d_g ? this.Glg() : (this.Olg(t
                .HookLocation), e ? this.Blg?.EnableMarker() : this.Blg?.DisableMarker())
        }
        GetExecutionItem() {
            return this.UJe?.GetExecutionItem()
        }
        eze() {
            var t;
            this.Blg && ((t = ModelManager_1.ModelManager.ExploreModel.GetActiveExploreComponent())
                ?.Valid && t.FocusTarget?.Valid ? t.FocusTargetLegal ? (this.Blg.EnableMarker(), this.Blg
                    .AfterTick()) : this.Blg.DisableMarker() : this.Glg())
        }
        async WJe() {
            var t = this.GetItem(0);
            this.MJe = await this.NewStaticChildViewAsync(t.GetOwner(), TrackedMarksView_1.TrackedMarksView)
        }
        async KJe() {
            var t = this.GetItem(0);
            this.EJe = await this.NewStaticChildViewAsync(t.GetOwner(), ScanTrackedMarksView_1.ScanTrackedMarksView)
        }
        async QJe() {
            var t = this.GetItem(1);
            this.SJe = await this.NewStaticChildViewAsync(t.GetOwner(), AlterMarksView_1.AlterMarksView)
        }
        async $7m() {
            var t = this.GetItem(0);
            this.H7m = await this.NewStaticChildViewAsync(t.GetOwner(), AutoPilotTrackedMarksView_1
                .AutoPilotTrackedMarksView)
        }
        async B9p() {
            var t = this.GetItem(0);
            this.x9p = await this.NewStaticChildViewAsync(t.GetOwner(), QuickHackMarksView_1.QuickHackMarksView)
        }
        async XJe() {
            var t;
            1 === this.GetOperationType() && (t = this.GetItem(3), this.TJe = await this.NewStaticChildViewAsync(t
                .GetOwner(), Joystick_1.Joystick, this.RootItem)), this.jJe()
        }
        jJe() {
            if (this.X9e?.Valid) {
                this.TJe && (this.ClearAllTagSignificantChangedCallback(), this.ListenForTagSignificantChanged(this
                    .X9e, forbidMoveTagId, (t, e) => {
                        this.TJe.SetForbidMove(e)
                    }), this.TJe.SetForbidMove(this.ContainsTag(this.X9e, forbidMoveTagId)));
                var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
                let t = 0;
                e?.RoleBattleViewInfo && (t = e.RoleBattleViewInfo.JoystickType), this.IJe !== t && (this.IJe = t,
                    this.TJe?.SetVisible(3, 0 === t), this.lxg(), this.LJe && (this.LJe.Destroy(), this.LJe =
                        void 0), 1 === t && ((e = new MoveSkillPanel_1.MoveSkillPanel)
                        .CreateDynamic(this.GetRootItem()), this.LJe = e), 3 === t) && (1 === this
                    .GetOperationType() ? this.NewDynamicChildViewByResourceIdWithCallback(this.RootItem,
                        "PnlLevelJoystick", JoystickStatic_1.JoystickStatic, !0, t => {
                            (this.LJe = t)
                            .SetVisible(3, !0), t.SetEnable(!0), t.ShowBattleVisibleChildView()
                        }, this.RootItem) : ((e = new MoveCursorPanel_1.MoveCursorPanel)
                        .CreateDynamic(this.GetRootItem()), this.LJe = e))
            }
        }
        lxg() {
            var t = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData;
            t.IsDriving && !t.GetIsRoundJoystick() ? this.TJe?.SetEnable(!1) : this.TJe?.SetEnable(0 === this.IJe)
        }
        Qef() {
            this.z_g()
        }
        z_g() {
            var t, e = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving,
                i = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsNeedCacheUi;
            let s = !1;
            if (i) {
                if (this.jef || (Info_1.Info.IsInTouch() ? this.jef = new MotorcycleControlMobilePanel_1
                        .MotorcycleControlMobilePanel : this.jef = new MotorcycleControlPanel_1
                        .MotorcycleControlPanel, this.jef.Init(this.GetRootItem(), "UiItem_MotorcycleControl"),
                        s = !0), this.$ef || (this.$ef = new MotorcycleControlTopPanel_1.MotorcycleControlTopPanel,
                        this.$ef.Init(this.GetRootItem(), "UiItem_MotorcycleControlTop")), this.t3f || (this.t3f =
                        new MotorcycleControlHudPanel_1.MotorcycleControlHudPanel, t = UiLayer_1.UiLayer
                        .GetBattleViewUnit(1), this.t3f.Init(t, "UiItem_MotoParkourHUD_T")), s) return
            } else if (e) return this.jef || (Info_1.Info.IsInTouch() ? this.jef =
                new MotorcycleControlMobilePanel_1.MotorcycleControlMobilePanel : this.jef =
                new MotorcycleControlPanel_1.MotorcycleControlPanel, this.jef.Init(this.GetRootItem(),
                    "UiItem_MotorcycleControl")), this.$ef || (this.$ef = new MotorcycleControlTopPanel_1
                .MotorcycleControlTopPanel, this.$ef.Init(this.GetRootItem(), "UiItem_MotorcycleControlTop")
                ), void(this.t3f || (this.t3f = new MotorcycleControlHudPanel_1.MotorcycleControlHudPanel,
                    t = UiLayer_1.UiLayer.GetBattleViewUnit(1), this.t3f.Init(t, "UiItem_MotoParkourHUD_T")
                    ));
            e ? (this.jef && !this.jef.IsCreateOrCreating && this.jef.ShowBattleVisibleChildView(), this.$ef && !
                this.$ef.IsCreateOrCreating && this.$ef.ShowBattleVisibleChildView(), this.t3f && !this.t3f
                .IsCreateOrCreating && this.t3f.ShowBattleVisibleChildView()) : (this.jef && (i ? this.jef
                    .HideBattleVisibleChildView() : (this.jef.Destroy(), this.jef = void 0)), this.$ef && (i ?
                    this.$ef.HideBattleVisibleChildView() : (this.$ef.Destroy(), this.$ef = void 0)), this
                .t3f && (i ? this.t3f.HideBattleVisibleChildView() : (this.t3f.Destroy(), this.t3f = void 0)))
        }
        GetGuideUiItemAndUiItemForShowEx(t) {
            if ("MotorMobile" === t[0]) return this.GDg(this.jef, t) ?? this.GDg(this.$ef, t) ?? this.GDg(
                AutoPilotController_1.AutoPilotController.AutoPilotViewInstance, t)
        }
        GDg(t, e) {
            var i;
            if (t) return i = e[1], e = e[2], i = i ? t.GetGuideUiItem(i) : void 0, t = e ? t.GetGuideUiItem(e) :
                void 0, i && t ? [i, t] : i ? [i, i] : void 0
        }
        zqg() {
            ModelManager_1.ModelManager.BattleUiModel.SlideControlData.GetVisible() ? (this.Xqg || (this.Xqg =
                    new BattleSkillSlideControlItem_1.BattleSkillSlideControlItem, this.Xqg
                    .CreateByResourceIdAsync("UiItem_AimisiFlyControl", this.RootItem)), this.Xqg
                .SetComponentActive(!0)) : this.Xqg && this.Xqg.SetComponentActive(!1)
        }
    }(exports.CenterPanel = CenterPanel)
    .JJe = Stats_1.Stat.Create("[BattleView]CenterPanelTick1"), CenterPanel.zJe = Stats_1.Stat.Create(
        "[BattleView]CenterPanelTick2"), CenterPanel.$Je = Stats_1.Stat.Create("[BattleView]CenterPanelTick5"),
    CenterPanel.ZJe = Stats_1.Stat.Create("[BattleView]CenterPanelTick6"), CenterPanel.YJe = Stats_1.Stat.Create(
        "[BattleView]CenterPanelTick9"), CenterPanel.W7m = Stats_1.Stat.Create("[BattleView]CenterPanelTick7"),
    CenterPanel.k9p = Stats_1.Stat.Create("[BattleView]CenterPanelTick8");
//# sourceMappingURL=CenterPanel.js.map
