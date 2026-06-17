"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GamepadPsFeedbackListenTagModule = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    InputDistributeDefine_1 = require("../../Ui/InputDistribute/InputDistributeDefine"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
class GamepadPsFeedbackListenTagModule {
    constructor() {
        this.dWm = void 0, this.mWm = void 0, this.fWm = void 0, this.gWm = !1, this.CWm = "", this.pWm = "", this
            .yCd = !1, this.vWm = (e, t) => {
                e = this.dWm?.get(e);
                e && (t ? this.yWm(e) : this.SWm(e)) && this.MWm()
            }, this.lqt = () => {
                Info_1.Info.IsInGamepad() ? (this.EWm(), this.IWm(Global_1.Global.BaseCharacter
                    ?.CharacterActorComponent?.Entity)) : this.TWm()
            }, this.xie = (e, t) => {
                this.TWm(), Info_1.Info.IsInGamepad() && (this.i1d(), this.IWm(e.Entity))
            }, this.xMe = e => {
                Info_1.Info.IsInGamepad() && this.bWm()
            }, this.n1d = (e, t) => {
                var i = ConfigManager_1.ConfigManager.GamepadConfig?.GetPsFeedbackReason("ListenTag");
                e.GetActionOrAxisName() === i?.ActionName && 2 === t && this.bWm()
            }, this.RZe = (e, t) => {
                this.yCd = 0 === t, this.bWm()
            }
    }
    Init() {
        this.Ore(), Info_1.Info.IsInGamepad() && this.EWm()
    }
    Clear() {
        this.kre(), this.TWm()
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnInputDistributeTagChanged, this.xMe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnCommonKeySettingKeyChange, this.n1d), ControllerHolder_1.ControllerHolder
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.组合主键, this.RZe)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnInputDistributeTagChanged, this.xMe), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnCommonKeySettingKeyChange, this.n1d), ControllerHolder_1.ControllerHolder
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.组合主键, this.RZe)
    }
    EWm() {
        if (!this.gWm) {
            this.gWm = !0;
            var e, t = ConfigManager_1.ConfigManager.GamepadConfig?.GetAllPsFeedbackConfig();
            if (t)
                for (const i of t) this.dWm || (this.dWm = new Map), i.ListenTag && (e = GameplayTagUtils_1
                    .GameplayTagUtils.GetTagIdByName(i.ListenTag), this.dWm.set(e, {
                        FeedbackId: i.Id,
                        Priority: i.Priority
                    }))
        }
    }
    IWm(t) {
        if (t && this.dWm) {
            var i, s, n = t.GetComponent(221),
                r = this.dWm.size;
            let e = 0;
            for ([i, s] of this.dWm.entries()) {
                var a = n?.ListenForTagAddOrRemove(i, this.vWm);
                a && (this.fWm || (this.fWm = []), this.fWm.push(a)), n?.HasTag(i) && this.yWm(s, !1), (e += 1) ===
                    r && (this.mWm?.sort((e, t) => t.Priority - e.Priority), this.MWm())
            }
        }
    }
    yWm(e, t = !0) {
        let i = this.mWm;
        var s;
        return i || (i = new Array, this.mWm = i), !i.includes(e) && (s = i[0], i.push(e), t && i.sort((e, t) => t
            .Priority - e.Priority), !s || s.FeedbackId !== i[0].FeedbackId)
    }
    SWm(e, t = !0) {
        var i = this.mWm;
        return !!i?.includes(e) && (e = i.indexOf(e), i.splice(e, 1), t && i.sort((e, t) => t.Priority - e
            .Priority), 0 === e)
    }
    MWm() {
        var e = this.mWm;
        e && (0 < e.length ? (e = e[0], this.CWm !== e.FeedbackId && (this.CWm = e.FeedbackId, this.bWm())) : (this
            .CWm = "", this.i1d()))
    }
    TWm() {
        if (this.fWm) {
            for (const e of this.fWm) e.EndTask();
            this.fWm.length = 0
        }
        this.mWm && (this.mWm.length = 0), this.CWm = ""
    }
    bWm() {
        this.r1d() ? this.o1d() : this.i1d()
    }
    r1d() {
        return !!this.s1d() && !this.yCd
    }
    s1d() {
        return ModelManager_1.ModelManager.InputDistributeModel.IsTagMatchAnyCurrentInputTag(InputDistributeDefine_1
            .inputDistributeTagDefine.FightInputRootTag)
    }
    o1d() {
        var e = this.CWm;
        e ? this.pWm !== e && (this.pWm = e, ControllerHolder_1.ControllerHolder.GamepadController
            .TryAddFeedbackReason("ListenTag", e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
            "PsGamepadFeedback", 67, "监听Tag对应力反馈生效", ["FeedbackId", e]) : this.i1d()
    }
    i1d() {
        this.pWm && (this.pWm = "", ControllerHolder_1.ControllerHolder.GamepadController.RemoveFeedbackReason(
            "ListenTag"))
    }
}
exports.GamepadPsFeedbackListenTagModule = GamepadPsFeedbackListenTagModule;
//# sourceMappingURL=GamepadPsFeedbackListenTagModule.js.map
