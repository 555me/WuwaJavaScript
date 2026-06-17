"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MonsterNpcAttackHeadStateData = void 0;
const CharacterAttributeTypes_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
HeadStateData_1 = require("./HeadStateData");
class MonsterNpcAttackHeadStateData extends HeadStateData_1.HeadStateData
{

    constructor()
    {

        super(...arguments);
        this.mpd = void 0;
        this.fpd = void 0;
        this.gpd = void 0;
        this.Cpd = void 0;
        this.ppd = void 0;
        this.vpd = void 0;
        this.ypd = void 0;
        this.Spd = void 0;
        this.Mpd = void 0;
        this.Epd = void 0;
        this.Ipd = void 0;
        this.Tpd = void 0;
        this.bpd = void 0;
        this.JCd = (t, i, s) =>
        {

            this.ypd && this.ypd(t, i, s)
        };
        this.epd = (t, i) =>
        {

            this.Spd && this.Spd(t, i)
        };
        this.ipd = (t, i) =>
        {

            this.Mpd && this.Mpd(t, i)
        };
        this.opd = (t, i) =>
        {

            this.Epd && this.Epd(t, i)
        };
        this.spd = (t, i) =>
        {

            this.Ipd && this.Ipd(t, i)
        };
        this.hpd = (t, i) =>
        {

            this.Tpd && this.Tpd(t, i)
        };
        this._pd = (t, i) =>
        {

            this.bpd && this.bpd(t, i)
        }
    }
    UnBindAllCallback()
    {

        super.UnBindAllCallback();
        this.ypd = void 0;
        this.Spd = void 0;
        this.Mpd = void 0;
        this.Epd = void 0;
        this.Ipd = void 0;
        this.Tpd = void 0;
        this.bpd = void 0
    }
    AddEntityEvents()
    {

        super.AddEntityEvents();
        var t = this.Entity?.GetComponent(185);
        t = (t?.Valid && (t.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy4; this.JCd, "SpecialEnergy4.MonsterNpcAttackHeadState"), t.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy4Max; this.JCd, "SpecialEnergy4Max.HeadState")); this.Entity?.GetComponent(220));
        t?.Valid && (this.mpd = t.ListenForTagAddOrRemove(792676641; this.epd); this.fpd = t.ListenForTagAddOrRemove(-325960901; this.ipd); this.gpd = t.ListenForTagAddOrRemove(314261857; this.opd); this.Cpd = t.ListenForTagAddOrRemove(1921770646; this.spd); this.ppd = t.ListenForTagAddOrRemove(897633166; this.hpd); this.vpd = t.ListenForTagAddOrRemove(-1737347985; this._pd))
    }
    RemoveEntityEvents()
    {

        super.RemoveEntityEvents();
        var t = this.Entity?.GetComponent(185);
        t?.Valid && (t.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy4; this.JCd), t.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy4Max; this.JCd));
        this.fpd?.EndTask();
        this.fpd = void 0;
        this.mpd?.EndTask();
        this.mpd = void 0;
        this.gpd?.EndTask();
        this.gpd = void 0;
        this.Cpd?.EndTask();
        this.Cpd = void 0;
        this.ppd?.EndTask();
        this.ppd = void 0;
        this.vpd?.EndTask();
        this.vpd = void 0
    }
    BindOnSpecialEnergy4Changed(t)
    {

        this.ypd = t
    }
    BindOnSlowChargeStateChanged(t)
    {

        this.Spd = t
    }
    BindOnFastChargeStateChanged(t)
    {

        this.Mpd = t
    }
    BindOnAttackReadyStateChanged(t)
    {

        this.Epd = t
    }
    BindOnAttackBeginStateChanged(t)
    {

        this.Ipd = t
    }
    BindOnAttackEndStateChanged(t)
    {

        this.Tpd = t
    }
    BindOnAttackBrokenStateChanged(t)
    {

        this.bpd = t
    }
}
exports.MonsterNpcAttackHeadStateData = MonsterNpcAttackHeadStateData;
//# sourceMappingURL=MonsterNpcAttackHeadStateData.js.map
