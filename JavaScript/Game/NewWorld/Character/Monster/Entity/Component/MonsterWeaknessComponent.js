"use strict";
var __decorate = this && this.__decorate || function(t, e, s, i) {
    var o, n = arguments.length,
        r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, s) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, s, i);
    else
        for (var h = t.length - 1; 0 <= h; h--)(o = t[h]) && (r = (n < 3 ? o(r) : 3 < n ? o(e, s, r) : o(e, s)) || r);
    return 3 < n && r && Object.defineProperty(e, s, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterWeaknessComponent = void 0;
const EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    LevelGameplayActionsDefine_1 = require("../../../../../LevelGamePlay/LevelGameplayActionsDefine"),
    CombatLog_1 = require("../../../../../Utils/CombatLog");
let MonsterWeaknessComponent = class MonsterWeaknessComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.vzi = void 0, this.Itn = 0, this.yYf = "", this.SYf = 0, this.MYf = 0, this.EYf = 0
    }
    get TargetSocket() {
        return this.yYf
    }
    get HorizontalDistance() {
        return this.SYf
    }
    get UpDistance() {
        return this.MYf
    }
    get DownDistance() {
        return this.EYf
    }
    OnStart() {
        return this.vzi = this.Entity.GetComponent(207)?.GetInteractController(), !0
    }
    OnEnd() {
        return !0
    }
    ShowWeaknessButton(t, e, s, i) {
        CombatLog_1.CombatLog.Info("Skill", this.Entity, "激活破弱按钮", ["socket", t]), this.yYf = t, this.SYf = e, this.MYf = s, this.EYf = i, this.Itn = this.vzi?.AddClientInteractOption(new LevelGameplayActionsDefine_1.BreakWeakness, void 0, "Direct", Number.MAX_SAFE_INTEGER, void 0, 3) ?? 0
    }
    UpdateTargetSocket(t) {
        this.Itn && this.yYf !== t && (this.yYf = t, CombatLog_1.CombatLog.Info("Skill", this.Entity, "更新破弱按钮Socket", ["socket", t]))
    }
    HideWeaknessButton() {
        this.Itn && (CombatLog_1.CombatLog.Info("Skill", this.Entity, "移除破弱按钮"), this.vzi?.RemoveClientInteractOption(this.Itn), this.Itn = 0, this.yYf = "", this.SYf = 0, this.MYf = 0, this.EYf = 0)
    }
};
MonsterWeaknessComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(92)], MonsterWeaknessComponent), exports.MonsterWeaknessComponent = MonsterWeaknessComponent;
//# sourceMappingURL=MonsterWeaknessComponent.js.map