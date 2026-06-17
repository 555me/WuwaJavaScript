"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleSkillButtonMobilePanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    VisibleStateUtil_1 = require("../../VisibleStateUtil"),
    BattleSkillExploreItem_1 = require("../BattleSkillExploreItem"),
    BehaviorButton_1 = require("../BehaviorButton"),
    MotorcycleSkillItem_1 = require("./MotorcycleSkillItem"),
    MOBILE_INDEX_EXPLORE_ITEM = 3;
class MotorcycleSkillButtonMobilePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.lZe = [], this.Tet = new Map, this.Let = Stats_1.Stat.Create(
                "[SkillButton]RefreshAllBattleSkillItem"), this.Fvg = !1, this.Nvg = 1, this.nUg = !1, this
            .Ret = t => {
                if (t)
                    for (const e of this.lZe) e.RefreshEnable(!0)
            }, this.uZe = t => {
                4 !== t && 3 !== t && (this.nUg = !0)
            }, this.mZe = () => {
                this.dZe()
            }, this.CZe = () => {
                ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving && (this.nUg = !0)
            }, this.gZe = (t, e) => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.GetSkillButtonData() && t.RefreshEnable()
            }, this.pZe = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.GetSkillButtonData() && (t.RefreshVisible(), t.RefreshKey())
            }, this.vZe = t => {
                t = this.GetBattleSkillItemByButtonType(t);
                t && t.GetSkillButtonData() && t.RefreshDynamicEffect()
            }, this.b6g = (t, e = -1, i = 0) => {
                t = this.GetBattleSkillItemByButtonType(t);
                t?.GetSkillButtonData() && t.RefreshCustomHdData(e, i)
            }, this.EZe = t => {
                var e = ModelManager_1.ModelManager.SkillButtonUiModel.GetSkillButtonDataByButton(t);
                e && (t = this.GetBattleSkillItemByButtonType(t)) && (e.GetSkillId() ? t.Refresh(e) : t
                    .Deactivate())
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
            }, this.Uqf = () => {
                var t = this.GetVisible();
                this.Fvg = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(39), this
                    .nJe(t)
            }
    }
    OnRegisterComponent() {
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
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.NewAllBattleSkillItems(), this.Oet()]), this.Fvg = ModelManager_1.ModelManager
            .BattleUiModel.ChildViewData.GetChildVisible(39), ModelManager_1.ModelManager.BattleUiModel
            .ChildViewData.AddCallback(39, this.Uqf), this.cZe(), this.wet()
    }
    OnBeforeDestroy() {
        this.lZe.length = 0, this.Tet.clear(), ModelManager_1.ModelManager.BattleUiModel.ChildViewData
            .RemoveCallback(39, this.Uqf)
    }
    OnAfterShow() {
        this.AddEvents();
        for (const t of this.lZe) t.RefreshEnable(!0);
        for (const e of this.Tet.values()) e.UpdateAlpha();
        this.nUg = !0
    }
    OnBeforeHide() {
        this.RemoveEvents();
        for (const t of this.lZe) t.IsShowOrShowing && t.TryReleaseButton()
    }
    OnBeforeShow() {
        for (const t of this.lZe) t.RefreshSkillCoolDownOnShow()
    }
    Tick(t) {
        if (this.IsShowOrShowing) {
            this.nUg && (this.nUg = !1, this.cZe(), this.wet());
            for (const e of this.lZe) e.Tick(t)
        }
    }
    cZe() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
            "[摩托车]MotorcycleSkillButtonMobilePanel RefreshAllBattleSkillItems"), this.Let.Start();
        var e = ModelManager_1.ModelManager.SkillButtonUiModel,
            i = e.GetMotorPadButtonTypeList();
        for (let t = 0; t < this.lZe.length; t++) {
            var s = i[t],
                n = this.lZe[t],
                h = e.GetSkillButtonDataByButton(s);
            h ? !s || s < 0 ? n.Deactivate() : h.GetSkillId() ? n.Refresh(h) : 201 !== s && 202 !== s && n
                .Deactivate() : n.Deactivate()
        }
        this.Let.Stop()
    }
    dZe() {
        for (const t of this.lZe) t.Deactivate()
    }
    async NewAllBattleSkillItems() {
        var t = void 0,
            t = [this.GetItem(0)
                .GetOwner(), this.GetItem(1)
                .GetOwner(), this.GetItem(2)
                .GetOwner(), this.GetItem(3)
                .GetOwner(), this.GetItem(4)
                .GetOwner(), this.GetItem(5)
                .GetOwner(), this.GetItem(6)
                .GetOwner(), this.GetItem(9)
                .GetOwner()
            ];
        await Promise.all(t.map(async (t, e) => this.FZe(t, e)))
    }
    async FZe(t, e) {
        let i = void 0;
        return await (i = new(e === MOBILE_INDEX_EXPLORE_ITEM ? BattleSkillExploreItem_1
                .BattleSkillExploreItem : MotorcycleSkillItem_1.MotorcycleSkillItem))
            .NewByRootActorAsync(t, e), this.lZe[e] = i
    }
    VZe(t) {
        return this.lZe[t]
    }
    GetBattleSkillItemByButtonType(t) {
        t = ModelManager_1.ModelManager.SkillButtonUiModel.GetMotorPadSkillButtonIndexByButton(t);
        if (!(t < 0)) return this.VZe(t)
    }
    async Oet() {
        var t = this.GetItem(7),
            t = (await this.ket(t.GetOwner(), 102), this.GetItem(8));
        await this.ket(t.GetOwner(), 101)
    }
    async ket(t, e, i, s = !1) {
        i = {
            InputActionType: e,
            ActionName: i,
            IsToggle: s
        }, s = new BehaviorButton_1.BehaviorButton;
        return await s.NewByRootActorAsync(t, i), this.Tet.set(e, s), s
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
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMotorPadSkillButtonIndexRefresh, this.CZe),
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
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonEnableRefresh, this.nKm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonVisibleRefresh, this.DZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonSkillIdRefresh, this.sKm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonIconPathRefresh, this.aKm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBehaviorButtonDynamicEffectRefresh, this
                .hKm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PauseGame, this.LZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation, this.zze),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharSkillCdPauseStateChanged, this.zze)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUiScreenRootVisibleChange, this.Ret),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDataRefresh, this.uZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDataClear, this.mZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMotorPadSkillButtonIndexRefresh, this
                .CZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonEnableRefresh,
                this.gZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnSkillButtonVisibleRefresh, this.pZe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnSkillButtonDynamicEffectRefresh, this.vZe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnSkillButtonCustomRefresh, this.b6g), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh, this.EZe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonAttributeRefresh, this.yZe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonIconPathRefresh, this.IZe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonCdRefresh, this.TZe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonLongPressRefresh, this.lvl), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnSkillButtonExtraEffectRefresh, this.$Xd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnBehaviorButtonEnableRefresh, this.nKm), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnBehaviorButtonVisibleRefresh, this.DZe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBehaviorButtonSkillIdRefresh, this.sKm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBehaviorButtonIconPathRefresh, this
            .aKm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnBehaviorButtonDynamicEffectRefresh, this.hKm), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.PauseGame, this.LZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .TriggerUiTimeDilation, this.zze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .CharSkillCdPauseStateChanged, this.zze)
    }
    SetActive(t) {
        this.GetVisible() !== t ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17,
            "战斗子界面不要直接调用SetActive, 请调用SetVisible") : super.SetActive(t)
    }
    SetVisible(t, e) {
        var i = this.GetVisible();
        this.rJe(t, e), this.nJe(i)
    }
    rJe(t, e) {
        this.Nvg = VisibleStateUtil_1.VisibleStateUtil.SetVisible(this.Nvg, e, t)
    }
    GetVisible() {
        return this.Fvg && 0 === this.Nvg
    }
    nJe(t) {
        var e = this.GetVisible();
        t !== e && this.SetActive(e)
    }
}
exports.MotorcycleSkillButtonMobilePanel = MotorcycleSkillButtonMobilePanel;
//# sourceMappingURL=MotorcycleSkillButtonMobilePanel.js.map
