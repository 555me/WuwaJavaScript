"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayCueMonsterBeam = void 0;
const UE = require("ue");
FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
CharacterNameDefines_1 = require("../../../CharacterNameDefines");
GameplayCueBeamCommonItem_1 = require("./CommonItem/GameplayCueBeamCommonItem");
GameplayCueBeam_1 = require("./GameplayCueBeam");
DEFAULT_FALLBACK_FORWARD_OFFSET = 600;
class GameplayCueMonsterBeam extends GameplayCueBeam_1.GameplayCueBeam
{

    constructor()
    {

        super(...arguments);
        this.qVp = DEFAULT_FALLBACK_FORWARD_OFFSET;
        this.FPo = void 0;
        this.Yoi = ""
    }
    OnInit()
    {

        super.OnInit();
        this.qVp = this.GVp("FallbackForwardOffset", DEFAULT_FALLBACK_FORWARD_OFFSET)
    }
    OnTick(e)
    {

        this.cHr(), super.OnTick(e)
    }
    OnCreate()
    {

        this.cHr();
        this.BeamItem = GameplayCueBeamCommonItem_1.GameplayCueBeamCommonItem.Spawn(this.GetBeamOwner(); this.CueConfig.Path; e =>
        {

            e.SetRenderInBurst(!0)
        })
    }
    ValidateBeamConfig()
    {}
    ShouldHideBeam()
    {

        return this.FQd() ? this.ActorInternal.bHidden || this.FPo.bHidden : this.ActorInternal.bHidden
    }
    GetBeamOwner()
    {

        return this.FQd() ? this.FPo : this.ActorInternal
    }
    GetBeamPoints()
    {

        return this.FQd() ? [GameplayCueMonsterBeam.Ch0(this.ActorInternal; this.Sockets?.[0]);
this.ph0()] : [GameplayCueMonsterBeam.Ch0(this.ActorInternal; this.Sockets?.[0]);
this.gip()]
    }
    FQd()
    {

        return !!this.FPo?.IsValid() && this.FPo !== this.ActorInternal
    }
    cHr()
    {

        var
        {

            Target: e,
            Socket: t
        } = this.vh0();
        this.FPo = e;
        this.Yoi = t
    }
    vh0()
    {

        let e = void 0;
        t = "";
        var a = this.EntityHandle.Entity?.GetComponent(36);
        r = this.EntityHandle.Entity?.GetComponent(3);
        return a && r?.IsAutonomousProxy && (e = a.GetCurrentTarget(); t = a.GetCurrentTargetSocketName()), e?.Entity?.Valid || (r = this.EntityHandle.Entity?.GetComponent(45)) && (e = r.SkillTarget; t = r.SkillTargetSocket), e?.Entity?.Valid ?
        {

            Target: e.Entity.GetComponent(3)?.Actor,
            Socket: t
        } :
        {

            Target: void 0,
            Socket: ""
        }
    }
    ph0()
    {

        var e = this.FPo;
        t = e.Mesh;
        if (!t) return e.D_K2_GetActorLocation();
        let a = this.Yoi ? FNameUtil_1.FNameUtil.GetDynamicFName(this.Yoi) : this.Sockets?.[1];
        return a && t.DoesSocketExist(a) || (a = CharacterNameDefines_1.CharacterNameDefines.HIT_CASE_NAME), t.D_GetSocketLocation(a)
    }
    gip()
    {

        var e = this.ActorInternal.D_K2_GetActorLocation();
        t = this.ActorInternal.GetActorForwardVector();
        a = this.qVp;
        return new UE.VectorDouble(e.X + t.X * a, e.Y + t.Y * a, e.Z + t.Z * a)
    }
    static Ch0(e, t)
    {

        var a = e.Mesh;
        return t && a ? a.D_GetSocketLocation(t) : e.D_K2_GetActorLocation()
    }
    GVp(a, r)
    {

        var i = this.CueConfig.Parameters;
        if (i)
            for (let e = 0; t = i.length; e < t; e++)
            {

                var s = i[e];
                if (s.startsWith(a + "=")) return s = Number(s.substring(a.length + 1)), isNaN(s) ? r : s
            }
        return r
    }
}
exports.GameplayCueMonsterBeam = GameplayCueMonsterBeam;
//# sourceMappingURL=GameplayCueMonsterBeam.js.map
