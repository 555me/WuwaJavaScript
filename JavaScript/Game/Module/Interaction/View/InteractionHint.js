"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InteractionHint = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    GlobalConfigFromCsvByName_1 = require("../../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem"),
    ToggleActionItem_1 = require("../../Common/Toggle/ToggleActionItem"),
    InteractionDefine_1 = require("../InteractionDefine");
class InteractionHint extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ScrollViewDelegate = void 0, this.GridIndex = 0, this.DisplayIndex = 0, this
            .$_i = void 0, this.Y_i = 0, this.J_i = void 0, this.z_i = void 0, this.Z_i = void 0, this.XJs =
            void 0, this.tui = void 0, this.iui = void 0, this.oui = void 0, this.rui = void 0, this.ETt = 0,
            this.apt = void 0, this.nui = void 0, this.sui = void 0, this._tp = void 0, this.utp = void 0, this
            .aui = !1, this.ctp = void 0, this.Fhc = !1, this.wDe = 0, this.Mfu = void 0, this.Yrv = void 0,
            this.VT1 = void 0, this.XBo = () => {
                this.RefreshChangeInteractionAction()
            }, this.o21 = t => {
                t.TrackTarget === this.wDe && this.P5e()
            }, this.n21 = t => {
                t.TrackTarget === this.wDe && this.P5e()
            }, this.P5e = () => {
                if (this.Z_i)
                    if (this.Yrv) {
                        const e = this.Ge0(this.Yrv.Info.IconType);
                        var t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Yrv.Info.Text) ?? this
                            .Yrv.Info.Text;
                        this.$_i.SetToggleTexture(e, !1), void this.$_i.SetToggleText(t)
                    } else {
                        t = !!ModelManager_1.ModelManager.TrackModel.IsTargetTracking(this.wDe) && this.Mfu
                            ?.IsSpotViewShow();
                        const e = this.fui();
                        var i = this.pui();
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 36, "[InteractionHint]刷新交互列表项名称", [
                            "interactText", i
                        ], ["iconPath", e]), this.$_i.SetToggleTexture(e, t), this.$_i.SetToggleText(i)
                    }
            }, this.hui = () => !ModelManager_1.ModelManager.InteractionModel.InInteractCd(), this.lui = t => {
                this.sui && this.sui(t, this.ActorIndex)
            }, this._ui = () => {
                this.tui && this.tui(this)
            }, this.uui = () => {
                this.iui && this.iui(this)
            }, this.Ngo = t => {
                this._tp && this._tp(t, this.ActorIndex)
            }, this.GFo = t => {
                this.utp && this.utp(t, this.ActorIndex)
            }, this.cui = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [3, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.$_i = new ToggleActionItem_1.ToggleActionItem;
        var t = this.GetItem(2),
            i = (this.oui = new InputMultiKeyItem_1.InputMultiKeyItem, this.GetItem(3));
        this.rui = new InputMultiKeyItem_1.InputMultiKeyItem(!0, !0, "Hint_" + this.GridIndex), await Promise
            .all([this.cOc(), this.oui.CreateByActorAsync(t.GetOwner()), this.rui.CreateThenShowByActorAsync(i
                .GetOwner())])
    }
    async cOc() {
        var t;
        ModelManager_1.ModelManager.DangoAbyssModel.CheckIfInSmallWorldInstance() ? (this.GetItem(0)
            .SetUIActive(!1), await this.$_i.CreateThenShowByResourceIdAsync("UiItem_TogAction2", this
                .RootItem)) : (t = this.GetItem(0), await this.$_i.CreateThenShowByActorAsync(t.GetOwner()))
    }
    OnStart() {
        this.mui(), this.Z_i = this.$_i.GetToggleText(), this.XJs = this.GetSprite(1), this.Z_i
            .OnSelfLanguageChange.Bind(() => {
                this.P5e()
            }), this.RefreshInteractKeyItem(), this.RefreshChangeInteractionAction(), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.InputControllerChange, this.XBo), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TrackMark, this.o21), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.UnTrackMark, this.n21)
    }
    OnBeforeShow() {
        this.PlayAppearSequence()
    }
    async OnBeforeHideAsync() {
        return this.PlayDisappearSequence()
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.XBo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrackMark, this.o21), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.UnTrackMark, this.n21), this.z_i && this.z_i.Entity &&
            (EventSystem_1.EventSystem.HasWithTarget(this.z_i.Entity, EventDefine_1.EEventName
                    .OnEntityNameChanged, this.P5e) && EventSystem_1.EventSystem.RemoveWithTarget(this.z_i
                    .Entity, EventDefine_1.EEventName.OnEntityNameChanged, this.P5e), EventSystem_1.EventSystem
                .HasWithTarget(this.z_i.Entity, EventDefine_1.EEventName.OnInteractionSpotStateChange, this.P5e)
                ) && EventSystem_1.EventSystem.RemoveWithTarget(this.z_i.Entity, EventDefine_1.EEventName
                .OnInteractionSpotStateChange, this.P5e), this.Cui(), this.$_i = void 0, this.Z_i
            .OnSelfLanguageChange.Unbind(), this.Z_i = void 0, this.J_i = void 0, this.tui = void 0, this
            .Y_i = -1, this.z_i = void 0, this.Yrv = void 0, this.XJs = void 0, this.oui = void 0, this.rui =
            void 0
    }
    Refresh(t, i, e) {
        this.Y_i = this.GridIndex, this.Yrv = void 0, t && (this.J_i = t.GetComponent(132), this.z_i = t
            .GetComponent(131), this.wDe = t.GetComponent(0)
            ?.GetPbDataId() ?? 0, this.Mfu = t.GetComponent(330), this.z_i && (this.ETt = this.z_i
                .DropItemId, this.ETt && (this.apt = ConfigManager_1.ConfigManager.InventoryConfig
                    .GetItemConfigData(this.ETt)), this.VT1 && (EventSystem_1.EventSystem.RemoveWithTarget(
                        this.VT1, EventDefine_1.EEventName.OnEntityNameChanged, this.P5e), EventSystem_1
                    .EventSystem.RemoveWithTarget(this.VT1, EventDefine_1.EEventName
                        .OnInteractionSpotStateChange, this.P5e)), this.VT1 = this.z_i.Entity, EventSystem_1
                .EventSystem.AddWithTarget(this.z_i.Entity, EventDefine_1.EEventName.OnEntityNameChanged,
                    this.P5e), EventSystem_1.EventSystem.AddWithTarget(this.z_i.Entity, EventDefine_1
                    .EEventName.OnInteractionSpotStateChange, this.P5e)), t = this.KSl(this.apt), this.nui =
            UE.Color.FromHex(t), this.Fhc = ModelManager_1.ModelManager.InteractionModel.GetToggleGray(this
                .ActorIndex), t = this.$_i.GetToggleItem(), this.Fhc ? t.SetToggleState(2) : t
            .SetToggleState(0, !1), this.P5e(), this.dui(), this.rIn(), this.rui?.ResetLongPress())
    }
    RefreshByExternalInfo(t, i) {
        this.Y_i = i, this.J_i = void 0, this.z_i = void 0, this.wDe = 0, this.Mfu = void 0, this.ETt = 0, this
            .apt = void 0, this.Yrv = t, this.Fhc = !1;
        this.$_i.GetToggleItem()
            .SetToggleState(0, !1);
        i = this.Ge0(t.Info.IconType), this.$_i.SetToggleTexture(i, !1), i = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew(t.Info.Text) ?? t.Info.Text;
        this.$_i.SetToggleText(i), this.XJs.SetUIActive(!1), this.rIn(), this.rui?.ResetLongPress()
    }
    Ge0(t) {
        return this.vui(t)
    }
    Clear() {
        this.Y_i = -1, this.J_i = void 0, this.z_i = void 0, this.Yrv = void 0
    }
    OnSelected(t) {
        this.SetSelected(!0)
    }
    OnDeselected(t) {
        this.SetSelected(!1)
    }
    GetKey(t, i) {
        return this.GridIndex
    }
    RefreshChangeInteractionAction() {
        var t;
        Info_1.Info.IsInGamepad() ? (t = {
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.切换交互,
            IsDownArrowVisible: !0
        }, this.oui.RefreshByActionOrAxis(t)) : (t = {
            ActionOrAxisName: InputMappingsDefine_1.axisMappings.WheelAxis,
            IsUpArrowVisible: !0,
            IsDownArrowVisible: !0
        }, this.oui.RefreshByActionOrAxis(t))
    }
    RefreshInteractKeyItem() {
        var t = ModelManager_1.ModelManager.InteractionModel,
            i = (this.rui.ResetLongPress(), void 0 !== ModelManager_1.ModelManager.InteractionModel
                .LockInteractionEntity ? InputMappingsDefine_1.actionMappings.UI键盘F手柄A : InputMappingsDefine_1
                .actionMappings.通用交互),
            i = {
                ActionOrAxisName: i,
                IsLongPressDisable: this.ctp ?? !this.aui,
                LongPressTime: t.AutoLongPressTime,
                DelayPressTime: t.ShowLongPressTime,
                IsShowLongPressWhenPress: !0,
                IsShowLongPressWhenRelease: !1,
                IsTextArrowVisible: !1,
                IsShowTextArrowWhenPress: !1,
                IsShowTextArrowWhenRelease: !1
            };
        this.rui?.RefreshByActionOrAxis(i)
    }
    ForceSetLongPressDisable(t) {
        this.ctp = t, this.rui?.SetLongPressDisable(t)
    }
    SetLongPressTime(t) {
        this.rui?.SetLongPressTime(t)
    }
    gui() {
        return this.z_i?.IsDropItem() ?? !1
    }
    pui() {
        var t = ModelManager_1.ModelManager.InteractionModel.GetOptionNameByIndex(this.ActorIndex);
        if (t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 36, "[InteractionHint]GetInteractText",
            ["optionName", t]), t;
        if ((0, RegisterComponent_1.isComponentInstance)(this.J_i, 213)) {
            t = this.J_i.GetInteractController()
                .DefaultShowOption;
            if (t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 36,
                "[InteractionHint]GetInteractText", ["showOption", t]), t
        }
        if (this.z_i) {
            var t = this.z_i.DropItemCount,
                i = this.z_i.PawnName;
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 36, "[InteractionHint]GetInteractText", [
                    "PawnName", i
                ], ["count", t]), !StringUtils_1.StringUtils.IsEmpty(i)) return this.gui() && 1 < t ? i + "x" +
                t : i
        }
        return ""
    }
    fui() {
        let t = "";
        if (ModelManager_1.ModelManager.DangoAbyssModel.CheckIfInSmallWorldInstance()) return t = this.vui(
            "AbyssDialog");
        if (0 !== this.wDe && this.Mfu?.IsSpotViewShow()) {
            var i = ModelManager_1.ModelManager.TrackModel.IsTargetTracking(this.wDe);
            if (i) return i = (t = i.IconPath)
                .split(".")[1], void 0 === (t = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName
                    .GetConfig(i)
                    ?.Value) ? (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 31, "没有找到对应的交互图标",
                    ["name", i]), "") : t
        }
        if (this.gui()) return i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.ETt), (
            t = i?.IconMiddle) ?? "";
        if (t = ModelManager_1.ModelManager.InteractionModel.GetConditionIconPath(this.ActorIndex)) return t;
        if ((0, RegisterComponent_1.isComponentInstance)(this.J_i, 213)) {
            i = this.J_i.GetInteractController()
                .GetInteractIcon();
            if ("Collect" === i) {
                var e = this.J_i.GetInteractController()
                    .CreatureData.GetPbEntityInitData(),
                    s = (0, IComponent_1.getComponent)(e.ComponentsData, "CollectComponent"),
                    e = (t = this.vui("Dialog"), (0, IComponent_1.getComponent)(e.ComponentsData,
                        "RewardComponent"));
                if (s && e) {
                    var n = e.RewardId,
                        n = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(n)
                        .DropPreview;
                    if (0 < n.size)
                        for (const o of n.keys()) {
                            var h = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(Number(o));
                            t = h.IconMiddle;
                            break
                        }
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 36, "[InteractionHint]采集物组件不齐全", [
                    "collectComponent", !!s
                ], ["rewardComponent", !!e])
            } else t = "BigTeleporter" === i || "SmallTeleporter" === i || "TreasureBox" === i ||
                "UnknownCollect" === i ? this.Mui(i) : this.vui(i)
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 36,
            "InteractionHit.SetIconAndEffect 旧版交互已经废除");
        return t ?? ""
    }
    uOc() {
        if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
                t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t);
            if (t && 33 === t.InstSubType) return !1
        }
        return this.gui()
    }
    dui() {
        this.uOc() ? (this.XJs.SetColor(this.nui), this.XJs.SetUIActive(!0)) : this.XJs.SetUIActive(!1)
    }
    Mui(t) {
        t = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("EInteractDefaultIcon." + t);
        return void 0 === t ? "" : t.Value
    }
    vui(t) {
        t = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("EInteractIcon." + t);
        return void 0 === t ? "" : t.Value
    }
    mui() {
        var t = this.$_i.GetToggleItem();
        t.CanExecuteChange.Bind(this.hui), t.OnStateChange.Add(this.lui), t.OnHover.Add(this._ui), t.OnUnHover
            .Add(this.uui), t.OnPointDownCallBack.Bind(this.Ngo), t.OnPointUpCallBack.Bind(this.GFo)
    }
    Cui() {
        var t;
        this.$_i && (t = this.$_i.GetToggleItem()) && (t.OnStateChange.Clear(), t.CanExecuteChange.Unbind(), t
            .OnHover.Clear(), t.OnUnHover.Clear())
    }
    KSl(t) {
        return t ? ConfigManager_1.ConfigManager.InventoryConfig.GetItemQualityByConfig(t)
            ?.InteractionHintColor ?? InteractionDefine_1.BASE_QUALITY_COLOR : InteractionDefine_1
            .BASE_QUALITY_COLOR
    }
    SetSelected(t) {
        this.aui = t, this.oIn(), this.rIn();
        const i = this.$_i.GetToggleItem();
        if (t) i.SetToggleState(0, !1), i.SetToggleState(1, !1);
        else if (this.Fhc) {
            const i = this.$_i.GetToggleItem();
            i.SetToggleState(2)
        } else i.SetToggleState(0, !1)
    }
    oIn() {
        this.oui?.SetActive(void 0 === ModelManager_1.ModelManager.InteractionModel.LockInteractionEntity &&
            this.aui && 1 < ModelManager_1.ModelManager.InteractionModel.GetInteractItemCount())
    }
    rIn() {
        this.rui?.SetLongPressDisable(this.ctp ?? !this.aui), this.rui?.SetActive(this.aui)
    }
    BindOnHover(t) {
        this.tui = t
    }
    BindOnUnHover(t) {
        this.iui = t
    }
    BindOnToggleStateChanged(t) {
        this.sui = t
    }
    BindOnPointDownCallback(t) {
        this._tp = t
    }
    BindOnPointUpCallback(t) {
        this.utp = t
    }
    get ActorIndex() {
        return this.Y_i
    }
    GetPriority() {
        return this.cui
    }
    UpdatePriority() {
        (0, RegisterComponent_1.isComponentInstance)(this.J_i, 213) && (this.cui = this.J_i
            .GetInteractController()
            .InteractEntity.Priority)
    }
    GetButtonForGuide() {
        return this.GetItem(0)
    }
    async PlayReleaseSequence() {
        return this.$_i.PlayReleaseSequence()
    }
    PlayAppearSequence() {
        this.$_i.PlayAppearSequence()
    }
    async PlayDisappearSequence() {
        await this.$_i.PlayDisappearSequence()
    }
}
exports.InteractionHint = InteractionHint;
//# sourceMappingURL=InteractionHint.js.map
