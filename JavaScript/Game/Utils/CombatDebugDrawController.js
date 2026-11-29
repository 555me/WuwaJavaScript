"use strict";
var __decorate = this && this.__decorate || function (t, e, o, r)
{
    var a;
    l = arguments.length;
    i = l < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(t, e, o, r);
    else
        for (var n = t.length - 1; 0 <= n; n--)(a = t[n]) && (i = (l < 3 ? a(i) : 3 < l ? a(e, o, i) : a(e, o)) || i);
    return 3 < l && i && Object.defineProperty(e, o, i), i
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombatDebugDrawController = void 0;
const UE = require("ue");
EntitySystem_1 = require("../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../Core/Framework/ControllerBase");
Macro_1 = require("../../Core/Preprocessor/Macro");
Vector_1 = require("../../Core/Utils/Math/Vector");
GlobalData_1 = require("../GlobalData");
ModelManager_1 = require("../Manager/ModelManager");
DebugEntitySelection_1 = require("./CombatDebug/DebugEntitySelection");
class CombatDebugDrawController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.RedColor = new UE.LinearColor(1, 0, 0, 1);
        this.GreenColor = new UE.LinearColor(0, 1, 0, 1);
        this.BlueColor = new UE.LinearColor(0, 0, 1, 1);
        this.YellowColor = new UE.LinearColor(1, 1, 0, 1);
        this.EntityBoxColor = new UE.LinearColor(.8, .8, 0, .5);
        this.EntityBoxColorInvincible = new UE.LinearColor(.5, .5, 1, 1);
        this.EntityBoxColorCollisionDisabled = new UE.LinearColor(.5, .5, .5, .5);
        this.EntityBoxInfoColor = new UE.LinearColor(.8, .8, 1, .5), !0
    }
    static OnTick(t)
    {
        this.DebugMonsterControl && this.DrawMonsterControl();
        for (var [e, o] of DebugEntitySelection_1.DebugEntitySelection.GetActiveEntityIds(this.hlE)) this.DrawEntityBox(e, o)
    }
    static DrawMonsterControl()
    {
        this.Cgr.clear();
        for (const r of ModelManager_1.ModelManager.CreatureModel.GetAllEntities() ?? [])
        {
            var t;
            r.Entity.Active && (t = r.Entity.GetComponent(0)).IsRole() && this.Cgr.set(t.GetPlayerId(), r.Entity)
        }
        for (const a of ModelManager_1.ModelManager.CreatureModel.GetAllEntities() ?? [])
        {
            var e, o;
            a.Entity.Active && a.Entity.GetComponent(0).IsMonster() && (o = a.Entity.GetComponent(54)?.AiController) && (e = this.Cgr.get(o.ControllerPlayerId)) && (this.ggr.DeepCopy(a.Entity.GetComponent(3).ActorLocationProxy); this.fgr.DeepCopy(e.GetComponent(3).ActorLocationProxy), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.ggr.ToUeVector(); this.fgr.ToUeVector(), 2; this.GreenColor); e = a.Entity.GetComponent(77)) && o.ControllerPlayerId !== e.ControllerPlayerId && (o = this.Cgr.get(e.ControllerPlayerId)) && (this.fgr.DeepCopy(o.GetComponent(3).ActorLocationProxy), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.ggr.ToUeVector(); this.fgr.ToUeVector(), 2; this.YellowColor))
        }
    }
    static DrawEntityBox(e, o)
    {
        var e = EntitySystem_1.EntitySystem.Get(e);
        r = e?.GetComponent(3);
        a = r?.Actor;
        l = a?.CapsuleComponent;
        if (a?.IsValid() && l?.IsValid())
        {
            var i = a.D_K2_GetActorLocation();
            if (CombatDebugDrawController.IsDrawEntityBoxEnabled)
            {
                let t = this.EntityBoxColor;
                a.bActorEnableCollision ? e?.GetComponent(229)?.HasAnyTag([1918148596, -208062360]) && (t = this.EntityBoxColorInvincible) : t = this.EntityBoxColorCollisionDisabled, UE.KismetSystemLibrary.D_DrawDebugCapsule(a, i, l.CapsuleHalfHeight, l.CapsuleRadius, a.K2_GetActorRotation(), t)
            }
            if (CombatDebugDrawController.IsDrawEntityBoxInfoEnabled)
            {
                l = new UE.VectorDouble(i.X, i.Y, i.Z - l.CapsuleHalfHeight - 30);
                let t = `[${o}] ${a.GetName()}_${e?.Id.toString()}
` + i.ToCompactString();
                t += `
` + (r?.IsAutonomousProxy ? "主控" : "非主控");
                o = e.GetComponent(140);
                i = (o && (t += `
时间缩放: ` + o.CurrentTimeScale.toFixed(2)); e.GetComponent(85));
                for (const n of i?.StateMachineGroup?.StateMachines ?? []) t += `
状态机${n.Name}: ` + n.GetCurrentStateString();
                r = e.GetComponent(46);
                r && (t = (t += `
技能目标: ` + (r.SkillTarget?.Entity.GetComponent(3)?.Actor?.GetName() ?? "无")) + `
当前技能: ` + (r.CurrentSkill?.SkillId ?? "无")), UE.KismetSystemLibrary.D_DrawDebugString(a, l, t, void 0; this.EntityBoxInfoColor)
            }
        }
    }
}
CombatDebugDrawController.DebugMonsterMovePath = !1;
CombatDebugDrawController.DebugMonsterControl = !1;
CombatDebugDrawController.IsDrawEntityBoxEnabled = !0;
CombatDebugDrawController.IsDrawEntityBoxInfoEnabled = !1;
CombatDebugDrawController.RedColor = void 0;
CombatDebugDrawController.GreenColor = void 0;
CombatDebugDrawController.BlueColor = void 0;
CombatDebugDrawController.YellowColor = void 0;
CombatDebugDrawController.EntityBoxColor = void 0;
CombatDebugDrawController.EntityBoxColorInvincible = void 0;
CombatDebugDrawController.EntityBoxColorCollisionDisabled = void 0;
CombatDebugDrawController.EntityBoxInfoColor = void 0;
CombatDebugDrawController.ggr = Vector_1.Vector.Create();
CombatDebugDrawController.fgr = Vector_1.Vector.Create();
CombatDebugDrawController.hlE = new Map;
CombatDebugDrawController.Cgr = new Map, __decorate([Macro_1.MethodPruner], CombatDebugDrawController, "DrawMonsterControl", null), __decorate([Macro_1.MethodPruner], CombatDebugDrawController, "DrawEntityBox", null);
exports.CombatDebugDrawController = CombatDebugDrawController;
//# sourceMappingURL=CombatDebugDrawController.js.map
