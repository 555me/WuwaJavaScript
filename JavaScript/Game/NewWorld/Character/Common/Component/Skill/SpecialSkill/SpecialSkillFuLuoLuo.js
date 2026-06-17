"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillFuLuoLuo = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil"),
    CharacterAttributeTypes_1 = require("../../Abilities/CharacterAttributeTypes"),
    SpecialSkillBase_1 = require("./SpecialSkillBase"),
    SPECIAL_ENERGY_COUNT = 6,
    SPECIAL_SKILL_ID = 1608301,
    DISTANCE_XY = 3e3,
    DISTANCE_Z = 1500,
    DISTANCE_Z_DELTA = 200,
    RESET_SKILL = 1608942;
class SpecialSkillFuLuoLuo extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.Jh = void 0, this.Gin = void 0, this.pKu = !1, this.$te = void 0, this.Xte =
            void 0, this.n$t = void 0, this.ewu = [], this.Lz = Vector_1.Vector.Create(), this.aO1 = !1, this
            ._yo = (t, e, i) => {
                0 === e && 0 !== this.ewu.length && (this.ewu.length = 0, Log_1.Log.CheckDebug()) && Log_1.Log
                    .Debug("Battle", 17, "SpecialSkillFuLuoLuo 弗洛洛特殊能量被清空")
            }, this.Qin = (t, e, i) => {
                this.RefreshStarScarMaterial()
            }, this.Zre = (t, e) => {
                SPECIAL_SKILL_ID === e && this.QQu(!0)
            }, this.ene = (t, e) => {
                SPECIAL_SKILL_ID === e && this.QQu(!1)
            }, this.lF1 = (t, e) => {
                t !== e && this._F1(t)
            }, this.uF1 = (t, e) => {
                t !== e && this._F1(t)
            }
    }
    OnStart() {
        this.Jh = this.SpecialSkillComponent.Entity, this.$te = this.Jh.GetComponent(186), this.Xte = this.Jh
            .GetComponent(209), this.n$t = this.Jh.CheckGetComponent(3);
        this.Jh.GetComponent(102)
            ?.SetEnableRefreshStarScarByEnergy(!1);
        var t = this.Jh.GetComponent(0);
        this.aO1 = ModelManager_1.ModelManager.CreatureModel.GetPlayerId() === t.GetPlayerId(), this.fwu(), this
            .RefreshStarScarMaterial(), this.aO1 ? (EventSystem_1.EventSystem.AddWithTarget(this.Jh,
                EventDefine_1.EEventName.CharUseSkill, this.Zre), EventSystem_1.EventSystem.AddWithTarget(
                this.Jh, EventDefine_1.EEventName.OnSkillEnd, this.ene), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnBeforeChangeRole, this.lF1), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnBeforeUpdateSceneTeam, this.uF1), this.$te && (this.$te
                .AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1, this._yo), this
                .$te?.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2, this.Qin))) :
            this.$te && this.$te?.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2, this
                .Qin)
    }
    OnEnd() {
        this.aO1 ? (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBeforeChangeRole, this.lF1),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBeforeUpdateSceneTeam, this.uF1),
                this.Jh && (EventSystem_1.EventSystem.RemoveWithTarget(this.Jh, EventDefine_1.EEventName
                    .CharUseSkill, this.Zre), EventSystem_1.EventSystem.RemoveWithTarget(this.Jh,
                    EventDefine_1.EEventName.OnSkillEnd, this.ene), this.Jh = void 0), this.$te && (this.$te
                    .RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1, this._yo), this
                    .$te.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2, this.Qin))
                ) : this.$te && this.$te.RemoveListener(CharacterAttributeTypes_1.EAttributeId
                .Proto_SpecialEnergy2, this.Qin)
    }
    fwu() {
        this.ewu.length = 0;
        var e = this.$te?.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1) ?? 0;
        for (let t = 0; t < SPECIAL_ENERGY_COUNT; t++) {
            var i = 2 * (SPECIAL_ENERGY_COUNT - t - 1),
                i = (e & 3 << i) >> i;
            0 < i && this.ewu.push(i)
        }
    }
    GetSpecialEnergyType(t) {
        return this.ewu[t] ?? 0
    }
    AddSpecialEnergy(t) {
        if (this.ewu.length < SPECIAL_ENERGY_COUNT) this.ewu.push(t), this.gwu();
        else if (!this.Xte?.HasTag(-686337478)) {
            let e = !1;
            for (let t = 0; t < SPECIAL_ENERGY_COUNT; t++) e || 3 !== this.ewu[t] && (e = !0), e && t !==
                SPECIAL_ENERGY_COUNT - 1 && (this.ewu[t] = this.ewu[t + 1]);
            e && (this.ewu[SPECIAL_ENERGY_COUNT - 1] = t, this.$te) && (t = this.$te.GetBaseValue(
                        CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1), this.gwu(), t === this.$te
                    .GetBaseValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1)) && EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.FuLuoLuoAddDuplicatedEnergy, this.Jh?.Id ?? 0)
        }
    }
    RemoveSpecialEnergy() {
        this.ewu.length <= 0 || (this.ewu.shift(), this.gwu())
    }
    gwu() {
        let t = 0;
        for (const e of this.ewu) t = (t <<= 2) + e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "SpecialSkillFuLuoLuo", ["弗洛洛特殊能量", this.ewu], [
            "", t
        ]), this.$te?.SetBaseValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1, t)
    }
    OnTick(t) {
        var e, i, s;
        this.pKu && this.Gin && this.Jh && (e = this.Jh.GetComponent(1)
            .ActorLocationProxy, s = (i = this.Gin.GetComponent(1))
            .ActorLocationProxy, Vector_1.Vector.DistSquaredXY(e, s) > DISTANCE_XY * DISTANCE_XY && (s
                .Subtraction(e, this.Lz), this.Lz.Normalize(), this.Lz.MultiplyEqual(DISTANCE_XY), this.Lz
                .AdditionEqual(e), i?.SetActorLocation(this.Lz.ToUeVector(), "弗洛洛大招移动范围限制", !1)), Math.abs(e
                .Z - s.Z) > DISTANCE_Z) && (this.Lz.X = e.X, this.Lz.Y = e.Y, this.Lz.Z = e.Z -
            DISTANCE_Z_DELTA, i?.SetActorLocation(this.Lz.ToUeVector(), "弗洛洛大招Z超范围", !1), this.Gin
            .GetComponent(45)
            ?.BeginSkill(RESET_SKILL))
    }
    QQu(t) {
        var e = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.Jh, Protocol_1.Aki.Protocol.Summon.x3s
                .Proto_ESummonTypeConcomitantCustom, 2)
            ?.Entity;
        e ? (((this.Gin = e)
                ?.GetComponent(192))
            ?.SetWalkOffLedgeRecord(!t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 35,
                "弗洛洛大招边缘保护", ["开关", t]), this.pKu = t) : this.Gin = void 0
    }
    RefreshStarScarMaterial() {
        var t, e;
        this.$te && (t = this.$te.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2),
            e = this.$te.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max),
            this.n$t?.Actor?.CharRenderingComponent.SetStarScarEnergy(t / e))
    }
    _F1(t) {
        this.pKu && t?.Entity === this.Jh && this.Jh?.GetComponent(103)
            ?.DisableRoleWithoutEffect()
    }
}
exports.SpecialSkillFuLuoLuo = SpecialSkillFuLuoLuo;
//# sourceMappingURL=SpecialSkillFuLuoLuo.js.map
