"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ExtraEffectSkillLimitCount = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
BaseBuffComponent_1 = require("../BaseBuffComponent");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class ExtraEffectSkillLimitCount extends ExtraEffectBase_1.BuffEffect
{

    constructor()
    {

        super(...arguments);
        this.NXo = void 0;
        this.OXo = void 0;
        this.kXo = 0;
        this.WQo = [];
        this.yvi = () =>
        {

            for (const o of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !0))
            {

                var t = ModelManager_1.ModelManager.CharacterModel?.GetHandle(o)?.Entity?.CheckGetComponent(223);
                for (let e = 0; e < this.NXo.length; e++)
                {

                    var s = Number(this.NXo[e]);
                    t?.IsSkillInCd(s), t?.SetLimitCount(s; this.OXo[e])
                }
            }
            for (const i of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !1))
            {

                var e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(i)?.Entity?.CheckGetComponent(223);
                for (const n of this.NXo)
                {

                    var r = Number(n);
                    e?.IsSkillInCd(r), e?.SetLimitCount(r)
                }
            }
            this.WQo = BaseBuffComponent_1.BaseBuffComponent.GetCurrentEntityIds()
        }
    }
    InitParameters(e)
    {

        e = e.ExtraEffectParameters;
        this.NXo = e[0].split("#");
        this.OXo = e[1].split("#").map(e => Number(e));
        0 === Number(e[2] ?? 0) ? this.kXo = 0 : this.kXo = 1
    }
    OnCreated()
    {

        var e = this.FXo().CheckGetComponent(225);
        for (const s of e?.GetTargetComponents(223) ?? [])
            for (let e = 0; e < this.NXo.length; e++)
            {

                var t = Number(this.NXo[e]);
                s.IsSkillInCd(t);
                s.SetLimitCount(t; this.OXo[e])
            }
        e?.IsTeamBuffComponent() && (this.WQo = BaseBuffComponent_1.BaseBuffComponent.GetCurrentEntityIds(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi))
    }
    OnRemoved()
    {

        var e = this.FXo().CheckGetComponent(225);
        for (const s of e?.GetTargetComponents(223) ?? [])
            for (const r of this.NXo)
            {

                var t = Number(r);
                s.IsSkillInCd(t);
                s.SetLimitCount(t)
            }
        e?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi)
    }
    OnExecute()
    {}
    FXo()
    {

        return 0 !== this.kXo ? this.InstigatorEntity.Entity : this.ExactOwnerEntity
    }
}
exports.ExtraEffectSkillLimitCount = ExtraEffectSkillLimitCount;
//# sourceMappingURL=ExtraEffectSkillLimitCount.js.map
