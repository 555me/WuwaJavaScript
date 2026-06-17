"use strict";
var __decorate = this && this.__decorate || function (e, t, n, r) {
    var o, a = arguments.length,
        s = a < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, r);
    else
        for (var i = e.length - 1; 0 <= i; i--)(o = e[i]) && (s = (a < 3 ? o(s) : 3 < a ? o(t, n, s) : o(t, n)) ||
            s);
    return 3 < a && s && Object.defineProperty(t, n, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlayerGameplayCueComponent = void 0;
const RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    BaseGameplayCueComponent_1 = require("../../Character/Common/Component/Abilities/BaseGameplayCueComponent");
let PlayerGameplayCueComponent = class PlayerGameplayCueComponent extends BaseGameplayCueComponent_1
    .BaseGameplayCueComponent {
        constructor() {
            super(...arguments), this.PlayerId = 0, this.xie = (e, t) => {
                for (const n of this.GetAllCurrentCueRef()) n.EntityHandle !== e && n.OnChangeRole(e)
            }
        }
        OnInitData() {
            var e = this.Entity.CheckGetComponent(0);
            return this.PlayerId = e?.GetPlayerId() ?? 0, !0
        }
        OnStart() {
            return super.OnStart(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie),
                !0
        }
        OnEnd() {
            return super.OnEnd(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie),
                !0
        }
        GetEntityHandle() {
            var e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(this.PlayerId)
                ?.GetCurrentGroup()
                ?.GetCurrentRole()
                ?.CreatureDataId;
            return ModelManager_1.ModelManager.CreatureModel.GetEntity(e ?? 0)
        }
    };
PlayerGameplayCueComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(243)], PlayerGameplayCueComponent),
    exports.PlayerGameplayCueComponent = PlayerGameplayCueComponent;
//# sourceMappingURL=PlayerGameplayCueComponent.js.map
