"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayCommandMgr = void 0;
const Json_1 = require("../../../../../../../Core/Common/Json"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    DropCatchDefine_1 = require("../../DropCatchDefine"),
    DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayCommandMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr {
    constructor() {
        super(...arguments), this.HWg = new Map, this.jWg = new Map, this.$Wg = [], this.WWg = new Map, this.gz = [], this.GetLogicContext = () => this.Context
    }
    Init() {
        this.HWg.clear(), this.jWg.clear(), this.$Wg.length = 0, this.WWg.clear(), this.gz.length = 0, this.KWg()
    }
    KWg() {
        var t = this.Context.GetProxy().GetGameplayConfig();
        if (t) {
            this.QWg(t.GameplayTimeCommands, t => {
                var i = t.Time * TimeUtil_1.TimeUtil.InverseMillisecond,
                    s = this.HWg.get(i) ?? [];
                s.push(...t.Commands), this.HWg.set(i, s)
            }), this.QWg(t.RemainingTimeCommands, t => {
                var i = t.Time * TimeUtil_1.TimeUtil.InverseMillisecond,
                    s = this.jWg.get(i) ?? [];
                s.push(...t.Commands), this.jWg.set(i, s)
            }), this.XWg(t.SkillCommands, t => {
                this.$Wg.push(t)
            });
            t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetAllDropItemConfig();
            if (t)
                for (const s of t) this.XWg(s.EffectCommands, t => {
                    var i = this.WWg.get(s.Id) ?? [];
                    i.push(t), this.WWg.set(s.Id, i)
                })
        }
    }
    OnTick(t) {
        this.YWg()
    }
    XWg(t, i) {
        if (!StringUtils_1.StringUtils.IsEmpty(t)) {
            t = Json_1.Json.Parse(t);
            if (t)
                for (const s of t) i(s)
        }
    }
    QWg(t, i) {
        if (!StringUtils_1.StringUtils.IsEmpty(t)) {
            t = Json_1.Json.Parse(t);
            if (t)
                for (const s of t) i(s)
        }
    }
    ExecuteCommand(t, i) {
        var s = DropCatchDefine_1.commandClass[t];
        s ? (s.Execute(this, s = i), Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "ExecuteCommand success", ["CommandName", t], ["Params", s])) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "ExecuteCommand failed", ["CommandName", t])
    }
    ExecuteDropItemEffectCommand(t) {
        t = this.WWg.get(t);
        if (t)
            for (const i of t) this.ExecuteCommand(i.CommandName, i.Params)
    }
    ExecuteSkillCommand() {
        for (const t of this.$Wg) this.ExecuteCommand(t.CommandName, t.Params)
    }
    YWg() {
        var t, i, s = this.Context.GetGameplayTimeMgr().GetTime();
        this.gz.length = 0;
        for ([t, i] of this.HWg) s >= t && (i.forEach(t => {
            this.ExecuteCommand(t.CommandName, t.Params)
        }), this.gz.push(t));
        for (const a of this.gz) this.HWg.delete(a);
        var o, e, r = this.Context.GetGameplayTimeMgr().GetRemainingTime();
        this.gz.length = 0;
        for ([o, e] of this.jWg) r <= o && (e.forEach(t => {
            this.ExecuteCommand(t.CommandName, t.Params)
        }), this.gz.push(o));
        for (const h of this.gz) this.jWg.delete(h)
    }
}
exports.DropCatchGameplayCommandMgr = DropCatchGameplayCommandMgr;
//# sourceMappingURL=DropCatchGameplayCommandMgr.js.map