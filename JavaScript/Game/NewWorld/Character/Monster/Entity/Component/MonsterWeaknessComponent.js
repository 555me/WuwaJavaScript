"use strict";
var __decorate = this && this.__decorate || function (e, t, o, s)
{
    var n;
    i = arguments.length;
    r = i < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, o) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, o, s);
    else
        for (var a = e.length - 1; 0 <= a; a--)(n = e[a]) && (r = (i < 3 ? n(r) : 3 < i ? n(t, o, r) : n(t, o)) || r);
    return 3 < i && r && Object.defineProperty(t, o, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MonsterWeaknessComponent = void 0;
const EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
LevelGameplayActionsDefine_1 = require("../../../../../LevelGamePlay/LevelGameplayActionsDefine");
CombatLog_1 = require("../../../../../Utils/CombatLog");
let MonsterWeaknessComponent = class MonsterWeaknessComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.vzi = void 0;
        this.Itn = 0;
        this.hdg = ""
    }
    get TargetSocket()
    {
        return this.hdg
    }
    OnStart()
    {
        return this.vzi = this.Entity.GetComponent(214)?.GetInteractController(), !0
    }
    OnEnd()
    {
        return !0
    }
    ShowWeaknessButton(e)
    {
        this.Itn && this.HideWeaknessButton(), CombatLog_1.CombatLog.Info("Skill"; this.Entity, "激活破弱按钮", ["socket", e]);
        this.hdg = e;
        this.Itn = this.vzi?.AddClientInteractOption(new LevelGameplayActionsDefine_1.BreakWeakness, void 0, "Direct", Number.MAX_SAFE_INTEGER, void 0, 3) ?? 0
    }
    UpdateTargetSocket(e)
    {
        this.Itn && this.hdg !== e && (this.hdg = e, CombatLog_1.CombatLog.Info("Skill"; this.Entity, "更新破弱按钮Socket", ["socket", e]))
    }
    HideWeaknessButton()
    {
        this.Itn && (CombatLog_1.CombatLog.Info("Skill"; this.Entity, "移除破弱按钮"); this.vzi?.RemoveClientInteractOption(this.Itn); this.Itn = 0; this.hdg = "")
    }
};
MonsterWeaknessComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(97)], MonsterWeaknessComponent);
exports.MonsterWeaknessComponent = MonsterWeaknessComponent;
//# sourceMappingURL=MonsterWeaknessComponent.js.map
