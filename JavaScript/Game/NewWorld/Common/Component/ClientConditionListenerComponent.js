"use strict";
var ClientConditionListenerComponent_1, __decorate = this && this.__decorate || function (e, n, t, o) {
    var i, r = arguments.length,
        l = r < 3 ? n : null === o ? o = Object.getOwnPropertyDescriptor(n, t) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, n, t, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (l = (r < 3 ? i(l) : 3 < r ? i(n, t, l) : i(n, t)) ||
            l);
    return 3 < r && l && Object.defineProperty(n, t, l), l
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ClientConditionListenerComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine"),
    LevelGeneralNetworks_1 = require("../../../LevelGamePlay/LevelGeneralNetworks"),
    LevelListenerCenter_1 = require("../../../LevelGamePlay/LevelListeners/LevelListenerCenter"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class ConditionListenInfo {
    constructor(e, n) {
        this.ConditionListener = e, this.CheckResult = n, this.LevelListenerIds = []
    }
}
let ClientConditionListenerComponent = ClientConditionListenerComponent_1 =
    class ClientConditionListenerComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Cdc = void 0
        }
        OnInitData(e) {
            this.Cdc = new Map;
            e = e?.GetParam(ClientConditionListenerComponent_1)
                ?.[0];
            if (!e) return !1;
            for (const n of e.Listeners) this.ydc(n);
            return !0
        }
        OnClear() {
            return this.$qd(), this.Cdc?.clear(), !0
        }
        $qd() {
            if (this.Cdc)
                for (const e of this.Cdc.values())
                    for (const n of e.LevelListenerIds) LevelListenerCenter_1.LevelListenerCenter.UnListenTo(n)
        }
        ydc(e) {
            var n = ModelManager_1.ModelManager.LevelGeneralModel.MakeConditionGroupIncId(),
                t = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id),
                o = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e.Condition,
                    void 0, t),
                i = (o && this.m8(e, t), new ConditionListenInfo(e, o));
            this.Cdc?.set(n, i);
            for (const l of e.Condition.Conditions) {
                var r = LevelListenerCenter_1.LevelListenerCenter.ListenToCondition(l.Type, l, this.Wqd.bind(this,
                    n), LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id));
                i.LevelListenerIds.push(r)
            }
        }
        Wqd(e, n) {
            var t = this.Cdc?.get(e);
            if (t) {
                var o = t.CheckResult,
                    i = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id);
                let e = void 0;
                e = n && n instanceof LevelGeneralContextDefine_1.ClientEventContext ? LevelGeneralContextDefine_1
                    .CombinationContext.Create(i, n) : i;
                n = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(t.ConditionListener
                    .Condition, void 0, e);
                !(t.CheckResult = n) || t.ConditionListener.OnlyTriggerWhenConditionBecomesTrue && o === n || this
                    .m8(t.ConditionListener, e)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 72, "条件监听信息不存在", ["incId", e])
        }
        m8(e, n) {
            if (n instanceof LevelGeneralContextDefine_1.EntityContext && (n.ClientExecuteActions = !0),
                n instanceof LevelGeneralContextDefine_1.CombinationContext && n.Contexts)
                for (const t of n.Contexts) t instanceof LevelGeneralContextDefine_1.EntityContext && (t
                    .ClientExecuteActions = !0);
            ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(e.Actions, n), e
                .SendSelfEvent && (n = this.Entity.GetComponent(0), LevelGeneralNetworks_1.LevelGeneralNetworks
                    .RequestEntitySendEvent(n.GetCreatureDataId(), e.SendSelfEvent))
        }
    };
ClientConditionListenerComponent = ClientConditionListenerComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(295)], ClientConditionListenerComponent), exports.ClientConditionListenerComponent =
    ClientConditionListenerComponent;
//# sourceMappingURL=ClientConditionListenerComponent.js.map
