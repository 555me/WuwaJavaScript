"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotOptionItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    GlobalConfigFromCsvByName_1 = require("../../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TalkOptionIconById_1 = require("../../../../Core/Define/ConfigQuery/TalkOptionIconById"),
    TextById_1 = require("../../../../Core/Define/ConfigQuery/TextById"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    StringBuilder_1 = require("../../../../Core/Utils/StringBuilder"),
    InputDevice_1 = require("../../../../Launcher/InputDevice/InputDevice"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    LevelGameplayActionsDefine_1 = require("../../../LevelGamePlay/LevelGameplayActionsDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem"),
    ToggleActionItem_1 = require("../../Common/Toggle/ToggleActionItem"),
    InteractionModel_1 = require("../../Interaction/InteractionModel"),
    InteractConfirmController_1 = require("../../Interaction/SecondConfirm/InteractConfirmController"),
    TsInteractionUtils_1 = require("../../Interaction/TsInteractionUtils"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    PlotController_1 = require("../PlotController"),
    SequenceController_1 = require("../Sequence/SequenceController"),
    PlotView_1 = require("./PlotView"),
    PlotViewHud_1 = require("./PlotViewHud");
class PlotOptionItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor(t) {
        super(), this.$_i = void 0, this.fzi = 0, this.Option = void 0, this.pzi = "", this.vzi = void 0, this
            .Mzi = void 0, this.Ezi = 0, this.tui = void 0, this.iui = void 0, this.OptionIndex = -1, this
            .Szi = !1, this.yzi = void 0, this.aui = !1, this.Qtt = void 0, this.lqt = () => {
                !Info_1.Info.IsInTouch() && this.yzi instanceof PlotViewHud_1.PlotViewHud && this.qqo()
            }, this.Lke = () => {
                var t;
                return !this.$_i.IsPlayingReleaseSequence && (t = this.$_i.GetToggleItem()
                    .GetToggleState(), !this.aui || 1 !== t)
            }, this._ui = () => {
                this.tui && this.tui(this)
            }, this.uui = () => {
                this.iui && this.iui(this)
            }, this.OptionClick = (t = 0) => {
                var i;
                this.IsOptionConditionSatisfied() ? ModelManager_1.ModelManager.PlotModel.OptionEnable ? (
                    ModelManager_1.ModelManager.PlotModel.OptionEnable = !1, this.aui = !0, this.$_i
                    .PlayReleaseSequence()
                    .then(() => {
                        switch (this.Option?.OnClick?.(), this.$_i.SetRaycastTarget(!1), this.fzi) {
                            case 0:
                                this.vzi ? (PlotController_1.PlotController.EndInteraction("Flow" ===
                                            this.Mzi.Type.Type), this.vzi.SecondConfirmHandle =
                                        TsInteractionUtils_1.TsInteractionUtils
                                        .HandleInteractionSecondConfirm(this.Mzi, this.vzi, this.Eom)) :
                                    PlotController_1.PlotController.EndInteraction();
                                break;
                            case 1:
                                ModelManager_1.ModelManager.PlotModel.MarkGrayOption(this.Ezi, this
                                        .OptionIndex), ModelManager_1.ModelManager.SequenceModel
                                    ?.IsPlaying ? SequenceController_1.SequenceController.SelectOption(
                                        this.OptionIndex, this.Ezi) : ControllerHolder_1
                                    .ControllerHolder.FlowController.FlowShowTalk.SelectOption(this
                                        .OptionIndex, this.Option.Config.Actions)
                        }
                    }, () => {})) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "剧情选项点击失效", [
                    "index", this.OptionIndex
                ], ["id", this.Ezi]) : (i = this.Mzi?.LockTips?.TidHintText ?? this.Option?.Config
                    .OptionLockTip?.TidHintText) && (i = new StringBuilder_1.StringBuilder(
                    InteractionModel_1.LOCK_TEXTURE_PREFIX, PublicUtil_1.PublicUtil.GetConfigTextByKey(
                        i)), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(
                    i.ToString()))
            }, this.Eom = (t, i, e) => {
                PlotController_1.PlotController.EndInteraction("Flow" === this.Mzi.Type.Type), this.vzi
                    .SecondConfirmHandle === t && InteractConfirmController_1.InteractConfirmController
                    .CheckHandleValid(t) && i && e && TsInteractionUtils_1.TsInteractionUtils
                    .HandleInteractionOptionNew(this.Mzi, this.vzi), this.vzi.SecondConfirmHandle = 0
            }, this.yzi = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem]
            ], !Info_1.Info.IsInTouch() && this.yzi instanceof PlotViewHud_1.PlotViewHud && this
            .ComponentRegisterInfos.push([2, UE.UIItem])
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(0);
        this.$_i = new ToggleActionItem_1.ToggleActionItem, await this.$_i.CreateThenShowByActorAsync(t
                .GetOwner()), !Info_1.Info.IsInTouch() && this.yzi instanceof PlotViewHud_1.PlotViewHud && (this
                .Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, t = this.GetItem(2)) && await this.Qtt
            ?.CreateByActorAsync(t.GetOwner())
    }
    qqo() {
        Info_1.Info.IsInGamepad() ? 0 === this.OptionIndex ? this.Qtt?.RefreshByActionOrAxis({
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.D级限时选项_1
        }) : 1 === this.OptionIndex && this.Qtt?.RefreshByActionOrAxis({
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.D级限时选项_2
        }) : 0 === this.OptionIndex ? this.Qtt?.RefreshByActionOrAxis({
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.切换角色1
        }) : 1 === this.OptionIndex && this.Qtt?.RefreshByActionOrAxis({
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.切换角色2
        }), this.Qtt?.Show()
    }
    OnStart() {
        this.aui = !1, this.$_i.SetFunction(this.OptionClick), this.$_i.GetToggleItem()
            .OnUndeterminedClicked.Add(this.OptionClick), this.$_i.GetToggleItem()
            .CanExecuteChange.Bind(this.Lke), this.Izi(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .InputControllerChange, this.lqt)
    }
    OnBeforeDestroy() {
        this.Tzi(), this.$_i.Destroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .InputControllerChange, this.lqt)
    }
    Izi() {
        var t = this.$_i.GetToggleItem();
        t.OnHover.Add(this._ui), t.OnUnHover.Add(this.uui)
    }
    Tzi() {
        var t = this.$_i.GetToggleItem();
        t.OnHover.Clear(), t.OnUnHover.Clear()
    }
    BindOnHover(t) {
        this.tui = t
    }
    BindOnUnHover(t) {
        this.iui = t
    }
    SetSelectedDisplay(t) {
        if (this.GetItem(1)
            .SetUIActive(t), (!t || !InputDevice_1.InputDevice.IsInTouch()) && this.$_i) {
            const i = this.$_i.GetToggleItem();
            if (i)
                if (t) i.SetToggleState(0, !1), i.SetToggleState(1, !1);
                else if (this.CheckToggleGray()) {
                const i = this.$_i.GetToggleItem();
                void i.SetToggleState(2)
            } else i.SetToggleState(0, !1)
        }
    }
    SetupSubtitleOption(t, i) {
        this.fzi = 1, this.Option = t, this.pzi = t.Config.TidTalkOption, this.Ezi = i, this.OptionIndex =
            ModelManager_1.ModelManager.PlotModel.GetOptionIndex(t.Config, i), this.$_i.GetToggleText()
            .SetGameRichText(!0);
        var e, i = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(this.pzi);
        !t.ConditionCheck && t.Config.OptionLockTip ? (t.Config.OptionLockTip.TidAppendText ? (e = PublicUtil_1
                    .PublicUtil.GetConfigTextByKey(t.Config.OptionLockTip.TidAppendText), e =
                    new StringBuilder_1.StringBuilder(i, InteractionModel_1.COLOR_PREFIX, e, InteractionModel_1
                        .COLOR_SUFFIX), this.$_i.SetToggleText(e.ToString())) : this.$_i.SetToggleText(i), this
                .$_i.SetToggleTexture(InteractionModel_1.LOCK_TEXTURE)) : t.Config.OptionLockTip && t
            .ConditionCheck ? (this.$_i.SetToggleText(i), this.$_i.SetToggleTexture(InteractionModel_1
                .UNLOCK_TEXTURE)) : this.Lzi(this.fui(), i), !Info_1.Info.IsInTouch() && this
            .yzi instanceof PlotViewHud_1.PlotViewHud && this.qqo()
    }
    SetupInteractiveOption(t, i) {
        this.fzi = 0, this.Mzi = t, this.vzi = i;
        var e, i = PublicUtil_1.PublicUtil.GetConfigTextByKey(t.TidContent);
        !t.ConditionCheck && t.LockTips ? (t.LockTips.TidAppendText ? (e = PublicUtil_1.PublicUtil
            .GetConfigTextByKey(t.LockTips.TidAppendText), e = new StringBuilder_1.StringBuilder(i,
                InteractionModel_1.COLOR_PREFIX, e, InteractionModel_1.COLOR_SUFFIX), this.$_i
            .SetToggleText(e.ToString())) : this.$_i.SetToggleText(i), this.$_i.SetToggleTexture(
            InteractionModel_1.LOCK_TEXTURE)) : t.LockTips && t.ConditionCheck ? (this.$_i.SetToggleText(i),
            this.$_i.SetToggleTexture(InteractionModel_1.UNLOCK_TEXTURE)) : this.Lzi(this.fui(), i)
    }
    SetupLeaveOption(t) {
        this.Szi = !0, this.fzi = 0, this.Mzi = void 0, this.vzi = void 0, this.Lzi(this.fui(), t)
    }
    fui() {
        let i = void 0;
        switch (this.fzi) {
            case 0: {
                if (!this.Mzi) {
                    var e = this.IsLeaveItem() ? "Leave" : "Dialog";
                    i = this.Dzi(e);
                    break
                }
                if (this.IsTask()) {
                    var s = this.Mzi.Context;
                    if (!s) break;
                    let t = void 0;
                    switch (s.Type) {
                        case 2:
                            t = s.QuestId;
                            break;
                        case 6:
                            t = s.TreeConfigId
                    }
                    if (void 0 === t) break;
                    e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(t);
                    if (!e) break;
                    e = ConfigManager_1.ConfigManager.MapConfig.GetTaskMarkConfig(e.QuestMarkId);
                    i = e?.NpcTaskIcon;
                    break
                }
                let t = "Dialog";
                t = 1 === this.Option?.Config.OptionStyle ? "OS" : this.Mzi.Icon ?? "Dialog", i = this.Dzi(t);
                break
            }
            case 1:
                e = this.wlg();
                e && (i = e)
        }
        return i ?? ""
    }
    wlg() {
        if (this.Option) {
            let t = !1;
            let i = 1;
            (t = this.Option.Config.ChangeIcon && ((e = this.Option.Config.ChangeIcon
                .ChangeWhenMatchConditions) && (t = t || ControllerHolder_1.ControllerHolder
                    .LevelGeneralController.CheckConditionNew(e, void 0)), this.Option.Config.ChangeIcon
                .ChangeWhenSelectedInCurrentTalk) ? t || ModelManager_1.ModelManager.PlotModel.IsOptionGray(
                this.Ezi, this.OptionIndex) : t) ? i = this.Option.Config.ChangeIcon.Icon: this.Option.Config
                .Icon && (i = this.Option.Config.Icon);
            var e = TalkOptionIconById_1.configTalkOptionIconById.GetConfig(i);
            if (e) return e.Icon
        }
    }
    Lzi(t, i) {
        let e = i;
        1 === this.fzi && (e = ModelManager_1.ModelManager.PlotModel.PlotTextReplacer.Replace(e)), this.$_i
            .SetToggleTexture(t), this.$_i.SetToggleText(e)
    }
    Dzi(t) {
        t = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("EInteractIcon." + t) ??
            GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig("EInteractDefaultIcon." + t);
        return void 0 === t ? "" : t.Value
    }
    IsTask() {
        var t = this.Mzi?.Context;
        return !!t && (2 === t.Type || 6 === t.Type && t.BtType === Protocol_1.Aki.Protocol.hps
            .Proto_BtTypeQuest)
    }
    IsOpenSystemBoard() {
        if ("Actions" === this.Mzi?.Type?.Type)
            for (const t of (this.Mzi?.Type)
                    .Actions)
                if ("OpenSystemBoard" === t.Name) return !0;
        return !1
    }
    IsLeaveItem() {
        return this.Szi
    }
    IsOptionConditionSatisfied() {
        return !(this.Mzi && !this.Mzi.ConditionCheck || this.Option && !this.Option.ConditionCheck)
    }
    CheckToggleGray() {
        return !this.Szi && (this.Mzi ? !this.Mzi.ConditionCheck : !this.Option?.ConditionCheck || !!this.Option
            ?.Config.ReadMarkEnabled && !this.Option.Config.ChangeIcon && ModelManager_1.ModelManager
            .PlotModel.IsOptionGray(this.Ezi, this.OptionIndex))
    }
    Refresh(t, i, e) {
        this.Mzi = void 0, this.Option = void 0, t ? t instanceof LevelGameplayActionsDefine_1
            .CommonInteractOption ? this.Rzi(t) : this.Uzi(t) : this.Azi(), this.aui = !1, this
            .SetSelectedDisplay(!1), this.$_i.SetRaycastTarget(!0)
    }
    Rzi(t) {
        this.yzi instanceof PlotView_1.PlotView && (this.SetupInteractiveOption(t, this.yzi.InteractController),
            this.SetActive(!0))
    }
    Azi() {
        var t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(TextById_1.configTextById.GetConfig("Leave")
            .TextContent);
        this.SetupLeaveOption(t)
    }
    Uzi(t) {
        this.SetupSubtitleOption(t, this.yzi.CurrentSubtitle.Id)
    }
    GetToggleItem() {
        return this.$_i?.GetToggleItem()
    }
    GetDisplayCharLength() {
        return this.$_i?.GetToggleText()
            .GetDisplayCharLength() ?? 0
    }
}
exports.PlotOptionItem = PlotOptionItem;
//# sourceMappingURL=PlotOptionItem.js.map
