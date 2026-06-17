"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteSelectOptionItem = void 0;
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
class CommonQteSelectOptionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Xy = -1, this.FQa = "", this.NQa = !1, this.fS1 = void 0, this.SPe = void 0,
            this.CQc = void 0, this.sit = void 0, this.yQc = void 0, this.Qtt = void 0, this.$xt = t => {
                "Start" === t ? (this.SPe?.PlayLevelSequenceByName("Loop"), Info_1.Info.IsInTouch() || this.Qtt
                    ?.Show()) : "Success" !== t && "Fail" !== t || this.sit?.OnOptionItemPlayEnded(this)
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
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([4, UE.UIItem])
    }
    async OnBeforeStartAsync() {
        var t;
        !Info_1.Info.IsInTouch() && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, t = this.GetItem(
            4)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart() {
        super.OnStart(), this.yQc = this.GetExtendToggle(0), this.yQc?.OnPointDownCallBack.Bind(() => {
                this.OnPress()
            }), this.Qtt ? this.Qtt?.Hide() : this.GetItem(4)
            ?.SetUIActive(!1), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceCloseEvent(this.$xt)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.jQa(), this.yQc?.OnPointDownCallBack.Unbind(), this.SPe?.Clear(), this
            .fS1 = void 0, this.CQc = void 0, this.FQa = "", this.sit = void 0
    }
    SetQteContext(t) {
        t instanceof CommonQteSelectOptionContext_1.CommonQteSelectOptionContext && ((t = (this.fS1 = t)
            .GetAction(this.Xy)) && (this.FQa = t, Info_1.Info.IsInTouch() || this.Qtt
            ?.RefreshByActionOrAxis({
                ActionOrAxisName: t
            })), this.CQc?.TextId) && (t = this.GetText(2), LguiUtil_1.LguiUtil.SetLocalTextNew(t, this.CQc
            .TextId))
    }
    PlayQteStart() {
        this.$xt("Start"), this.HQa(), this.SetUiActive(!0)
    }
    PlayQteEnd() {
        this.Qtt?.Hide(), this.SPe?.StopCurrentSequence(), this.fS1?.IsSuccess() && this.fS1?.SelectOption ===
            this.Xy ? this.$xt("Success") : this.$xt("Fail"), this.jQa()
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
    RefreshUiOffset() {
        var t = this.CQc;
        t && (this.RootItem?.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign), this.RootItem?.SetAnchorOffset(t
            .AnchorOffset))
    }
    SetAnchorOffsetX(t) {
        this.GetItem(3)
            ?.SetAnchorOffsetX(t)
    }
}
exports.CommonQteSelectOptionItem = CommonQteSelectOptionItem;
//# sourceMappingURL=CommonQteSelectOptionItem.js.map
