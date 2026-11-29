"use strict";
var __decorate = this && this.__decorate || function (e, a, r, u)
{
    var t;
    l = arguments.length;
    C = l < 3 ? a : null === u ? u = Object.getOwnPropertyDescriptor(a, r) : u;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) C = Reflect.decorate(e, a, r, u);
    else
        for (var o = e.length - 1; 0 <= o; o--)(t = e[o]) && (C = (l < 3 ? t(C) : 3 < l ? t(a, r, C) : t(a, r)) || C);
    return 3 < l && C && Object.defineProperty(a, r, C), C
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseGameplayCueComponent = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
Macro_1 = require("../../../../../../Core/Preprocessor/Macro");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage");
CombatLog_1 = require("../../../../../Utils/CombatLog");
GameplayCueController_1 = require("./GameplayCueSFX/Controller/GameplayCueController");
GameplauCueMotorcycleAssemble_1 = require("./GameplayCueSFX/GameplauCueMotorcycleAssemble");
GameplayCueAdjacent_1 = require("./GameplayCueSFX/GameplayCueAdjacent");
GameplayCueAnimBeam_1 = require("./GameplayCueSFX/GameplayCueAnimBeam");
GameplayCueArcRope_1 = require("./GameplayCueSFX/GameplayCueArcRope");
GameplayCueAudioEvent_1 = require("./GameplayCueSFX/GameplayCueAudioEvent");
GameplayCueBeam_1 = require("./GameplayCueSFX/GameplayCueBeam");
GameplayCueCameraEffect_1 = require("./GameplayCueSFX/GameplayCueCameraEffect");
GameplayCueCharacterAudioEvent_1 = require("./GameplayCueSFX/GameplayCueCharacterAudioEvent");
GameplayCueEffect_1 = require("./GameplayCueSFX/GameplayCueEffect");
GamePlayCueEffectNiagara_1 = require("./GameplayCueSFX/GamePlayCueEffectNiagara");
GameplayCueFall_1 = require("./GameplayCueSFX/GameplayCueFall");
GameplayCueFixHook_1 = require("./GameplayCueSFX/GameplayCueFixHook");
GameplayCueFollow_1 = require("./GameplayCueSFX/GameplayCueFollow");
GameplayCueFromSummoned_1 = require("./GameplayCueSFX/GameplayCueFromSummoned");
GameplayCueGhost_1 = require("./GameplayCueSFX/GameplayCueGhost");
GameplayCueHideBone_1 = require("./GameplayCueSFX/GameplayCueHideBone");
GameplayCueHideMesh_1 = require("./GameplayCueSFX/GameplayCueHideMesh");
GameplayCueHitEffect_1 = require("./GameplayCueSFX/GameplayCueHitEffect");
GameplayCueHookUp_1 = require("./GameplayCueSFX/GameplayCueHookUp");
GameplayCueManipulateInteract_1 = require("./GameplayCueSFX/GameplayCueManipulateInteract");
GameplayCueMaterial_1 = require("./GameplayCueSFX/GameplayCueMaterial");
GameplayCueMonsterBeam_1 = require("./GameplayCueSFX/GameplayCueMonsterBeam");
GameplayCueMotorcycleFixHook_1 = require("./GameplayCueSFX/GameplayCueMotorcycleFixHook");
GameplayCueMotorcyclePullCollection_1 = require("./GameplayCueSFX/GameplayCueMotorcyclePullCollection");
GameplayCueMoveSpline_1 = require("./GameplayCueSFX/GameplayCueMoveSpline");
GameplayCueReference_1 = require("./GameplayCueSFX/GameplayCueReference");
GameplayCueRopeEffectComponent_1 = require("./GameplayCueSFX/GameplayCueRopeEffectComponent");
GameplayCueRopeVerletPhysics_1 = require("./GameplayCueSFX/GameplayCueRopeVerletPhysics");
GameplayCueRtpc_1 = require("./GameplayCueSFX/GameplayCueRtpc");
GameplayCueSkillTargetBeam_1 = require("./GameplayCueSFX/GameplayCueSkillTargetBeam");
GameplayCueSkinDamage_1 = require("./GameplayCueSFX/GameplayCueSkinDamage");
GameplayCueTargetEffect_1 = require("./GameplayCueSFX/GameplayCueTargetEffect");
GameplayCueTraceRay_1 = require("./GameplayCueSFX/GameplayCueTraceRay");
GameplayCueTrailChain_1 = require("./GameplayCueSFX/GameplayCueTrailChain");
GameplayCueUIEffect_1 = require("./GameplayCueSFX/GameplayCueUIEffect");

function getGameplayCueClass(e, a)
{
    switch (e.CueType)
    {
        case 0:
            return e.bSoftFollow ? GameplayCueFollow_1.GameplayCueFollow : GameplayCueEffect_1.GameplayCueEffect;
        case 1:
            return GameplayCueMaterial_1.GameplayCueMaterial;
        case 4:
        case 2:
        case 14:
        case 20:
        case 22:
        case 24:
        case 37:
        case 38:
        case 39:
            return a ? void 0 : GameplayCueUIEffect_1.GameplayCueUIEffect;
        case 5:
            return GameplayCueUIEffect_1.GameplayCueUIEffect;
        case 3:
            return GameplayCueMoveSpline_1.GameplayCueMoveSpline;
        case 6:
            return a ? void 0 : GameplayCueBeam_1.GameplayCueBeam;
        case 7:
            return a ? void 0 : GameplayCueHookUp_1.GameplayCueHookUp;
        case 8:
            return a ? void 0 : GameplayCueFixHook_1.GameplayCueFixHook;
        case 29:
            return a ? void 0 : GameplayCueMotorcycleFixHook_1.GameplayCueMotorcycleFixHook;
        case 30:
            return a ? void 0 : GameplayCueMotorcyclePullCollection_1.GameplayCueMotorcyclePullCollection;
        case 9:
            return GameplayCueCameraEffect_1.GameplayCueCameraEffect;
        case 10:
            return GameplayCueFromSummoned_1.GameplayCueFromSummoned;
        case 11:
            return GameplayCueHideMesh_1.GameplayCueHideMesh;
        case 12:
            return GameplayCueHideBone_1.GameplayCueHideBone;
        case 13:
            return a ? void 0 : GameplayCueManipulateInteract_1.GameplayCueManipulateInteract;
        case 15:
            return GameplayCueHitEffect_1.GameplayCueHitEffect;
        case 16:
            return GameplayCueSkillTargetBeam_1.GameplayCueSkillTargetBeam;
        case 17:
            return GameplayCueAnimBeam_1.GameplayCueAnimBeam;
        case 18:
            return GameplayCueTraceRay_1.GameplayCueTraceRay;
        case 19:
            return GameplayCueSkinDamage_1.GameplayCueSkinDamage;
        case 21:
            return GameplayCueAudioEvent_1.GameplayCueAudioEvent;
        case 23:
            return GamePlayCueEffectNiagara_1.GamePlayCueEffectNiagara;
        case 25:
            return GameplayCueCharacterAudioEvent_1.GameplayCueCharacterAudioEvent;
        case 26:
            return GameplayCueGhost_1.GameplayCueGhost;
        case 27:
            return GameplayCueReference_1.GameplayCueReference;
        case 28:
            return GameplayCueRtpc_1.GameplayCueRtpc;
        case 35:
            return a ? void 0 : GameplauCueMotorcycleAssemble_1.GameplayCueMotorcycleAssemble;
        case 31:
            return GameplayCueAdjacent_1.GameplayCueAdjacent;
        case 32:
            return a ? void 0 : GameplayCueRopeVerletPhysics_1.GameplayCueRopeVerletPhysics;
        case 33:
            return a ? void 0 : GameplayCueRopeEffectComponent_1.GameplayCueRopeEffectComponent;
        case 34:
            return a ? void 0 : GameplayCueMonsterBeam_1.GameplayCueMonsterBeam;
        case 36:
            return GameplayCueTargetEffect_1.GameplayCueTargetEffect;
        case 40:
            return a ? void 0 : GameplayCueArcRope_1.GameplayCueArcRope;
        case 41:
            return GameplayCueFall_1.GameplayCueFall;
        case 42:
            return GameplayCueTrailChain_1.GameplayCueTrailChain;
        default:
            return
    }
}
let BaseGameplayCueComponent = class BaseGameplayCueComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Sau = new Map;
        this.Eau = new Map
    }
    OnStart()
    {
        return !0
    }
    OnEnd()
    {
        for (const e of this.Sau.keys()) this.RemoveCueByHandle(e);
        return !0
    }
    OnTick(e)
    {
        var a = e * TimeUtil_1.TimeUtil.Millisecond;
        for (const r of this.GetAllCurrentCueRef()) r.Tick(a)
    }
    OnAfterTick(e)
    {
        var a = e * TimeUtil_1.TimeUtil.Millisecond;
        for (const r of this.GetAllCurrentCueRef()) r.AfterTick(a)
    }
    AddCue(e; a = {})
    {
        CombatLog_1.CombatLog.Debug("Cue"; this.Entity, "BaseGameplayCueComponent.AddCue", ["CueId", e]);
        var r;
        e = this.Iau(e, a);
        return e ? a.Instant ? GameplayCueController_1.INSTANT_CUE_HANDLE : (r = GameplayCueController_1.GameplayCueController.GenerateHandle(), e.Add(r, a.Buff?.Handle ?? 0); this.Sau.set(r, e), r) : GameplayCueController_1.INVALID_CUE_HANDLE
    }
    RemoveCue(e)
    {
        CombatLog_1.CombatLog.Debug("Cue"; this.Entity, "BaseGameplayCueComponent.RemoveCue", ["CueId", e]);
        for (const a of this.Llu(e)) this.RemoveCueByHandle(a)
    }
    RemoveCueByHandle(e)
    {
        var a = this.Sau.get(e);
        a && (CombatLog_1.CombatLog.Debug("Cue"; this.Entity, "BaseGameplayCueComponent.RemoveCueByHandle", ["CueId", a.CueConfig.Id], ["CueHandleId", e]), a.Remove(e); 0 === a.CueHandleIds.size && (a.Destroy(); this.Rau(a)); this.Sau.delete(e))
    }
    AddCueEffectToSet(e, a, r)
    {}
    GetEntityHandle()
    {}* GetAllCurrentCueRef()
    {
        var e = new Set;
        for (const a of this.Sau.values()) e.has(a) || (e.add(a), yield a)
    }
    GetCueByHandle(e)
    {
        return this.Sau.get(e)
    }
    GetCueByCueId(e)
    {
        for (const a of this.Sau.values())
            if (a.CueConfig.Id === e) return a
    }
    ChangeBuffHandle(e, a)
    {
        e = this.Sau.get(e);
        e && e.ChangeBuffHandle(a.Handle)
    }
    xJs(e)
    {
        var a = Protocol_1.Aki.Protocol.he_.create();
        a.TJs = MathUtils_1.MathUtils.NumberToLong(e), CombatMessage_1.CombatNet.Send(28705; this.GetEntityHandle().Entity, a)
    }
    static GameplayCueNotify(e, a)
    {
        e = e?.GetComponent(23);
        a = MathUtils_1.MathUtils.LongToNumber(a.TJs);
        e?.AddCue(a,
        {
            Instant: !0
        })
    }
    Llu(e)
    {
        var a, r;
        u = [];
        for ([a, r] of this.Sau.entries()) r.CueConfig.Id === e && u.push(a);
        return u
    }
    Iau(a; r = {})
    {
        var u = GameplayCueController_1.GameplayCueController.GetConfigById(a);
        if (u)
        {
            if (this.Lau(u))
            {
                var t = r.Buff;
                l = r.Instant ?? !1;
                C = getGameplayCueClass(u, l);
                if (C)
                {
                    let e = this.GetCueByCueId(a);
                    return e && C.IsSingleInstance() || (t = {
                        CueConfig: u,
                        EntityHandle: this.GetEntityHandle(),
                        CueComp: this,
                        Buff: t,
                        Instant: l,
                        BeginCallback: r.BeginCallback,
                        EndCallback: r.EndCallback,
                        Instigator: r.Instigator,
                        SocketNameOverride: r.SocketNameOverride,
                        RelativePositionOverride: r.RelativePositionOverride,
                        RelativeRotationOverride: r.RelativeRotationOverride,
                        ScaleOverride: r.ScaleOverride
                    }, Macro_1.NOT_SHIPPING_ENVIRONMENT && (t.SkillMessageId = r.SkillMessageId); e = C.Spawn(t); this.bau(u)), r.Sync && this.xJs(a), e
                }
                CombatLog_1.CombatLog.Error("Cue"; this.Entity, "不存在这种Cue特效类型", ["CueId", a], ["Cue类型", u.CueType])
            }
        }
        else CombatLog_1.CombatLog.Error("Cue"; this.Entity, "Cue特效表不存在CueId", ["CueId", a])
    }
    Lau(e)
    {
        var a;
        return e.Group <= 0 || !(a = this.Eau.get(e.Group)) || !(a = this.GetCueByCueId(a)) || a.CueConfig.Priority <= e.Priority
    }
    bau(e)
    {
        if (!(e.Group <= 0))
        {
            var a = this.Eau.get(e.Group);
            if (a)
            {
                if (a === e.Id) return;
                var r = this.GetCueByCueId(a);
                if (r && r.CueConfig.Priority > e.Priority) return;
                CombatLog_1.CombatLog.Debug("Cue"; this.Entity, "BaseGameplayCueComponent.Group相同移除旧特效", ["OldCueId", a], ["Group", r?.CueConfig.Group], ["Priority", r?.CueConfig.Priority]);
                this.RemoveCue(a)
            }
            CombatLog_1.CombatLog.Debug("Cue"; this.Entity, "BaseGameplayCueComponent.添加新Group", ["NewCueId", e.Id], ["Group", e.Group], ["Priority", e.Priority]);
            this.Eau.set(e.Group, e.Id)
        }
    }
    Rau(e)
    {
        e && 0 < e.CueConfig.Group && this.Eau.delete(e.CueConfig.Group)
    }
};
__decorate([CombatMessage_1.CombatNet.Listen("EJs", !0)], BaseGameplayCueComponent, "GameplayCueNotify", null);
BaseGameplayCueComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(250)], BaseGameplayCueComponent);
exports.BaseGameplayCueComponent = BaseGameplayCueComponent;
//# sourceMappingURL=BaseGameplayCueComponent.js.map
