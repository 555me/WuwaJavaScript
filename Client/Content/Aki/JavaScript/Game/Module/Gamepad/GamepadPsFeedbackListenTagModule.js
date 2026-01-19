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
        this.BHm = void 0, this.kHm = void 0, this.qHm = void 0, this.OHm = !1, this.GHm = "", this.FHm = "", this.yCd = !1, this.NHm = (e, t) => {
            e = this.BHm?.get(e);
            e && (t ? this.VHm(e) : this.HHm(e)) && this.jHm()
        }, this.lqt = () => {
            Info_1.Info.IsInGamepad() ? (this.$Hm(), this.WHm(Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity)) : this.QHm()
        }, this.xie = (e, t) => {
            this.QHm(), Info_1.Info.IsInGamepad() && (this.i1d(), this.WHm(e.Entity))
        }, this.xMe = e => {
            Info_1.Info.IsInGamepad() && this.KHm()
        }, this.n1d = (e, t) => {
            var i = ConfigManager_1.ConfigManager.GamepadConfig?.GetPsFeedbackReason("ListenTag");
            e.GetActionOrAxisName() === i?.ActionName && 2 === t && this.KHm()
        }, this.RZe = (e, t) => {
            this.yCd = 0 === t, this.KHm()
        }
    }
    Init() {
        this.Ore(), Info_1.Info.IsInGamepad() && this.$Hm()
    }
    Clear() {
        this.kre(), this.QHm()
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputDistributeTagChanged, this.xMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonKeySettingKeyChange, this.n1d), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.组合主键, this.RZe)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputDistributeTagChanged, this.xMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonKeySettingKeyChange, this.n1d), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.组合主键, this.RZe)
    }
    $Hm() {
        if (!this.OHm) {
            this.OHm = !0;
            var e, t = ConfigManager_1.ConfigManager.GamepadConfig?.GetAllPsFeedbackConfig();
            if (t)
                for (const i of t) this.BHm || (this.BHm = new Map), i.ListenTag && (e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i.ListenTag), this.BHm.set(e, {
                    FeedbackId: i.Id,
                    Priority: i.Priority
                }))
        }
    }
    WHm(t) {
        if (t && this.BHm) {
            var i, s, n = t.GetComponent(215),
                r = this.BHm.size;
            let e = 0;
            for ([i, s] of this.BHm.entries()) {
                var a = n?.ListenForTagAddOrRemove(i, this.NHm);
                a && (this.qHm || (this.qHm = []), this.qHm.push(a)), n?.HasTag(i) && this.VHm(s, !1), (e += 1) === r && (this.kHm?.sort((e, t) => t.Priority - e.Priority), this.jHm())
            }
        }
    }
    VHm(e, t = !0) {
        let i = this.kHm;
        var s;
        return i || (i = new Array, this.kHm = i), !i.includes(e) && (s = i[0], i.push(e), t && i.sort((e, t) => t.Priority - e.Priority), !s || s.FeedbackId !== i[0].FeedbackId)
    }
    HHm(e, t = !0) {
        var i = this.kHm;
        return !!i?.includes(e) && (e = i.indexOf(e), i.splice(e, 1), t && i.sort((e, t) => t.Priority - e.Priority), 0 === e)
    }
    jHm() {
        var e = this.kHm;
        e && (0 < e.length ? (e = e[0], this.GHm !== e.FeedbackId && (this.GHm = e.FeedbackId, this.KHm())) : (this.GHm = "", this.i1d()))
    }
    QHm() {
        if (this.qHm) {
            for (const e of this.qHm) e.EndTask();
            this.qHm.length = 0
        }
        this.kHm && (this.kHm.length = 0), this.GHm = ""
    }
    KHm() {
        this.r1d() ? this.o1d() : this.i1d()
    }
    r1d() {
        return !!this.s1d() && !this.yCd
    }
    s1d() {
        return ModelManager_1.ModelManager.InputDistributeModel.IsTagMatchAnyCurrentInputTag(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRootTag)
    }
    o1d() {
        var e = this.GHm;
        e ? this.FHm !== e && (this.FHm = e, ControllerHolder_1.ControllerHolder.GamepadController.TryAddFeedbackReason("ListenTag", e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("PsGamepadFeedback", 67, "监听Tag对应力反馈生效", ["FeedbackId", e]) : this.i1d()
    }
    i1d() {
        this.FHm && (this.FHm = "", ControllerHolder_1.ControllerHolder.GamepadController.RemoveFeedbackReason("ListenTag"))
    }
}
exports.GamepadPsFeedbackListenTagModule = GamepadPsFeedbackListenTagModule;
//# sourceMappingURL=GamepadPsFeedbackListenTagModule.js.map