"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkillButtonPanel = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    BattleSkillExploreItem_1 = require("../BattleSkillExploreItem"),
    BattleSkillItem_1 = require("../BattleSkillItem"),
    BehaviorButton_1 = require("../BehaviorButton"),
    BattleChildViewPanel_1 = require("./BattleChildViewPanel"),
    INIT_OFFSET_X = -86,
    ITEM_WIDTH = 144,
    MOBILE_INDEX_EXPLORE_ITEM = 3,
    actionNameList = [InputMappingsDefine_1.actionMappings.攻击, InputMappingsDefine_1.actionMappings.大招,
        InputMappingsDefine_1.actionMappings.幻象1, InputMappingsDefine_1.actionMappings.幻象2, InputMappingsDefine_1
        .actionMappings.技能1, InputMappingsDefine_1.actionMappings.闪避, InputMappingsDefine_1.actionMappings.瞄准,
        InputMappingsDefine_1.actionMappings.锁定目标, InputMappingsDefine_1.actionMappings.载具漂移, InputMappingsDefine_1
        .actionMappings.载具子弹跳, InputMappingsDefine_1.actionMappings.载具退场技和下车, InputMappingsDefine_1.actionMappings
        .载具探索工具, InputMappingsDefine_1.actionMappings.载具氮气, InputMappingsDefine_1.actionMappings.载具空中抬升,
        InputMappingsDefine_1.actionMappings.载具子弹跳1, InputMappingsDefine_1.actionMappings.载具视角切换, InputMappingsDefine_1
        .actionMappings.载具锁定目标
    ],
    SECOND_LAYOUT_START_COUNT = 6;
class SkillButtonPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.lZe = [], this.Tet = new Map, this.Let = Stats_1.Stat.Create(
                "[SkillButton]RefreshAllBattleSkillItem"), this.Pnm = Stats_1.Stat.Create(
                "[SkillButton]RefreshSkillItemLayoutStat"), this.Det = void 0, this.$Qe = !1, this.Anm = [],
            this.DXe = (0, puerts_1.$ref)(0), this.RXe = (0, puerts_1.$ref)(0), this.Dnm = 1.77778, this.Cam =
            1.33333, this.Unm = void 0, this.Ret = t => {
                if (t)
                    for (const e of this.lZe) e.RefreshEnable(!0)
            }, this.RQe = (t, e) => {
                10031 === t && this.Uet(102)
                    ?.SetActive(e)
            }, this.uZe = t => {
                4 !== t && 3 !== t && (this.cZe(), this.wet(), this.Aet(), this.Bnm())
            }, this.mZe = () => {
                this.dZe()
            }, this.CZe = () => {
                Info_1.Info.IsInTouch() && ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving ||
                    (this.cZe(), this.Aet(), this.Bnm())
            }, this.gZe = (t, e) => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.GetSkillButtonData() && t.RefreshEnable()
            }, this.pZe = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.GetSkillButtonData() && (t.RefreshVisible(), t.RefreshKey(), Info_1.Info.IsInTouch() || (
                    this.Aet(), this.Bnm()))
            }, this.vZe = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.GetSkillButtonData() && t.RefreshDynamicEffect()
            }, this.b6g = (t, e = -1, i = 0) => {
                t = this.GetBattleSkillItemByButtonType(t);
                t?.GetSkillButtonData() && t.RefreshCustomHdData(e, i)
            }, this.EZe = t => {
                var e = ModelManager_1.ModelManager.SkillButtonUiModel.GetSkillButtonDataByButton(t);
                e && (t = this.GetBattleSkillItemByButtonType(t)) && (e.GetSkillId() ? t.Refresh(e) : t
                    .Deactivate(), Info_1.Info.IsInTouch() || this.Aet())
            }, this.yZe = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.RefreshAttribute(!0)
            }, this.IZe = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && (t.RefreshSkillIcon(), t.RefreshSkillName())
            }, this.TZe = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.RefreshSkillCoolDown()
            }, this.lvl = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && (t.RefreshSkillButtonLongPress(), t.RefreshConfigLongPress())
            }, this.$Xd = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.RefreshExtraEffect()
            }, this.Jqg = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.RefreshSlideControl()
            }, this.nKm = t => {
                t = this.Uet(t);
                t && t.RefreshEnable(!1)
            }, this.DZe = t => {
                t = this.Uet(t);
                t && t.RefreshVisible()
            }, this.sKm = t => {
                t = this.Uet(t);
                t && t.RefreshAll()
            }, this.aKm = t => {
                t = this.Uet(t);
                t && t.RefreshSkillIcon()
            }, this.hKm = t => {
                t = this.Uet(t);
                t && t.RefreshDynamicEffect()
            }, this.LZe = t => {
                for (const e of this.lZe) e.PauseGame(t)
            }, this.zze = () => {
                for (const t of this.lZe) t.RefreshTimeDilation()
            }, this.XBo = () => {
                Info_1.Info.IsInGamepad() ? this.SetVisible(5, !1) : (this.SetVisible(5, !0), this.cZe(), this
                    .Aet(), this.Bnm())
            }, this.bet = t => {
                ModelManager_1.ModelManager.SkillButtonUiModel.CurSkillButtonIndexData.IsNormalButtonTypeList &&
                    !ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()
                    ?.IsPhantom() && this.$Qe !== t && this.qet(t, !0)
            }, this.xQe = () => {
                this.xnm(), this.Bnm()
            }, this.knm = () => {
                this.qnm()
            }, this.Onm = () => {
                this.Unm = void 0, this.Bnm()
            }, this.bMe = (t, e) => {
                if (0 === e)
                    if (t === InputMappingsDefine_1.actionMappings.瞄准 || t === InputMappingsDefine_1
                        .actionMappings.载具视角切换)(e = this.Tet.get(101))
                        ?.GetActionName() === t && e.OnInputAction();
                    else if (t === InputMappingsDefine_1.actionMappings.锁定目标 || t === InputMappingsDefine_1
                    .actionMappings.载具锁定目标)(e = this.Tet.get(102))
                    ?.GetActionName() === t && e.OnInputAction();
                else
                    for (const s of this.lZe) {
                        var i = s.GetSkillButtonData();
                        if (i && i.GetActionName() === t) return void s.OnInputAction()
                    }
            }, this.Pqf = () => {
                this.RefreshKeyItemEnableInMotorcycle()
            }, this.Wef = () => {
                if (!Info_1.Info.IsInTouch() && !ModelManager_1.ModelManager.BattleUiModel.MotorcycleData
                    ?.IsDriving) {
                    for (const t of this.lZe) t.GetKeyItem()
                        ?.SetEnable(!0);
                    for (const e of this.Tet.values()) e.GetKeyItem()
                        ?.SetEnable(!0)
                }
            }
    }
    OnRegisterComponent() {
        switch (this.GetOperationType()) {
            case 2:
            case 1:
                this.ComponentRegisterInfos = [
                    [0, UE.UIItem],
                    [1, UE.UIItem],
                    [2, UE.UIItem],
                    [3, UE.UIItem],
                    [4, UE.UIItem],
                    [5, UE.UIItem],
                    [6, UE.UIItem],
                    [7, UE.UIItem],
                    [8, UE.UIItem],
                    [9, UE.UIItem],
                    [10, UE.UIItem]
                ]
        }
    }
    async InitializeAsync() {
        await Promise.all([this.NewAllBattleSkillItems(), this.Oet()]), this.SetVisible(5, !Info_1.Info
            .IsInGamepad()), this.cZe(), this.wet(), this.Aet();
        var t = CommonParamById_1.configCommonParamById.GetFloatConfig("SkillButtonLayoutAspectRatio");
        t && (this.Cam = t), this.xnm(), this.Bnm()
    }
    Reset() {
        this.lZe.length = 0, super.Reset(), this.Det = void 0, this.Gnm()
    }
    OnAfterShow() {
        for (const t of this.lZe) t.RefreshEnable(!0);
        for (const e of this.Tet.values()) e.UpdateAlpha()
    }
    OnHideBattleChildViewPanel() {
        for (const t of this.lZe) t.IsShowOrShowing && t.TryReleaseButton();
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonPanelVisibleChange)
    }
    OnShowBattleChildViewPanel() {
        for (const t of this.lZe) t.RefreshSkillCoolDownOnShow();
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonPanelVisibleChange)
    }
    OnTickBattleChildViewPanel(t) {
        if (this.Visible)
            for (const e of this.lZe) e.Tick(t)
    }
    cZe() {
        if (!Info_1.Info.IsInGamepad()) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                "SkillButtonPanel RefreshAllBattleSkillItems"), this.Let.Start();
            var e = ModelManager_1.ModelManager.SkillButtonUiModel,
                i = e.GetButtonTypeList();
            for (let t = 0; t < this.lZe.length; t++) {
                var s = i[t],
                    n = this.lZe[t],
                    h = e.GetSkillButtonDataByButton(s);
                h ? s && !(s < 0) && h.GetSkillId() ? n.Refresh(h) : n.Deactivate() : n.Deactivate()
            }
            this.Let.Stop()
        }
    }
    dZe() {
        for (const t of this.lZe) t.Deactivate()
    }
    async NewAllBattleSkillItems() {
        let t = void 0;
        var e, i, s = this.GetOperationType();
        2 === s ? (t = [this.GetItem(0)
                .GetOwner(), this.GetItem(1)
                .GetOwner(), this.GetItem(2)
                .GetOwner(), this.GetItem(3)
                .GetOwner(), this.GetItem(4)
                .GetOwner(), this.GetItem(5)
                .GetOwner(), this.GetItem(8)
                .GetOwner()
            ], e = this.GetItem(9), i = this.GetItem(10), this.Anm.push({
                Item: e,
                Index: 0
            }), this.Anm.push({
                Item: i,
                Index: 1
            }), this.GetItem(8)
            .GetParentAsUIItem()
            ?.SetUIParent(e)) : 1 === s && (t = [this.GetItem(0)
            .GetOwner(), this.GetItem(1)
            .GetOwner(), this.GetItem(2)
            .GetOwner(), this.GetItem(3)
            .GetOwner(), this.GetItem(4)
            .GetOwner(), this.GetItem(5)
            .GetOwner(), this.GetItem(6)
            .GetOwner(), this.GetItem(9)
            .GetOwner(), this.GetItem(10)
            .GetOwner()
        ]);
        const n = 1 === s;
        await Promise.all(t.map(async (t, e) => this.FZe(t, e, n)))
    }
    async FZe(t, e, i) {
        let s = void 0;
        return s = i && e === MOBILE_INDEX_EXPLORE_ITEM ? await this.NewStaticChildViewAsync(t,
                BattleSkillExploreItem_1.BattleSkillExploreItem, e) : await this.NewStaticChildViewAsync(t,
                BattleSkillItem_1.BattleSkillItem, e), i || s?.SetOnVisibleChangedCallback(this.knm), this.lZe
            .push(s), s
    }
    VZe(t) {
        return this.lZe[t]
    }
    GetBattleSkillItemByButtonType(t) {
        t = ModelManager_1.ModelManager.SkillButtonUiModel.GetSkillButtonIndexByButton(t);
        if (!(t < 0)) return this.VZe(t)
    }
    async Oet() {
        var t, e, i = this.GetOperationType();
        2 === i ? (t = this.GetItem(6), e = this.GetItem(7), await Promise.all([this.ket(t.GetOwner(), 101, !0),
            this.ket(e.GetOwner(), 102)
        ])) : 1 === i && (t = this.GetItem(8), e = this.GetItem(7), await Promise.all([this.ket(t
        .GetOwner(), 101, !0), this.ket(e.GetOwner(), 102)]))
    }
    async ket(t, e, i = !1) {
        i = {
            InputActionType: e,
            IsToggle: i
        }, t = await this.NewStaticChildViewAsync(t, BehaviorButton_1.BehaviorButton, i);
        return this.Tet.set(e, t), 2 === this.GetOperationType() && t?.SetOnVisibleChangedCallback(this.knm), t
    }
    wet() {
        var t = ModelManager_1.ModelManager.SkillButtonUiModel;
        for (const i of this.Tet.values()) {
            var e = t.GetBehaviorButtonDataByButton(i.BehaviorType);
            e && i.Refresh(e)
        }
    }
    Uet(t) {
        return this.Tet.get(t)
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUiScreenRootVisibleChange, this.Ret),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonDataRefresh, this.uZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonDataClear, this.mZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonIndexRefresh, this.CZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonEnableRefresh, this.gZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonVisibleRefresh, this.pZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh, this.vZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonCustomRefresh, this.b6g),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh, this.EZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonAttributeRefresh, this.yZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonIconPathRefresh, this.IZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonCdRefresh, this.TZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonLongPressRefresh, this.lvl),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonExtraEffectRefresh, this.$Xd),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonSlideControlRefresh, this.Jqg),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonEnableRefresh, this.nKm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonVisibleRefresh, this.DZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonSkillIdRefresh, this.sKm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonIconPathRefresh, this.aKm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonDynamicEffectRefresh, this
                .hKm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PauseGame, this.LZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation, this.zze),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharSkillCdPauseStateChanged, this.zze),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet, this.RQe), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate, this.RQe), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.InputControllerChange, this.XBo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.BattleUiExploreModeChanged, this.bet), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.Wef), 2 === this
            .GetOperationType() && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .BattleUiPressMotorcycleCombineButtonChanged, this.Pqf), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.UIViewPortSizeChanged, this.xQe), InputDistributeController_1
                .InputDistributeController.BindActions(actionNameList, this.bMe))
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUiScreenRootVisibleChange, this.Ret),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDataRefresh, this.uZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDataClear, this.mZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonIndexRefresh, this.CZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonEnableRefresh, this.gZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonVisibleRefresh, this.pZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh, this
                .vZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonCustomRefresh,
                this.b6g), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnSkillButtonSkillIdRefresh, this.EZe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnSkillButtonAttributeRefresh, this.yZe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnSkillButtonIconPathRefresh, this.IZe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonCdRefresh, this.TZe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonLongPressRefresh, this.lvl), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonExtraEffectRefresh, this.$Xd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonSlideControlRefresh, this.Jqg),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBehaviorButtonEnableRefresh, this.nKm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBehaviorButtonVisibleRefresh, this.DZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBehaviorButtonSkillIdRefresh, this.sKm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBehaviorButtonIconPathRefresh, this
            .aKm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnBehaviorButtonDynamicEffectRefresh, this.hKm), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.PauseGame, this.LZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .TriggerUiTimeDilation, this.zze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .CharSkillCdPauseStateChanged, this.zze), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnFunctionOpenSet, this.RQe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnFunctionOpenUpdate, this.RQe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.InputControllerChange, this.XBo), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.BattleUiExploreModeChanged, this.bet), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.Wef), 2 === this
            .GetOperationType() && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .BattleUiPressMotorcycleCombineButtonChanged, this.Pqf), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.UIViewPortSizeChanged, this.xQe), InputDistributeController_1
                .InputDistributeController.UnBindActions(actionNameList, this.bMe))
    }
    Aet() {
        var t = ModelManager_1.ModelManager.BattleUiModel.ExploreModeData.GetIsInExploreMode();
        if (ModelManager_1.ModelManager.SkillButtonUiModel.CurSkillButtonIndexData.IsNormalButtonTypeList ||
            ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()
            ?.IsPhantom()) return this.$Qe === t && Info_1.Info.IsInTouch() ? void 0 : void this.qet(t);
        this.$Qe && this.qet(!1)
    }
    qet(t, e = !1) {
        var i = !(this.$Qe = t);
        this.Tet.get(101)
            ?.SetVisibleByExploreMode(i, e), this.Tet.get(102)
            ?.SetVisibleByExploreMode(i, e), this.lZe[1]?.SetVisibleByExploreMode(i, e), this.lZe[2]
            ?.SetVisibleByExploreMode(i, e), Info_1.Info.IsInTouch() ? this.lZe[4]?.SetVisibleByExploreMode(i,
                e) : (this.lZe[3]?.SetVisibleByExploreMode(i, e), this.Fet(t, e))
    }
    Fet(t, e = !1) {
        let i = INIT_OFFSET_X;
        if (t) {
            let e = 0;
            for (let t = 1; t < 4; t++) this.lZe[t].IsShowOrShowing && e++;
            i += e * ITEM_WIDTH
        }
        e ? (this.Det ? this.Det.Stop() : this.Det = this.RootActor.GetComponentByClass(UE
                .LGUIPlayTweenComponent.StaticClass()), (t = this.Det.GetPlayTween())
            .from = this.RootItem.GetAnchorOffsetX(), t.to = i, this.Det.Play()) : (this.Det && this.Det
            .Stop(), this.RootItem?.SetAnchorOffsetX(i))
    }
    xnm() {
        Global_1.Global.CharacterController.GetViewportSize(this.DXe, this.RXe);
        var t = (0, puerts_1.$unref)(this.DXe),
            e = (0, puerts_1.$unref)(this.RXe);
        0 !== e && (this.Dnm = t / e)
    }
    Bnm() {
        if (Info_1.Info.IsInKeyBoard() && 0 !== this.Anm.length) {
            this.Pnm.Start();
            var t = this.Tet.get(101),
                i = this.Tet.get(102),
                s = t?.IsVisible() && i?.IsVisible();
            let e = 0;
            for (let t = this.lZe.length - 1; 0 <= t; t--) {
                var n = this.lZe[t];
                n.IsVisible() && (e += 1), e < SECOND_LAYOUT_START_COUNT ? n.SetSkillItemLayout(this.Anm[0]) :
                    e === SECOND_LAYOUT_START_COUNT ? this.Dnm <= this.Cam || s ? n.SetSkillItemLayout(this.Anm[
                        1]) : n.SetSkillItemLayout(this.Anm[0]) : e > SECOND_LAYOUT_START_COUNT && n
                    .SetSkillItemLayout(this.Anm[1])
            }
            this.Gnm(), this.Pnm.Stop()
        }
    }
    qnm() {
        this.Unm || (this.Unm = TimerSystem_1.TimerSystem.Next(this.Onm))
    }
    Gnm() {
        this.Unm && (TimerSystem_1.TimerSystem.Has(this.Unm) && TimerSystem_1.TimerSystem.Remove(this.Unm), this
            .Unm = void 0)
    }
    RefreshKeyItemEnableInMotorcycle() {
        if (Info_1.Info.IsInGamepad()) {
            var t = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData;
            if (t?.IsDriving)
                if (ModelManager_1.ModelManager.SkillButtonUiModel.GetGamepadDataByType(1)
                    ?.GetIsPressCombineButton()) {
                    for (const e of this.lZe) e.IsVisible() && e.GetKeyItem()
                        ?.SetDisableBySingleKeyList(["LeftMouseButton", "RightMouseButton",
                            "MiddleMouseButton"]);
                    for (const i of this.Tet.values()) i.IsVisible() && i.GetKeyItem()
                        ?.SetDisableBySingleKeyList(["LeftMouseButton", "RightMouseButton",
                            "MiddleMouseButton"])
                } else {
                    for (const s of this.lZe) s.GetKeyItem()
                        ?.SetEnable(!0);
                    for (const n of this.Tet.values()) n.GetKeyItem()
                        ?.SetEnable(!0)
                }
        }
    }
}
exports.SkillButtonPanel = SkillButtonPanel;
//# sourceMappingURL=SkillButtonPanel.js.map
