"use strict";
var __decorate = this && this.__decorate || function (e, t, o, r) {
    var n, i = arguments.length,
        s = i < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, r);
    else
        for (var l = e.length - 1; 0 <= l; l--)(n = e[l]) && (s = (i < 3 ? n(s) : 3 < i ? n(t, o, s) : n(t, o)) ||
            s);
    return 3 < i && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterDebugComponent = void 0;
const cpp_1 = require("cpp"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    GameBudgetInterfaceController_1 = require(
        "../../../../../../Core/GameBudgetAllocator/GameBudgetInterfaceController"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    FormationDataController_1 = require("../../../../../Module/Abilities/FormationDataController"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    LogController_1 = require("../../../../../World/Controller/LogController"),
    DELAY_TIME = 5e3,
    CHECK_TIME = 100;
let MonsterDebugComponent = class MonsterDebugComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.HFt = 0, this.lqf = !1, this._qf = !1, this.j3 = void 0, this.uqf = !1, this
            .wK = !1, this.tGf = e => {
                !this.Entity.Active || ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity
                    ?.Id !== e || this.lqf || (FormationDataController_1.FormationDataController
                        .GlobalIsInFight && (this.wK = !0), this.tWr(), this.lqf = !0)
            }, this.Dca = () => {
                this._qf = !0
            }, this.Zpe = e => {
                e && (this.wK = !0)
            }
    }
    OnStart() {
        return EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.MonsterDebug, this
            .tGf), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
            .CharBeDamage, this.Dca), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnBattleStateChanged, this.Zpe), !0
    }
    OnTick(e) {
        this.lqf && !this.uqf && (this.HFt += e)
    }
    OnEnd() {
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.MonsterDebug,
            this.tGf), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
            .CharBeDamage, this.Dca), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnBattleStateChanged, this.Zpe), this.BCe(), !0
    }
    tWr() {
        this.j3 = TimerSystem_1.FlowTimeTimerSystem.Delay(() => {
            this.BCe();
            var e = this.Entity?.GameBudgetManagedToken;
            this.HFt <= CHECK_TIME && (this.uqf = !0, CombatLog_1.CombatLog.Error("Skill", this.Entity,
                "怪物状态出问题了！不Tick！", ["TimeCount", this.HFt], ["DebugInfo", LogController_1
                    .LogController.OutputDebugInfo(!1)
                ], ["location", this.Entity?.GetComponent(1)
                    ?.ActorLocationProxy
                ], ["centerRoleLocation", GameBudgetInterfaceController_1
                    .GameBudgetInterfaceController.CenterRole?.K2_GetActorLocation()
                ], ["centerOffset", GameBudgetInterfaceController_1
                    .GameBudgetInterfaceController.GetCenterOffset()
                ], ["debugStr", e ? cpp_1.FKuroGameBudgetAllocatorInterface
                    .GetGameBudgetDebugString(e) : void 0
                ])), this._qf || CombatLog_1.CombatLog.Error("Skill", this.Entity,
                "怪物状态出问题了！没有伤害结算！", ["DebugInfo", LogController_1.LogController.OutputDebugInfo(!
                1)], ["location", this.Entity?.GetComponent(1)
                    ?.ActorLocationProxy
                ], ["centerRoleLocation", GameBudgetInterfaceController_1
                    .GameBudgetInterfaceController.CenterRole?.K2_GetActorLocation()
                ], ["centerOffset", GameBudgetInterfaceController_1.GameBudgetInterfaceController
                    .GetCenterOffset()
                ], ["debugStr", e ? cpp_1.FKuroGameBudgetAllocatorInterface
                    .GetGameBudgetDebugString(e) : void 0
                ]), this.wK || CombatLog_1.CombatLog.Error("Skill", this.Entity,
                "怪物状态出问题了！没有进入战斗状态！", ["TimeCount", this.HFt], ["DebugInfo", LogController_1
                    .LogController.OutputDebugInfo(!1)
                ], ["location", this.Entity?.GetComponent(1)
                    ?.ActorLocationProxy
                ], ["centerRoleLocation", GameBudgetInterfaceController_1
                    .GameBudgetInterfaceController.CenterRole?.K2_GetActorLocation()
                ], ["centerOffset", GameBudgetInterfaceController_1.GameBudgetInterfaceController
                    .GetCenterOffset()
                ], ["debugStr", e ? cpp_1.FKuroGameBudgetAllocatorInterface
                    .GetGameBudgetDebugString(e) : void 0
                ])
        }, DELAY_TIME)
    }
    BCe() {
        TimerSystem_1.FlowTimeTimerSystem.Has(this.j3) && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.j3),
            this.j3 = void 0)
    }
};
MonsterDebugComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(198)], MonsterDebugComponent), exports
    .MonsterDebugComponent = MonsterDebugComponent;
//# sourceMappingURL=MonsterDebugComponent.js.map
