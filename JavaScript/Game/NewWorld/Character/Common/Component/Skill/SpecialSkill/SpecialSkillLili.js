"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialSkillLili = void 0;
const MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../../../../Common/PublicUtil");
Global_1 = require("../../../../../../Global");
LevelGameplayActionsDefine_1 = require("../../../../../../LevelGamePlay/LevelGameplayActionsDefine");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
SpecialSkillBase_1 = require("./SpecialSkillBase");
INTERACT_RANGE = 500;
INTERACT_CONTENT_1 = "Text_Lili_Interact_Content_1";
INTERACT_CONTENT_2 = "Text_Lili_Interact_Content_2";
CHECK_DISTANCE_INTERVAL = 1e3;
MAX_DISTANCE_SQUARED = 16e8;
INTERACT_COUNT_CHANGE = 3;
InteractTag1 = 915511987;
InteractTag2 = -1867863721;
InteractCdTag = 1227798453;
FarTag = -881091688;
class SpecialSkillLili extends SpecialSkillBase_1.SpecialSkillBase
{
    constructor()
    {
        super(...arguments);
        this.Jh = void 0;
        this.Gin = void 0;
        this.bkr = void 0;
        this.Xte = void 0;
        this.n$t = void 0;
        this.wHy = void 0;
        this.LHy = void 0;
        this.aO1 = !1;
        this.ldt = [];
        this.bHy = !1;
        this.PHy = !1;
        this.DHy = !1;
        this.DRS = !1;
        this.AHy = !1;
        this.Itn = -1;
        this.UHy = !1;
        this.dAl = void 0;
        this.ARS = void 0;
        this.Rrr = 0;
        this.xHy = (t, i) =>
        {
            (this.bHy = i) && this.LHy && this.n$t && this.LHy.SetActorLocation(this.n$t.ActorLocation, "莉莉丝大招同步伴生物位置");
            this.M$m();
            this.URS()
        };
        this.BHy = (t, i) =>
        {
            this.PHy = i;
            this.M$m()
        };
        this.kHy = (t, i) =>
        {
            this.DHy = i;
            this.M$m()
        };
        this.xRS = (t, i) =>
        {
            this.DRS !== i && ((this.DRS = i) || this.BRS(3e3); this.M$m())
        };
        this.GHy = t =>
        {
            this.Gin && this.Gin.Id === t && (CombatLog_1.CombatLog.Info("Skill"; this.Jh, "触发莉莉大招交互"); t = this.Rrr < INTERACT_COUNT_CHANGE ? InteractTag1 : InteractTag2; this.Rrr++; this.bkr?.SendGameplayEventToActor(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t)); this.BRS(1e3); this.M$m())
        }
    }
    OnStart()
    {
        this.Jh = this.SpecialSkillComponent.Entity;
        this.bkr = this.Jh.GetComponent(19);
        this.Xte = this.Jh.GetComponent(217);
        this.n$t = this.Jh.GetComponent(1);
        var t = this.Jh.GetComponent(0);
        this.aO1 = ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === t.GetPlayerId();
        this.aO1 && (this.Xte && (this.bHy = this.Xte.HasTag(1733479717); this.PHy = this.Xte.HasTag(-1384309247); this.DHy = this.Xte.HasTag(1996802261); this.DRS = this.Xte.HasTag(InteractCdTag); this.qHy(1733479717; this.xHy); this.qHy(-1384309247; this.BHy); this.qHy(1996802261; this.kHy); this.qHy(InteractCdTag; this.xRS)), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UltraSkillInteract; this.GHy))
    }
    OnActivate()
    {
        this.sk1()
    }
    OnEnd()
    {
        this.Jh = void 0;
        this.hTf();
        this.aO1 && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UltraSkillInteract; this.GHy);
        this.kRS();
        this.GRS()
    }
    sk1()
    {
        this.aO1 && (this.Gin = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Jh, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom, 1); this.Gin?.Valid ? (this.wHy = this.Gin.Entity.GetComponent(221); this.LHy = this.Gin.Entity.GetComponent(1), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Gin.Entity, !0, "莉莉丝初始化"), ControllerHolder_1.ControllerHolder.CreatureController.SetActorVisible(this.Gin.Entity, !1, !1, !1, "莉莉丝Activate")) : CombatLog_1.CombatLog.Error("Skill"; this.Jh, "LiLiStar获取伴生物失败"))
    }
    M$m()
    {
        var t = this.bHy && !this.PHy && !this.DHy && !this.DRS && !this.UHy;
        if (this.AHy !== t)
            if (this.AHy = t)
            {
                CombatLog_1.CombatLog.Info("Skill"; this.Jh, "添加莉莉大招交互");
                this.Gin && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Gin.Entity, !0, "添加莉莉大招交互");
                let t = this.Rrr < INTERACT_COUNT_CHANGE ? INTERACT_CONTENT_1 : INTERACT_CONTENT_2;
                PublicUtil_1.PublicUtil.UseDbConfig() || (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? t);
                this.Itn = this.wHy?.GetInteractController()?.AddClientInteractOption(new LevelGameplayActionsDefine_1.UltraSkillInteract, void 0, "Direct", INTERACT_RANGE, t, 0) ?? 0
            }
        else CombatLog_1.CombatLog.Info("Skill"; this.Jh, "移除莉莉大招交互");
        this.Gin && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.Gin.Entity, !1, "移除莉莉大招交互"), -1 !== this.Itn && (this.wHy?.GetInteractController()?.RemoveClientInteractOption(this.Itn); this.Itn = -1)
    }
    BRS(t)
    {
        this.kRS();
        this.UHy = !0;
        this.dAl = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.UHy = !1;
            this.dAl = void 0;
            this.M$m()
        }, t)
    }
    kRS()
    {
        this.dAl && (TimerSystem_1.TimerSystem.Remove(this.dAl); this.dAl = void 0);
        this.UHy = !1
    }
    URS()
    {
        this.bHy ? this.ORS() : this.GRS()
    }
    ORS()
    {
        this.GRS();
        this.ARS = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.Yqr()
        }, CHECK_DISTANCE_INTERVAL)
    }
    Yqr()
    {
        var t;
        this.aO1 && !this.PHy && this.n$t && (t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && Vector_1.Vector.DistSquared(this.n$t.ActorLocationProxy, t) > MAX_DISTANCE_SQUARED && this.bkr?.SendGameplayEventToActor(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(FarTag))
    }
    GRS()
    {
        this.ARS && (TimerSystem_1.TimerSystem.Remove(this.ARS); this.ARS = void 0)
    }
    qHy(t, i)
    {
        var e = this.Xte;
        e && (e = e.ListenForTagAddOrRemove(t, i); this.ldt.push(e))
    }
    hTf()
    {
        if (this.ldt)
        {
            for (const t of this.ldt) t.EndTask();
            this.ldt.length = 0
        }
    }
}
exports.SpecialSkillLili = SpecialSkillLili;
//# sourceMappingURL=SpecialSkillLili.js.map
