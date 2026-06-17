"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayCommandMgr = void 0;
const Json_1 = require("../../../../../../../Core/Common/Json");
Log_1 = require("../../../../../../../Core/Common/Log");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
DropCatchDefine_1 = require("../../DropCatchDefine");
DropCatchGameplayBaseMgr_1 = require("./DropCatchGameplayBaseMgr");
class DropCatchGameplayCommandMgr extends DropCatchGameplayBaseMgr_1.DropCatchGameplayBaseMgr
{

    constructor()
    {

        super(...arguments);
        this.$Wg = new Map;
        this.WWg = new Map;
        this.KWg = [];
        this.QWg = new Map;
        this.gz = [];
        this.GetLogicContext = () => this.Context
    }
    Init()
    {

        this.$Wg.clear();
        this.WWg.clear();
        this.KWg.length = 0;
        this.QWg.clear();
        this.gz.length = 0;
        this.XWg()
    }
    XWg()
    {

        var t = this.Context.GetProxy().GetGameplayConfig();
        if (t)
        {

            this.YWg(t.GameplayTimeCommands; t =>
            {

                var i = t.Time * TimeUtil_1.TimeUtil.InverseMillisecond;
                s = this.$Wg.get(i) ?? [];
                s.push(...t.Commands);
                this.$Wg.set(i, s)
            });
            this.YWg(t.RemainingTimeCommands; t =>
            {

                var i = t.Time * TimeUtil_1.TimeUtil.InverseMillisecond;
                s = this.WWg.get(i) ?? [];
                s.push(...t.Commands);
                this.WWg.set(i, s)
            });
            this.JWg(t.SkillCommands; t =>
            {

                this.KWg.push(t)
            });
            t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetAllDropItemConfig();
            if (t)
                for (const s of t) this.JWg(s.EffectCommands; t =>
                {

                    var i = this.QWg.get(s.Id) ?? [];
                    i.push(t);
                    this.QWg.set(s.Id, i)
                })
        }
    }
    OnTick(t)
    {

        this.zWg()
    }
    JWg(t, i)
    {

        if (!StringUtils_1.StringUtils.IsEmpty(t))
        {

            t = Json_1.Json.Parse(t);
            if (t)
                for (const s of t) i(s)
        }
    }
    YWg(t, i)
    {

        if (!StringUtils_1.StringUtils.IsEmpty(t))
        {

            t = Json_1.Json.Parse(t);
            if (t)
                for (const s of t) i(s)
        }
    }
    ExecuteCommand(t, i)
    {

        var s = DropCatchDefine_1.commandClass[t];
        s ? (s.Execute(this; s = i), Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "ExecuteCommand success", ["CommandName", t], ["Params", s])) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "ExecuteCommand failed", ["CommandName", t])
    }
    ExecuteDropItemEffectCommand(t)
    {

        t = this.QWg.get(t);
        if (t)
            for (const i of t) this.ExecuteCommand(i.CommandName, i.Params)
    }
    ExecuteSkillCommand()
    {

        for (const t of this.KWg) this.ExecuteCommand(t.CommandName, t.Params)
    }
    zWg()
    {

        var t, i;
        s = this.Context.GetGameplayTimeMgr().GetTime();
        this.gz.length = 0;
        for ([t, i] of this.$Wg) s >= t && (i.forEach(t =>
        {

            this.ExecuteCommand(t.CommandName, t.Params)
        }); this.gz.push(t));
        for (const a of this.gz) this.$Wg.delete(a);
        var o, e;
        r = this.Context.GetGameplayTimeMgr().GetRemainingTime();
        this.gz.length = 0;
        for ([o, e] of this.WWg) r <= o && (e.forEach(t =>
        {

            this.ExecuteCommand(t.CommandName, t.Params)
        }); this.gz.push(o));
        for (const h of this.gz) this.WWg.delete(h)
    }
}
exports.DropCatchGameplayCommandMgr = DropCatchGameplayCommandMgr;
//# sourceMappingURL=DropCatchGameplayCommandMgr.js.map
