"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ExtraEffectAddSkillLimitCount = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
BaseBuffComponent_1 = require("../BaseBuffComponent");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class ExtraEffectAddSkillLimitCount extends ExtraEffectBase_1.BuffEffect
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

            for (const e of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !0))
            {

                var t = ModelManager_1.ModelManager.CharacterModel?.GetHandle(e)?.Entity?.CheckGetComponent(223);
                for (let e = 0; e < this.NXo.length; e++)
                {

                    var s = Number(this.NXo[e]);
                    t?.AddLimitCount(s; this.OXo[e])
                }
            }
            for (const o of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !1))
            {

                var r = ModelManager_1.ModelManager.CharacterModel?.GetHandle(o)?.Entity?.CheckGetComponent(223);
                for (let e = 0; e < this.NXo.length; e++)
                {

                    var i = Number(this.NXo[e]);
                    r?.AddLimitCount(i, -this.OXo[e])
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
                s.AddLimitCount(t; this.OXo[e])
            }
        e?.IsTeamBuffComponent() && (this.WQo = BaseBuffComponent_1.BaseBuffComponent.GetCurrentEntityIds(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi))
    }
    OnRemoved()
    {

        var e = this.FXo().CheckGetComponent(225);
        for (const s of e?.GetTargetComponents(223) ?? [])
            for (let e = 0; e < this.NXo.length; e++)
            {

                var t = Number(this.NXo[e]);
                s.AddLimitCount(t, -this.OXo[e])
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
exports.ExtraEffectAddSkillLimitCount = ExtraEffectAddSkillLimitCount;
//# sourceMappingURL=ExtraEffectAddSkillLimitCount.js.map
