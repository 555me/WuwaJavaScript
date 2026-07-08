"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterExploreModel = exports.compositeExploreSkillConfigs = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
Global_1 = require("../../../../Global");
InputDefine_1 = require("./Input/InputLayerFunction/InputDefine");
COMPOSITE_SESSION_TIMEOUT_MS = 5e3;
exports.compositeExploreSkillConfigs = new Map([[InputDefine_1.SKILL_ID_MOTORCYCLE_KITE_HOOK,
{
    Name: "MotorcycleKiteHook",
    EntrySkillId: InputDefine_1.SKILL_ID_MOTORCYCLE_KITE_HOOK,
    ExitSkillId: InputDefine_1.SKILL_ID_XA_KITE
}]]);
class CharacterExploreModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.qWC = void 0;
        this.ActiveCompositeSession = void 0;
        this.AutoResetSkillFinishedInternal = !0;
        this.FAc = new Array(4).fill(0);
        this.NAc = 1001;
        this.VAc = 0
    }
    IsCompositeSessionExpired()
    {
        return !!this.ActiveCompositeSession && Time_1.Time.Now - this.ActiveCompositeSession.CreatedTime >= COMPOSITE_SESSION_TIMEOUT_MS
    }
    TryCleanStaleCompositeSession(e, t, i)
    {
        var r, o;
        l = this.ActiveCompositeSession;
        return !(!l || (r = this.IsCompositeSessionExpired(); o = e !== l.Config.EntrySkillId && e !== l.Config.ExitSkillId, !r && !o) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn(t, 79, "复合探索技能会话被容错清除: " + i, ["SkillId", e], ["CompositeName", l.Config.Name], ["Expired", r], ["UnrelatedSkill", o], ["SessionAge", Time_1.Time.Now - l.CreatedTime]); this.ActiveCompositeSession = void 0))
    }
    GetActiveExploreComponent()
    {
        if (this.qWC?.Valid) return this.qWC;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[CharacterExploreModel] 当前没有激活的探索组件", ["Valid";
this.qWC?.Valid])
    }
    RegisterExploreComponent(e)
    {
        this.qWC?.Valid && Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[CharacterExploreModel] RegisterExploreComponent", ["OldComponentEntityId";
this.qWC?.Entity.Id]);
        this.qWC = e
    }
    get AutoResetSkillFinished()
    {
        return this.AutoResetSkillFinishedInternal
    }
    set AutoResetSkillFinished(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[CharacterExploreModel] AutoResetSkillFinished Changed", ["OldValue";
this.AutoResetSkillFinishedInternal], ["NewValue", e]);
        this.AutoResetSkillFinishedInternal = e
    }
    get IsPlayerDrivingMotorcycle()
    {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !!e && !!(e = e.Entity.CheckGetComponent(247)) && "Motorcycle" === e.VehicleType
    }
    jAc(e)
    {
        if (void 0 !== e) this.VAc = 0 === e ? this.NAc : e;
        else
        {
            let t = this.NAc;
            for (let e = 3; 0 <= e; e--)
                if (0 !== this.FAc[e])
                {
                    t = this.FAc[e];
                    this.VAc = t;
                    break
                } this.VAc = t
        }
    }
    HAc(e, t, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[CharacterExploreModel] DoSetExploreSkillId", ["SkillId", e], ["Layer", t], ["Reason", i], ["DefaultExploreSkillId";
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
    $Ac(e, t, i)
    {
        if (this.FAc[t] = e, 0 !== t) this.HAc(e, t, i);
        this.jAc();
        else
        {
            for (let e = 3; 0 < e; e--) this.FAc[e] = 0;
            this.HAc(e, t, i);
            this.jAc(e)
        }
    }
    SetExploreSkillId(e, t, i)
    {
        this.$Ac(e, t, i)
    }
    ResetExplodeSkillId(e, t)
    {
        this.$Ac(0, e, t)
    }
    ExistAutoLayerSkill()
    {
        return 0 !== this.FAc[3]
    }
    CheckNeedChangeSkill(e, t)
    {
        if (this.FAc[t] === e || this.VAc === e) return !1;
        for (let e = t + 1; e < 4; e++)
            if (0 !== this.FAc[e]) return !1;
        return !0
    }
}
exports.CharacterExploreModel = CharacterExploreModel;
//# sourceMappingURL=CharacterExploreModel.js.map
