"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteCustomOptionItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    CommonQteSelectOptionContext_1 = require("../CommonQte/CommonQteSelectOptionContext");
class CommonQteCustomOptionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Xy = -1, this.FQa = "", this.NQa = !1, this.fS1 = void 0, this.SPe = void 0,
            this.CQc = void 0, this.sit = void 0, this.$Xu = void 0, this.gQc = void 0, this.Qtt = void 0, this
            .$xt = t => {
                "Start" === t ? (this.SPe?.PlayLevelSequenceByName("Loop"), Info_1.Info.IsInTouch() || this.Qtt
                    ?.Show()) : "Press" !== t && "Close" !== t || this.sit?.OnOptionItemPlayEnded(this)
            }, this.BOi = (t, i) => {
                this.sit?.IsValidInput() ? this.bOi(i) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte",
                    67, "通用Qte输入无效")
            }, this.jj_ = (t, i) => {
                Info_1.Info.IsInGamepad() && ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData
                    ?.SwitchInteractData.IsSwitchInteractOpen && 2 === ModelManager_1.ModelManager
                    .SkillButtonUiModel?.GamepadData?.SwitchInteractData.State && this.FQa ===
                    InputMappingsDefine_1.actionMappings.幻象1 && this.BOi(t, i)
            }
    }
    Init(t, i, e) {
        this.Xy = t, this.CQc = i, this.sit = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UISliderComponent]
        ], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([4, UE.UIItem]), this
            .ComponentRegisterInfos.push([5, UE.UIItem]))
    }
    async OnBeforeStartAsync() {
        var t;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, t = this.GetItem(
            5)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart() {
        super.OnStart(), this.$Xu = this.GetButton(0), this.gQc = this.GetSlider(3), this.gQc?.SetValue(1), this
            .gQc?.SetSelfInteractive(!1), this.GetItem(2)
            ?.SetUIActive(!1), this.GetText(1)
            ?.SetUIActive(!1), this.$Xu?.OnPointDownCallBack.Bind(() => {
                this.OnPress()
            }), this.Qtt ? this.Qtt?.Hide() : this.GetItem(5)
            ?.SetUIActive(!1);
        var t = Info_1.Info.IsInTouch() ? this.RootItem : this.GetItem(4);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t), this.SPe.BindSequenceCloseEvent(this.$xt)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.jQa(), this.$Xu?.OnPointDownCallBack.Unbind(), this.SPe?.Clear(), this
            .fS1 = void 0, this.CQc = void 0, this.FQa = "", this.sit = void 0
    }
    SetQteContext(t) {
        var i, e;
        t instanceof CommonQteSelectOptionContext_1.CommonQteSelectOptionContext && ((i = (this.fS1 = t)
                .GetAction(this.Xy)) && (this.FQa = i, Info_1.Info.IsInTouch() || this.Qtt
                ?.RefreshByActionOrAxis({
                    ActionOrAxisName: i
                })), i = this.CQc?.TextId, e = this.GetText(1), i && (LguiUtil_1.LguiUtil.SetLocalTextNew(e,
                i), e?.SetUIActive(!0)), this.GetItem(2)
            ?.SetUIActive(!t.IsPermanent), this.RefreshUiOffset())
    }
    PlayQteStart() {
        this.SPe?.PlayLevelSequenceByName("Start"), this.$xt("Start"), this.HQa(), this.SetUiActive(!0)
    }
    PlayQteEnd() {
        this.Qtt?.Hide(), this.SPe?.StopCurrentSequence(), this.fS1?.IsSuccess() && this.fS1?.SelectOption ===
            this.Xy ? this.SPe?.PlayLevelSequenceByName("Press") : this.SPe?.PlayLevelSequenceByName("Close"),
            this.jQa()
    }
    HQa() {
        this.NQa || (this.NQa = !0, Info_1.Info.IsInTouch()) || (InputDistributeController_1
            .InputDistributeController.BindActionIgnoreLimit(this.FQa, this.BOi), Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("CommonQte", 67, "通用QTE绑定Action", ["Action", this.FQa]), this.FQa ===
            InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1
            .InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.通用交互, this
                .jj_))
    }
    jQa() {
        this.NQa && (this.NQa = !1, Info_1.Info.IsInTouch() || (InputDistributeController_1
            .InputDistributeController.UnBindActionIgnoreLimit(this.FQa, this.BOi), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用QTE解绑Action", ["Action", this.FQa]),
            this.FQa === InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1
            .InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings
                .通用交互, this.jj_)))
    }
    OnPress() {
        this.sit?.IsValidInput() ? this.bOi(0) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
            "通用Qte输入无效")
    }
    bOi(t) {
        this.fS1 && this.fS1.IsActive() && this.fS1.IsPending() && 0 === t && (this.fS1.SelectOption = this.Xy,
            this.fS1.Response())
    }
    OnQtePause() {
        this.jQa()
    }
    OnQteResume() {
        this.HQa()
    }
    SetProgress(t) {
        this.gQc?.SetValue(t)
    }
    RefreshUiOffset() {
        var t = this.CQc;
        t && (this.RootItem?.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign), this.RootItem?.SetAnchorOffset(t
            .AnchorOffset))
    }
}
exports.CommonQteCustomOptionItem = CommonQteCustomOptionItem;
//# sourceMappingURL=CommonQteCustomOptionItem.js.map
