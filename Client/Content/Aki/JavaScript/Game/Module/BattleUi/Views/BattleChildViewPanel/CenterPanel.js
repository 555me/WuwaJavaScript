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
    AlterMarksView_1 = require("../AlterMarksView"),
    AutoPilotTrackedMarksView_1 = require("../AutoPilotTrackedMarksView"),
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
        super(...arguments), this.MJe = void 0, this.EJe = void 0, this.SJe = void 0, this.yJe = [], this.IJe = 0, this.TJe = void 0, this.LJe = void 0, this.nXf = !1, this.PKf = void 0, this.UJe = void 0, this.Q0f = void 0, this.X9e = void 0, this.V6m = void 0, this.cHf = () => {
            this.AKf()
        }, this.kJe = () => {
            var t = this.ChildViewData.GetChildVisible(17);
            this.GetItem(0).SetUIActive(t), this.SJe?.OnBattleHudVisibleChanged(t)
        }, this.sXf = t => {
            this.nXf = !t
        }, this.FJe = t => {
            this.GetItem(2).SetUIActive(t), this.GetItem(2).SetRaycastTarget(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("BattleUiSet", 37, "轮盘界面显隐，设置CenterPanel遮罩", ["bVisible", t])
        }, this.VJe = (t, e, i) => {
            t ? 1 === i ? (this.UJe || (this.UJe = new ExecutionPanel_1.ExecutionPanel, this.UJe.Init(this.RootItem)), this.UJe.ShowByEntity(e, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "进入处决范围")) : 3 === i && (this.Q0f || (this.Q0f = new BreakWeaknessPanel_1.BreakWeaknessPanel, Info_1.Info.IsInTouch() ? this.Q0f.Init(this.RootItem) : this.Q0f.Init(UiLayer_1.UiLayer.GetBattleViewUnit(1))), this.Q0f.ShowByEntity(e, i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle", 17, "进入破弱范围") : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "离开处决or破弱范围"), this.UJe?.HideByEntity(e), this.Q0f?.HideByEntity(e))
        }, this.HJe = t => {
            this.GetItem(0).SetUIActive(t), this.GetItem(1).SetUIActive(t), this.GetItem(2).SetUIActive(t)
        }, this.fHe = () => {
            var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
            this.X9e = t.EntityHandle, this.jJe()
        }, this.oJm = void 0, this.nJm = void 0, this.lkf = void 0, this.sJm = () => {
            this.aJm(), this.Ntg()
        }, this.yKf = (t, e) => {
            0 === t && this.aJm()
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
            [3, UE.UIItem]
        ])
    }
    InitializeTemp() {
        this.kJe(), this.X9e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
    }
    async InitializeAsync() {
        await Promise.all([this.WJe(), this.KJe(), this.QJe(), this.j6m(), this.XJe()]), this.GetItem(2).SetUIActive(!1), this.AKf(), this.aJm()
    }
    OnShowBattleChildViewPanel() {
        this.TJe?.ShowBattleVisibleChildView(), this.MJe?.OnShowBattleChildViewPanel(), this.V6m?.OnShowBattleChildViewPanel(), this.nJm?.OnShowBattleChildViewPanel()
    }
    OnHideBattleChildViewPanel() {
        this.TJe?.HideBattleVisibleChildView(), this.MJe?.OnHideBattleChildViewPanel(), this.V6m?.OnHideBattleChildViewPanel(), this.nJm?.OnHideBattleChildViewPanel()
    }
    SetEventVisible(t) {}
    Reset() {
        this.MJe = void 0, this.V6m = void 0, this.SJe = void 0, this.TJe = void 0, this.PKf?.Destroy(), this.PKf = void 0, this.UJe?.Destroy(), this.UJe = void 0, this.Q0f?.Destroy(), this.Q0f = void 0, this.oJm && (this.oJm.Destroy(), this.oJm = void 0), this.nJm && (this.nJm.Destroy(), this.nJm = void 0), this.lkf && (this.lkf.Destroy(), this.lkf = void 0), this.yJe.length = 0, super.Reset()
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.fHe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ExploreComponentTargetChanged, this.cHf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRouletteViewVisibleChanged, this.FJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterOrExitExecutionRange, this.VJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GmOnlyShowJoyStick, this.HJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.sJm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EnableGrapplingHookMark, this.sXf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSetBattleUiChildCacheState, this.yKf), this.ChildViewData.AddCallback(17, this.kJe)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.fHe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ExploreComponentTargetChanged, this.cHf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRouletteViewVisibleChanged, this.FJe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterOrExitExecutionRange, this.VJe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GmOnlyShowJoyStick, this.HJe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.sJm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EnableGrapplingHookMark, this.sXf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSetBattleUiChildCacheState, this.yKf), this.ChildViewData.RemoveCallback(17, this.kJe)
    }
    OnTickBattleChildViewPanel(t) {
        CenterPanel.$Je.Start(), this.TJe?.Tick(t), this.LJe?.Tick(t), this.oJm?.Tick(t), this.nJm?.Tick(t), this.lkf?.Tick(t), CenterPanel.$Je.Stop(), CenterPanel.YJe.Start(), this.SJe.Update(t), this.DKf(), this.Q0f?.Tick(t), CenterPanel.YJe.Stop()
    }
    OnAfterTickBattleChildViewPanel(t) {
        CenterPanel.JJe.Start(), this.MJe?.Update(t), CenterPanel.JJe.Stop(), CenterPanel.zJe.Start(), this.EJe.Update(), CenterPanel.zJe.Stop(), CenterPanel.ZJe.Start(), this.eze(), CenterPanel.ZJe.Stop(), CenterPanel.H6m.Start(), this.V6m?.Update(t), CenterPanel.H6m.Stop()
    }
    UKf(t) {
        var e;
        this.PKf ? (this.PKf.UpdateHookPointLocation(t.ToUeVector()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 79, "已创建钩锁点交互提示, 更新位置")) : (e = UiLayer_1.UiLayer.GetBattleViewUnit(1), this.PKf = new GrapplingHookPoint_1.GrapplingHookPoint(t, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 79, "创建钩锁点交互提示"))
    }
    xKf() {
        this.PKf && (this.PKf.Destroy(), this.PKf = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle", 79, "移除钩锁点交互提示")
    }
    DKf() {
        var t, e;
        this.PKf && (t = ModelManager_1.ModelManager.ExploreModel.GetActiveExploreComponent())?.Valid && (e = t.FocusTarget, t.FocusTargetLegal) && e?.Valid && e.IsMovable() && this.PKf.UpdateHookPointLocation(e.HookLocation.ToUeVector())
    }
    AKf() {
        var t, e = ModelManager_1.ModelManager.ExploreModel.GetActiveExploreComponent();
        !e?.Valid || (t = e.FocusTarget, e = e.FocusTargetLegal, !t) || this.nXf ? this.xKf() : (this.UKf(t.HookLocation), e ? this.PKf?.EnableMarker() : this.PKf?.DisableMarker())
    }
    GetExecutionItem() {
        return this.UJe?.GetExecutionItem()
    }
    eze() {
        var t;
        this.PKf && ((t = ModelManager_1.ModelManager.ExploreModel.GetActiveExploreComponent())?.Valid && t.FocusTarget?.Valid ? t.FocusTargetLegal ? (this.PKf.EnableMarker(), this.PKf.AfterTick()) : this.PKf.DisableMarker() : this.xKf())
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
    async j6m() {
        var t = this.GetItem(0);
        this.V6m = await this.NewStaticChildViewAsync(t.GetOwner(), AutoPilotTrackedMarksView_1.AutoPilotTrackedMarksView)
    }
    async XJe() {
        var t;
        1 === this.GetOperationType() && (t = this.GetItem(3), this.TJe = await this.NewStaticChildViewAsync(t.GetOwner(), Joystick_1.Joystick, this.RootItem)), this.jJe()
    }
    jJe() {
        if (this.X9e?.Valid) {
            this.TJe && (this.ClearAllTagSignificantChangedCallback(), this.ListenForTagSignificantChanged(this.X9e, forbidMoveTagId, (t, e) => {
                this.TJe.SetForbidMove(e)
            }), this.TJe.SetForbidMove(this.ContainsTag(this.X9e, forbidMoveTagId)));
            var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
            let t = 0;
            e?.RoleBattleViewInfo && (t = e.RoleBattleViewInfo.JoystickType), this.IJe !== t && (this.IJe = t, this.TJe?.SetVisible(3, 0 === t), this.Ntg(), this.LJe && (this.LJe.Destroy(), this.LJe = void 0), 1 === t && ((e = new MoveSkillPanel_1.MoveSkillPanel).CreateDynamic(this.GetRootItem()), this.LJe = e), 3 === t) && (1 === this.GetOperationType() ? this.NewDynamicChildViewByResourceIdWithCallback(this.RootItem, "PnlLevelJoystick", JoystickStatic_1.JoystickStatic, !0, t => {
                (this.LJe = t).SetVisible(3, !0), t.SetEnable(!0), t.ShowBattleVisibleChildView()
            }, this.RootItem) : ((e = new MoveCursorPanel_1.MoveCursorPanel).CreateDynamic(this.GetRootItem()), this.LJe = e))
        }
    }
    Ntg() {
        ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving ? this.TJe?.SetEnable(!1) : this.TJe?.SetEnable(0 === this.IJe)
    }
    aJm() {
        this.qXf()
    }
    qXf() {
        var t, e = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving,
            i = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsNeedCacheUi;
        let s = !1;
        if (i) {
            if (this.oJm || (Info_1.Info.IsInTouch() ? this.oJm = new MotorcycleControlMobilePanel_1.MotorcycleControlMobilePanel : this.oJm = new MotorcycleControlPanel_1.MotorcycleControlPanel, this.oJm.Init(this.GetRootItem(), "UiItem_MotorcycleControl"), s = !0), this.nJm || (this.nJm = new MotorcycleControlTopPanel_1.MotorcycleControlTopPanel, this.nJm.Init(this.GetRootItem(), "UiItem_MotorcycleControlTop")), this.lkf || (this.lkf = new MotorcycleControlHudPanel_1.MotorcycleControlHudPanel, t = UiLayer_1.UiLayer.GetBattleViewUnit(1), this.lkf.Init(t, "UiItem_MotoParkourHUD_T")), s) return
        } else if (e) return this.oJm || (Info_1.Info.IsInTouch() ? this.oJm = new MotorcycleControlMobilePanel_1.MotorcycleControlMobilePanel : this.oJm = new MotorcycleControlPanel_1.MotorcycleControlPanel, this.oJm.Init(this.GetRootItem(), "UiItem_MotorcycleControl")), this.nJm || (this.nJm = new MotorcycleControlTopPanel_1.MotorcycleControlTopPanel, this.nJm.Init(this.GetRootItem(), "UiItem_MotorcycleControlTop")), void(this.lkf || (this.lkf = new MotorcycleControlHudPanel_1.MotorcycleControlHudPanel, t = UiLayer_1.UiLayer.GetBattleViewUnit(1), this.lkf.Init(t, "UiItem_MotoParkourHUD_T")));
        e ? (this.oJm && !this.oJm.IsCreateOrCreating && this.oJm.ShowBattleVisibleChildView(), this.nJm && !this.nJm.IsCreateOrCreating && this.nJm.ShowBattleVisibleChildView(), this.lkf && !this.lkf.IsCreateOrCreating && this.lkf.ShowBattleVisibleChildView()) : (this.oJm && (i ? this.oJm.HideBattleVisibleChildView() : (this.oJm.Destroy(), this.oJm = void 0)), this.nJm && (i ? this.nJm.HideBattleVisibleChildView() : (this.nJm.Destroy(), this.nJm = void 0)), this.lkf && (i ? this.lkf.HideBattleVisibleChildView() : (this.lkf.Destroy(), this.lkf = void 0)))
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if ("MotorMobile" === t[0]) return this.ktg(this.oJm, t) ?? this.ktg(this.nJm, t) ?? this.ktg(AutoPilotController_1.AutoPilotController.AutoPilotViewInstance, t)
    }
    ktg(t, e) {
        var i;
        if (t) return i = e[1], e = e[2], i = i ? t.GetGuideUiItem(i) : void 0, t = e ? t.GetGuideUiItem(e) : void 0, i && t ? [i, t] : i ? [i, i] : void 0
    }
}(exports.CenterPanel = CenterPanel).JJe = Stats_1.Stat.Create("[BattleView]CenterPanelTick1"), CenterPanel.zJe = Stats_1.Stat.Create("[BattleView]CenterPanelTick2"), CenterPanel.$Je = Stats_1.Stat.Create("[BattleView]CenterPanelTick5"), CenterPanel.ZJe = Stats_1.Stat.Create("[BattleView]CenterPanelTick6"), CenterPanel.YJe = Stats_1.Stat.Create("[BattleView]CenterPanelTick9"), CenterPanel.H6m = Stats_1.Stat.Create("[BattleView]CenterPanelTick7");
//# sourceMappingURL=CenterPanel.js.map