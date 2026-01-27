"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterExploreModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    Global_1 = require("../../../../Global");
class CharacterExploreModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.iZf = new Set, this.AutoResetSkillFinishedInternal = !0, this.FAc = new Array(3).fill(0), this.NAc = 1001, this.VAc = 0
    }
    GetActiveExploreComponent() {
        if (0 === this.iZf.size) Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[CharacterExploreModel] 当前没有激活的探索组件");
        else {
            1 < this.iZf.size && Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[CharacterExploreModel] 同时存在多个激活的探索组件,", ["数量", this.iZf.size]);
            for (const e of this.iZf)
                if (e.Valid) return e
        }
    }
    RegisterExploreComponent(e) {
        this.iZf.add(e)
    }
    UnregisterExploreComponent(e) {
        e.Valid || Log_1.Log.CheckError() && Log_1.Log.Error("Character", 79, "[CharacterExploreModel] 注销探索组件时组件已失效", ["EntityId", e.Entity.Id]), this.iZf.delete(e)
    }
    get AutoResetSkillFinished() {
        return this.AutoResetSkillFinishedInternal
    }
    set AutoResetSkillFinished(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[CharacterExploreModel] AutoResetSkillFinished Changed", ["OldValue", this.AutoResetSkillFinishedInternal], ["NewValue", e]), this.AutoResetSkillFinishedInternal = e
    }
    get IsPlayerDrivingMotorcycle() {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !!e && !!(e = e.Entity.CheckGetComponent(242)) && "Motorcycle" === e.VehicleType
    }
    jAc(e) {
        if (void 0 !== e) this.VAc = 0 === e ? this.NAc : e;
        else {
            let t = this.NAc;
            for (let e = 2; 0 <= e; e--)
                if (0 !== this.FAc[e]) {
                    t = this.FAc[e], this.VAc = t;
                    break
                } this.VAc = t
        }
    }
    HAc(e, t, r) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79, "[CharacterExploreModel] DoSetExploreSkillId", ["SkillId", e], ["Layer", t], ["Reason", r], ["DefaultExploreSkillId", this.NAc], ["ExploreSkillIdLayerData", this.FAc])
    }
    SetDefaultExploreSkillId(e) {
        this.NAc = e, this.$Ac(e, 0, "SetDefaultExploreSkillId")
    }
    GetTopLayerExplodeSkillId() {
        return this.VAc
    }
    $Ac(e, t, r) {
        if (this.FAc[t] = e, 0 !== t) this.HAc(e, t, r), this.jAc();
        else {
            for (let e = 2; 0 < e; e--) this.FAc[e] = 0;
            this.HAc(e, t, r), this.jAc(e)
        }
    }
    SetExploreSkillId(e, t, r) {
        this.$Ac(e, t, r)
    }
    ResetExplodeSkillId(e, t) {
        this.$Ac(0, e, t)
    }
    ExistAutoLayerSkill() {
        return 0 !== this.FAc[2]
    }
    CheckNeedChangeSkill(e, t) {
        if (this.FAc[t] === e || this.VAc === e) return !1;
        for (let e = t + 1; e < 3; e++)
            if (0 !== this.FAc[e]) return !1;
        return !0
    }
}
exports.CharacterExploreModel = CharacterExploreModel;
//# sourceMappingURL=CharacterExploreModel.js.map