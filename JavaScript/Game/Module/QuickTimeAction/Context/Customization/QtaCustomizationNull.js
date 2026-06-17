"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QtaCustomizationNull = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController"),
    QtaDefine_1 = require("../../QtaDefine"),
    QtaLog_1 = require("../../QtaLog"),
    QtaCustomizationBaseLogic_1 = require("./QtaCustomizationBaseLogic");
class QtaCustomizationNull extends QtaCustomizationBaseLogic_1.QtaCustomizationBaseLogic {
    constructor() {
        super(...arguments), this._Tr = [], this.u7C = void 0, this.NQa = !1, this.BOi = (t, i) => {
            this.QtaContext && this.QtaContext.IsActive() && this.QtaContext.IsPending() && this.QtaContext
                .QtaResponse(0 === i)
        }
    }
    OnSetConfig(t, i, e) {
        if (i && e)
            if (e.IsA(UE.BP_QtaCustomizationBase_C.StaticClass())) {
                this.QtaConfig = i, this.QtaContext = t;
                for (let t = this._Tr.length = 0; t < i.BaseConfig.InputConfig.Num(); t++) {
                    var s = i.BaseConfig.InputConfig.Get(t)
                        .Action;
                    QtaDefine_1.QtaActionNames.Has(s) && this._Tr.push(QtaDefine_1.QtaActionNames.Get(s))
                }
            } else QtaLog_1.QtaLog.Error(t, "占位用Qta初始化：配置的DA类型不正确"), ControllerHolder_1.ControllerHolder
                .QtaController.StopCurrentQta();
        else QtaLog_1.QtaLog.Error(t, "占位用Qta初始化：缺少配置"), ControllerHolder_1.ControllerHolder.QtaController
            .StopCurrentQta()
    }
    OnQtaStart() {
        this.HQa(), 0 < this.QtaConfig.BaseConfig.Duration && (this.u7C = TimerSystem_1.TimerSystem.Delay(
        () => {
                this.QtaContext?.SetQtaResult(3)
            }, this.QtaConfig.BaseConfig.Duration * TimeUtil_1.TimeUtil.InverseMillisecond, void 0,
            void 0, void 0, this.QtaConfig.BaseConfig.TimeDilation))
    }
    HQa() {
        if (!this.NQa && (this.NQa = !0, !Info_1.Info.IsInTouch()))
            for (const t of this._Tr) InputDistributeController_1.InputDistributeController
                .BindActionIgnoreLimit(t, this.BOi)
    }
    jQa() {
        if (this.NQa && (this.NQa = !1, !Info_1.Info.IsInTouch()))
            for (const t of this._Tr) InputDistributeController_1.InputDistributeController
                .UnBindActionIgnoreLimit(t, this.BOi)
    }
    OnGetActions() {
        return this._Tr
    }
    OnQtaResponse(t = !0) {
        t ? this.ROC() : this.ofC()
    }
    ROC() {
        this.QtaConfig && this.QtaContext && (this.QtaContext.IsPending() || this.QtaContext
        .IsPendingSuccess()) && (this.QtaContext.IsPending() && ControllerHolder_1.ControllerHolder
                .QtaController.PlayEffect(3, this.QtaContext.HandleId), this.LOC())
    }
    ofC() {
        this.QtaContext && (ControllerHolder_1.ControllerHolder.QtaController.PlayEffect(4, this.QtaContext
            .HandleId), this.LOC())
    }
    OnUpdateTime(t) {
        this.QtaContext ? (this.PassTime += t, this.LOC() || !this.QtaContext.IsPermanent && this.PassTime >
                this.QtaContext.Duration && this.QtaContext.SetQtaResult(3)) : ControllerHolder_1
            .ControllerHolder.QtaController.StopCurrentQta()
    }
    GetProgress() {
        return 0
    }
    LOC() {
        return 0 !== this.QtaContext.State || !!this.wOC() && (this.QtaContext.SetQtaResult(this
        .CheckIsValid() ? 1 : 2), !0)
    }
    CheckIsValid() {
        return !1
    }
    OnPreEndQta() {
        !this.QtaContext || this.QtaContext.IsEnd() || (this.QtaContext.HasResult() ? this.QtaContext
            .SetQtaResult(this.QtaContext.PendingResultType) : this.QtaContext.SetQtaResult(1))
    }
    wOC() {
        return !1
    }
    OnQtaEnd(t = 0) {
        this.u7C && (TimerSystem_1.TimerSystem.Remove(this.u7C), this.u7C = void 0), this.jQa()
    }
}
exports.QtaCustomizationNull = QtaCustomizationNull;
//# sourceMappingURL=QtaCustomizationNull.js.map
