"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckTargetAttribute = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ICondition_1 = require("../../../UniverseEditor/Interface/ICondition"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    HonamiStoryUtil_1 = require("../../Module/HonamiStory/HonamiStoryUtil"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckTargetAttribute extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, r) {
        e = e.Option;
        return e.Type === ICondition_1.ETargetType.Player && this.iLe(e)
    }
    iLe(e) {
        switch (e.Option) {
            case ICondition_1.EPlayerCheckType.AnyRole:
                return this.oLe(ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(), e.AttributeTypes);
            case ICondition_1.EPlayerCheckType.Team:
                return this.Tnm(e.AttributeTypes);
            default:
                return !1
        }
    }
    oLe(e, r) {
        let t = !1;
        for (const o of e) {
            let e = !0;
            for (const i of r)
                if (i.Type === ICondition_1.EPlayerAttributeType.Health ? e &&= this.rLe(o, i) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("LevelCondition", 93, "检测目标战斗属性 队伍任意角色属性检查", ["不支持的属性类型", i
                        .Type
                    ]), !e) break;
            if (t ||= e) return !0
        }
        return t
    }
    Tnm(e) {
        let r = !0;
        for (const t of e)
            if (t.Type === ICondition_1.EPlayerAttributeType.StabilityPoint ? r &&= this.rLm(t) : (Log_1.Log
                    .CheckError() && Log_1.Log.Error("LevelCondition", 93, "检测目标战斗属性 队伍属性检查", ["不支持的属性类型", t
                        .Type
                    ]), r = !1), !r) return !1;
        return !0
    }
    rLe(e, r) {
        var t, e = e.Entity?.GetComponent(186);
        return !!e && (t = e.GetCurrentValue(Protocol_1.Aki.Protocol.Vks.Proto_Life), e = e.GetCurrentValue(
            Protocol_1.Aki.Protocol.Vks.l5n), this.Rnm(r.Compare, t / e * 100, r.Value))
    }
    bnm(e, r, t) {
        r = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetValue(r);
        return this.Rnm(e.Compare, r, t ?? e.Value)
    }
    rLm(e) {
        var r = e;
        let t = !0;
        return r.ValueGroup && 0 < r.ValueGroup ? (r = HonamiStoryUtil_1.HonamiStoryUtil
            .GetSteadyConsumeByCostGroup(r.ValueGroup), t &&= this.bnm(e, 13, r)) : t &&= this.bnm(e, 13), t
    }
    Rnm(e, r, t) {
        switch (e) {
            case "Eq":
                return r === t;
            case "Ne":
                return r !== t;
            case "Ge":
                return t <= r;
            case "Gt":
                return t < r;
            case "Le":
                return r <= t;
            case "Lt":
                return r < t;
            default:
                return !1
        }
    }
}
exports.LevelConditionCheckTargetAttribute = LevelConditionCheckTargetAttribute;
//# sourceMappingURL=LevelConditionCheckTargetAttribute.js.map
