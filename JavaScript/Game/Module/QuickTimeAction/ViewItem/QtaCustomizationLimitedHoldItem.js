"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QtaCustomizationLimitedHoldItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    QtaCustomizationContext_1 = require("../Context/QtaCustomizationContext"),
    QtaLog_1 = require("../QtaLog"),
    QtaCustomizationLimitedHoldItemBar_1 = require("./QtaCustomizationLimitedHoldItemBar"),
    QtaItemBase_1 = require("./QtaItemBase");
class QtaCustomizationLimitedHoldItem extends QtaItemBase_1.QtaItemBase {
    constructor() {
        super(...arguments), this.sGC = [], this.NQa = !1, this.EOC = void 0, this._fC = void 0, this.ufC =
            new UE.Rotator, this.BOi = (t, i) => {
                this.IsValidInput() && this.bOi(i)
            }, this.jj_ = (t, i) => {
                if (Info_1.Info.IsInGamepad()) {
                    var s = ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.SwitchInteractData;
                    if (!(s && s.IsSwitchInteractOpen && 2 === s.State && this.sGC.includes(
                            InputMappingsDefine_1.actionMappings.幻象1))) return
                }
                this.BOi(t, i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [4, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(1);
        t && (this._fC = new QtaCustomizationLimitedHoldItemBar_1.QtaCustomizationLimitedHoldItemBar, this._fC
            .SkipDestroyActor = !0, await this._fC.CreateByActorAsync(t.GetOwner()))
    }
    OnStart() {
        super.OnStart();
        for (let t = 5; t <= 9; t++) this.InitTweenAnim(t);
        this.SetUiActive(!1)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), !this.IsQtaEnd && this.EOC?.IsActive() && ControllerHolder_1.ControllerHolder
            .QtaController.StopQta(this.EOC.HandleId), this.jQa(), this.EOC = void 0, this.QtaHandle = -1, this
            .sGC.length = 0
    }
    async OnShowAsyncImplementImplement() {
        await this.TweenAnimPlayer.PlayTweenAnimAsync(5)
    }
    async OnHideAsyncImplementImplement() {
        var t = this.EOC && (this.EOC.IsSuccess() || this.EOC.IsPendingSuccess());
        await this.TweenAnimPlayer.PlayTweenAnimAsync(t ? 8 : 9)
    }
    SetQtaContext(t) {
        var i;
        t instanceof QtaCustomizationContext_1.QtaCustomizationContext && (this.QtaHandle = t.HandleId, this
            .EOC = t, this.sGC = t.GetActions() ?? [], i = this.EOC.QtaCustomizationLogic.IsWithinRange(),
            this._fC?.SetValid(i), this.aGC(i, !0), this.SetQtaActive(t))
    }
    OnPlayQtaStart() {
        var t;
        this.IsQtaActive && !this.IsQtaEnd && !this.IsQtaPause && this.EOC && (this.IsQtaPlayStart = !0, this
            .SetUiActive(!0), this.cfC(!0), this.SetActive(!0), this.HQa(), t = this.EOC
            .QtaCustomizationLogic, this._fC?.SetBgParam(t.GetBgValue()), this._fC?.SetBgPercent(t
                ?.GetBgProgress() ?? 0), this.EOC.UpdateTime(0), ControllerHolder_1.ControllerHolder
            .QtaController.SetExpiredTimer(this.EOC), this.OnTick(0))
    }
    aGC(t, i = !1) {
        i ? (this.GetItem(2)
            .SetUIActive(t), this.GetItem(3)
            .SetUIActive(!t)) : (this.TweenAnimPlayer.StopTweenAnim(t ? 7 : 6), this.TweenAnimPlayer
            .PlayTweenAnim(t ? 6 : 7))
    }
    cfC(t) {
        t ? this.IsQtaEnd || (this.IsQtaStart = !0, this.CanInteractive = !0) : this.Destroy()
    }
    RefreshOnBattleUiVisibleChanged() {
        var t;
        0 === this.EOC?.Source && (t = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(
            21), this.SetActive(t))
    }
    HQa() {
        if (!this.NQa && (this.NQa = !0, !this.IsMobile))
            for (const t of this.sGC) InputDistributeController_1.InputDistributeController
                .BindActionIgnoreLimit(t, this.BOi), t === InputMappingsDefine_1.actionMappings.幻象1 &&
                InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(
                    InputMappingsDefine_1.actionMappings.通用交互, this.jj_)
    }
    jQa() {
        if (this.NQa && (this.NQa = !1, !this.IsMobile))
            for (const t of this.sGC) InputDistributeController_1.InputDistributeController
                .UnBindActionIgnoreLimit(t, this.BOi), t === InputMappingsDefine_1.actionMappings.幻象1 &&
                InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(
                    InputMappingsDefine_1.actionMappings.通用交互, this.jj_)
    }
    bOi(t) {
        this.EOC && this.EOC.IsActive() && this.EOC.IsPending() && this.EOC.QtaResponse(0 === t)
    }
    OnQtaMoment(t) {
        1 === t ? this.aGC(!0) : 2 === t && this.aGC(!1), this._fC?.SetValid(1 === t)
    }
    HandleQtaEnd() {
        this.IsQtaEnd || (this.IsQtaEnd = !0, this.jQa(), this.ClearTickTimer(), this.cfC(!1))
    }
    OnQtaPause() {
        this.jQa(), this.EOC && ControllerHolder_1.ControllerHolder.QtaController.PauseQta(this.EOC.HandleId)
    }
    OnQtaResume() {
        this.IsQtaPlayStart && this.HQa(), this.IsQtaPlayStart || this.PlayQtaStart(), this.EOC &&
            ControllerHolder_1.ControllerHolder.QtaController.ResumeQta(this.EOC.HandleId)
    }
    OnTick(t) {
        this.RootItem?.IsValid() ? !this.IsQtaStart || this.IsQtaEnd || this.IsQtaPause || (!this.EOC || this
            .EOC.IsInvalid() ? this.HandleQtaEnd() : (this.EOC.UpdateTime(t), this.EOC && !this.EOC
                .IsInvalid() && (this.ufC.Yaw = 360 * this.EOC.GetProgress(), this.GetItem(4)
                    ?.SetUIRelativeRotation(this.ufC), this._fC?.SetBgPercent(this.EOC.QtaCustomizationLogic
                        ?.GetBgProgress() ?? 0)))) : this.HandleQtaEnd()
    }
}
exports.QtaCustomizationLimitedHoldItem = QtaCustomizationLimitedHoldItem;
//# sourceMappingURL=QtaCustomizationLimitedHoldItem.js.map
