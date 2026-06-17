"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationAttributeController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    FormationPropertyAll_1 = require("../../../Core/Define/ConfigQuery/FormationPropertyAll"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
class FormationAttributeController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.ConfigList = FormationPropertyAll_1.configFormationPropertyAll.GetConfigList(), Net_1.Net
            .Register(18896, FormationAttributeController.FormationAttrNotify), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnChangeRole, this.xie), !0
    }
    static OnTick(t) {
        if (this.ConfigList)
            for (const e of this.ConfigList.values()) this.OBe(e.Id)
    }
    static OnClear() {
        return this.kBe(), this.PauseLocks.clear(), this.PauseRateLocks.clear(), Net_1.Net.UnRegister(18896), !0
    }
    static OnFormationAttrChanged(t) {
        var e, r, i = this.Model?.GetData(t);
        i && (e = Protocol_1.Aki.Protocol.t1s.create(), r = Protocol_1.Aki.Protocol.q4s.create(), e.M6n = [r], e
            .S6n = i.Timestamp, r.E6n = t, r.y6n = i.Value, r.I6n = i.Max, r.T6n = i.BaseMax, r.L6n = i
            .Speed, Net_1.Net.Call(27079, e, () => {}), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle",
            19, "发送队伍属性变化push", ["clientTime", i.Timestamp], ["data", JSON.stringify(r)])
    }
    static SetValue(t, e) {
        var r;
        this.WBe(t) && (r = this.GetValue(t), this.Model.SetValue(t, e), this.OBe(t), this.GetValue(t) !== r) &&
            this.OnFormationAttrChanged(t)
    }
    static AddValue(t, e) {
        this.WBe(t) && this.SetValue(t, this.Model.GetValue(t) + e)
    }
    static GetValue(t) {
        var e = this.KBe.get(t);
        return void 0 !== e ? e : this.Model.GetValue(t)
    }
    static GetMax(t) {
        return this.Model.GetMax(t)
    }
    static AddMaxModifier(t, e, r, i) {
        let o = this.MaxModifiers.get(e);
        o || this.MaxModifiers.set(e, o = new Map), o.set(t, {
            Percent: r,
            Offset: i
        }), this.RefreshMax(e)
    }
    static RemoveMaxModifier(t, e) {
        var r = this.MaxModifiers.get(e);
        r && (r.delete(t), 0 === r.size && this.MaxModifiers.delete(e), this.RefreshMax(e))
    }
    static GetBaseMax(t) {
        return this.Model.GetBaseMax(t)
    }
    static GetSpeed(t) {
        return this.Model.GetSpeed(t)
    }
    static GetRatio(t) {
        return this.GetValue(t) / this.GetMax(t) * CharacterAttributeTypes_1.PER_TEN_THOUSAND
    }
    static AddSpeedModifier(t, e, r, i, o = 100) {
        let s = this.SpeedModifiers.get(e);
        s || this.SpeedModifiers.set(e, s = new Map), s.set(t, {
            Type: r,
            Value: i,
            Priority: o
        }), this.RefreshSpeed(e)
    }
    static RemoveSpeedModifier(t, e) {
        var r = this.SpeedModifiers.get(e);
        r && (r.delete(t), 0 === r.size && this.SpeedModifiers.delete(e), this.RefreshSpeed(e))
    }
    static AddBoundsLocker(t, e, r) {
        return this.Model?.AddBoundsLocker(t, e, r) ?? -1
    }
    static RemoveBoundsLocker(t, e) {
        return this.Model?.RemoveBoundsLocker(t, e) ?? !1
    }
    static AddPauseLock(t, e = 0) {
        e <= 0 ? (this.PauseLocks.add(t), this.PauseRateLocks.delete(t)) : (this.PauseLocks.delete(t), this
            .PauseRateLocks.set(t, MathUtils_1.MathUtils.Clamp(e, 0, 1))), this.RefreshAllSpeed()
    }
    static RemovePauseLock(t) {
        this.PauseLocks.delete(t), this.PauseRateLocks.delete(t), this.RefreshAllSpeed()
    }
    static IsPaused() {
        return 0 < this.PauseLocks.size
    }
    static GetPauseRate() {
        let t = 1;
        for (const e of this.PauseRateLocks.values()) t = Math.min(t, e);
        return t
    }
    static WBe(t) {
        return 1 === t || 8 === t || 14 === t || 17 === t || 18 === t
    }
    static QBe(r) {
        let t = this.XBe.get(r);
        return t || (t = () => {
            var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity
                ?.CheckGetComponent(221),
                e = this.Model.GetConfig(r);
            e && t && (t.HasAnyTag(e.ForbidIncreaseTags) ? this.AddSpeedModifier("TagForbidIncrease", r,
                    1, -1 / 0) : this.RemoveSpeedModifier("TagForbidIncrease", r), t.HasAnyTag(e
                    .ForbidDecreaseTags) ? this.AddSpeedModifier("TagForbidDecrease", r, 2, -1 /
                0) : this.RemoveSpeedModifier("TagForbidDecrease", r))
        }, this.XBe.set(r, t)), t
    }
    static get Model() {
        return ModelManager_1.ModelManager.FormationAttributeModel
    }
    static OnSetMax(t, e, r) {
        if (e !== r) {
            var i = this.$Be.get(t);
            if (i)
                for (const o of i.values()) o(t, e, r)
        }
    }
    static RefreshAllSpeed() {
        if (this.ConfigList)
            for (const t of this.ConfigList.values()) this.RefreshSpeed(t.Id)
    }
    static RefreshSpeed(t) {
        var i = this.SpeedModifiers.get(t);
        let o = this.Model.GetBaseRate(t),
            s = o;
        var e = this.Model.GetSpeed(t);
        if (FormationAttributeController.IsPaused()) s = 0;
        else if (i) {
            let t = 0,
                e = 0,
                r = 0;
            for (const a of i.values()) switch (a.Type) {
                case 0:
                    a.Priority >= r && (r = a.Priority, o = a.Value);
                    break;
                case 1:
                    t += a.Value;
                    break;
                case 2:
                    e += a.Value
            }
            i = Math.max(1 + (0 < o ? t : e) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, 0);
            s = o * i
        }
        FormationAttributeController.IsPaused() || (s *= FormationAttributeController.GetPauseRate()), s !==
            e && (this.Model.SetSpeed(t, s), this.OnFormationAttrChanged(t))
    }
    static RefreshMax(t) {
        var r = this.MaxModifiers.get(t),
            i = this.Model.GetBaseMax(t);
        let o = i;
        var e = this.Model.GetMax(t);
        if (r) {
            let t = 0,
                e = 0;
            for (const s of r.values()) t += s.Offset, e += s.Percent;
            o = i + t + i * e * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND
        }
        e !== o && (this.Model.SetMax(t, o), this.OBe(t), this.OnSetMax(t, o, e), this.OnFormationAttrChanged(
            t))
    }
    static OBe(e) {
        var r = this.Model.GetValue(e);
        let i = this.KBe.get(e);
        if (void 0 === i && this.KBe.set(e, i = r), r !== i) {
            this.KBe.set(e, r);
            var t = this.YBe.get(e);
            if (t)
                for (const n of t.values()) try {
                    n(e, r, i)
                } catch (t) {
                    var o = [
                        ["attrId", e],
                        ["newValue", r],
                        ["oldValue", i]
                    ];
                    t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Event", 19,
                        "队伍属性回调异常", t, ...o) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 19,
                        "队伍属性回调异常", ...o)
                }
            t = this.JBe.get(e);
            if (t) {
                var s = this.GetRatio(e);
                for (const h of t) {
                    var a = s >= h.Min && s <= h.Max;
                    if (a !== h.InInterval) {
                        h.InInterval = a;
                        try {
                            h.Func(e, a, s)
                        } catch (t) {
                            a = [
                                ["attrId", e],
                                ["inInterval", a],
                                ["ratio", s]
                            ];
                            t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Event", 19,
                                "队伍属性回调异常", t, ...a) : Log_1.Log.CheckError() && Log_1.Log.Error("Event",
                                19, "队伍属性回调异常", ...a)
                        }
                    }
                }
            }
        }
    }
    static kBe() {
        this.YBe.clear(), this.JBe.clear(), this.$Be.clear()
    }
    static AddValueListener(t, e, r) {
        let i = this.YBe.get(t);
        i || this.YBe.set(t, i = new Set), i.add(e)
    }
    static RemoveValueListener(t, e) {
        var r = this.YBe.get(t);
        r && (r.delete(e), 0 === r.size) && this.YBe.delete(t)
    }
    static AddThresholdListener(e, r, i, o, t) {
        if (i < o) Log_1.Log.CheckError() && Log_1.Log.Error("Formation", 19, "尝试添加的阈值监听器上限小于下限", ["attrId", e],
            ["区间上限", i], ["区间下限", o]);
        else {
            let t = this.JBe.get(e);
            t || this.JBe.set(e, t = []), t.some(t => t.Func === r) || (e = this.GetRatio(e), t.push({
                Func: r,
                Max: i,
                Min: o,
                InInterval: o <= e && e <= i
            }))
        }
    }
    static RemoveThresholdListener(t, e) {
        var r, t = this.JBe.get(t);
        t && void 0 !== (r = t.findIndex(t => t.Func === e)) && 0 <= r && t.splice(r, 1)
    }
    static AddMaxListener(t, e, r) {
        let i = this.$Be.get(t);
        i || this.$Be.set(t, i = new Set), i.add(e)
    }
    static RemoveMaxListener(t, e) {
        this.$Be.get(t)
            ?.delete(e)
    }
}
exports.FormationAttributeController = FormationAttributeController, (_a = FormationAttributeController)
    .ConfigList = void 0, FormationAttributeController.FormationAttrNotify = t => {
        var r = MathUtils_1.MathUtils.LongToNumber(t.S6n ?? 0);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 19, "收到队伍属性变化通知", ["serverTime", r], ["notify", JSON
            .stringify(t.M6n)
        ]);
        for (const n of t.M6n) {
            var i = n.E6n ?? 0,
                o = _a.Model.GetMax(n.E6n ?? 0),
                s = n.I6n ?? 0,
                a = n.T6n ?? 0;
            let t = n.y6n ?? 0,
                e = n.L6n ?? 0;
            _a.WBe(i) && (t = _a.GetValue(i) ?? 0, e = _a.GetSpeed(i) ?? 0), _a.Model.SetData(i, s, a, t, e, r), _a
                .OnSetMax(i, s, o)
        }
    }, FormationAttributeController.SpeedModifiers = new Map, FormationAttributeController.MaxModifiers = new Map,
    FormationAttributeController.PauseLocks = new Set, FormationAttributeController.PauseRateLocks = new Map,
    FormationAttributeController.XBe = new Map, FormationAttributeController.xie = (t, e) => {
        if (_a.ConfigList)
            for (const n of _a.ConfigList.values()) {
                var r = n.Id,
                    i = t.Entity.CheckGetComponent(221);
                if (i) {
                    var o = _a.Model.GetConfig(r);
                    for (const h of o?.ForbidIncreaseTags) {
                        var s = _a.QBe(r);
                        i.HasTagAddOrRemoveListener(h, s) || i.AddTagAddOrRemoveListener(h, s)
                    }
                    for (const l of o?.ForbidDecreaseTags) {
                        var a = _a.QBe(r);
                        i.HasTagAddOrRemoveListener(l, a) || i.AddTagAddOrRemoveListener(l, a)
                    }
                }
                _a.QBe(r)()
            }
    }, FormationAttributeController.KBe = new Map, FormationAttributeController.YBe = new Map,
    FormationAttributeController.JBe = new Map, FormationAttributeController.$Be = new Map;
//# sourceMappingURL=FormationAttributeController.js.map
