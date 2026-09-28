"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterExploreModel = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
ModelBase_1 = require("../../../../../../../Core/Framework/ModelBase");
Global_1 = require("../../../../../../Global");
CompositeExploreSkillSession_1 = require("./CompositeExploreSkillSession");
MotorcycleHookDetectRestriction_1 = require("./MotorcycleHookDetectRestriction");
class CharacterExploreModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.qWC = void 0;
        this.MotorcycleHookDetectRestriction = new MotorcycleHookDetectRestriction_1.MotorcycleHookDetectRestriction(() => this.C0y());
        this.CompositeExploreSkillSession = new CompositeExploreSkillSession_1.CompositeExploreSkillSession;
        this.AutoResetSkillFinishedInternal = !0;
        this.FAc = new Array(5).fill(0);
        this.NAc = 1001;
        this.VAc = 0
    }
    GetActiveExploreComponent()
    {
        if (this.qWC?.Valid) return this.qWC;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[CharacterExploreModel] 当前没有激活的探索组件", ["Valid";
this.qWC?.Valid])
    }
    RegisterExploreComponent(e)
    {
        this.qWC?.Valid && Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[CharacterExploreModel] RegisterExploreComponent", ["OldComponentEntityId";
this.qWC?.Entity.Id]);
        this.qWC = e
    }
    C0y()
    {
        var e = (Global_1.Global.BaseCharacter?.CharacterActorComponent)?.Entity.CheckGetComponent(250);
        return "Motorcycle" === e?.VehicleType && (e = e.VehicleEntity?.GetComponent(62))?.Valid ? e : void 0
    }
    get AutoResetSkillFinished()
    {
        return this.AutoResetSkillFinishedInternal
    }
    set AutoResetSkillFinished(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[CharacterExploreModel] AutoResetSkillFinished Changed", ["OldValue";
this.AutoResetSkillFinishedInternal], ["NewValue", e]);
        this.AutoResetSkillFinishedInternal = e
    }
    get IsPlayerDrivingMotorcycle()
    {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !!e && !!(e = e.Entity.CheckGetComponent(250)) && "Motorcycle" === e.VehicleType
    }
    jAc(e)
    {
        if (void 0 !== e) this.VAc = 0 === e ? this.NAc : e;
        else
        {
            let t = this.NAc;
            for (let e = 4; 0 <= e; e--)
                if (0 !== this.FAc[e])
                {
                    t = this.FAc[e];
                    this.VAc = t;
                    break
                } this.VAc = t
        }
    }
    HAc(e, t, o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[CharacterExploreModel] DoSetExploreSkillId", ["SkillId", e], ["Layer", t], ["Reason", o], ["DefaultExploreSkillId";
this.NAc], ["ExploreSkillIdLayerData";
this.FAc])
    }
    SetDefaultExploreSkillId(e)
    {
        this.NAc = e;
        this.$Ac(e, 0, "SetDefaultExploreSkillId")
    }
    GetTopLayerExplodeSkillId()
    {
        return this.VAc
    }
    $Ac(e, t, o)
    {
        if (this.FAc[t] = e, 0 !== t) this.HAc(e, t, o);
        this.jAc();
        else
        {
            for (let e = 4; 0 < e; e--) this.FAc[e] = 0;
            this.HAc(e, t, o);
            this.jAc(e)
        }
    }
    SetExploreSkillId(e, t, o)
    {
        this.$Ac(e, t, o)
    }
    ResetExplodeSkillId(e, t)
    {
        this.$Ac(0, e, t)
    }
    ExistAutoLayerSkill()
    {
        return 0 !== this.FAc[4]
    }
    CheckNeedChangeSkill(e, t)
    {
        if (this.FAc[t] === e || this.VAc === e) return !1;
        for (let e = t + 1; e < 5; e++)
            if (0 !== this.FAc[e]) return !1;
        return !0
    }
}
exports.CharacterExploreModel = CharacterExploreModel;
//# sourceMappingURL=CharacterExploreModel.js.map
