"use strict";
var __decorate = this && this.__decorate || function (t, e, n, o) {
    var r, i = arguments.length,
        a = i < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, n, o);
    else
        for (var s = t.length - 1; 0 <= s; s--)(r = t[s]) && (a = (i < 3 ? r(a) : 3 < i ? r(e, n, a) : r(e, n)) ||
            a);
    return 3 < i && a && Object.defineProperty(e, n, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlayerLifeCycleComponent = void 0;
const EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    FormationDataController_1 = require("../../../Module/Abilities/FormationDataController"),
    CombatLog_1 = require("../../../Utils/CombatLog");
let PlayerLifeCycleComponent = class PlayerLifeCycleComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.PlayerId = 0
    }
    OnInitData() {
        var t, e = this.Entity.CheckGetComponent(0);
        return this.PlayerId = e?.GetPlayerId() ?? 0, this.PlayerId ? ((t = FormationDataController_1
                .FormationDataController.GetPlayerEntity(this.PlayerId)) && CombatLog_1.CombatLog.Error(
                "Actor", this.Entity, "PlayerId已经存在", ["PlayerId", this.PlayerId], ["entityId", this.Entity
                    .Id
                ], ["oldEntityId", t.Id]), FormationDataController_1.FormationDataController
            .RegisterPlayerEntity(this.PlayerId, this.Entity), !0) : (CombatLog_1.CombatLog.Error("Actor",
            this.Entity, "初始化PlayerEntity时找不到合法的PlayerId", ["creatureDataId", e?.GetCreatureDataId()], [
                "PlayerId", this.PlayerId
            ], ["entityId", this.Entity.Id]), !1)
    }
    OnStart() {
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlayerEntityStarted, this.PlayerId, this
            .Entity), !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PlayerEntityEnded, this.PlayerId, this
            .Entity), !0
    }
    OnClear() {
        return FormationDataController_1.FormationDataController.UnRegisterPlayerEntity(this.PlayerId), !0
    }
};
PlayerLifeCycleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(217)], PlayerLifeCycleComponent),
    exports.PlayerLifeCycleComponent = PlayerLifeCycleComponent;
//# sourceMappingURL=PlayerLifeCycleComponent.js.map
