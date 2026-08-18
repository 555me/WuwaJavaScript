"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ConfigCommon = exports.toNumberTemp = exports.ConfigBase = exports.dataIntRef = exports.dataRef = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../Common/Info");
LanguageSystem_1 = require("../Common/LanguageSystem");
Log_1 = require("../Common/Log");
Stats_1 = require("../Common/Stats");
TrimLru_1 = require("../Container/TrimLru");
CommonDbConnectManager_1 = require("./CommonDbConnectManager");
ConfigStatementLibSync_1 = require("./ConfigStatementLibSync");
exports.dataRef = (0, puerts_1.$ref)(void 0);
exports.dataIntRef = (0, puerts_1.$ref)(0);
class ConfigBase
{
    constructor()
    {
        this.RowId = 0
    }
}

function toNumberTemp(o)
{
    return Number(o)
}
exports.ConfigBase = ConfigBase;
exports.toNumberTemp = toNumberTemp;
class ConfigCommon
{
    static SetLruCapacity(o)
    {
        this.G9.Capacity = o
    }
    static SetDynamicConnectDb(o)
    {
        this.P7d = o
    }
    static GetDynamicConnectDb()
    {
        return this.P7d
    }
    static SaveConfig(o, n; t = 1)
    {
        this.G9.Put(o, n, t)
    }
    static GetConfig(o)
    {
        return this.G9.Get(o)
    }
    static ToList(n)
    {
        if (n)
        {
            var t = n.length;
            C = new Array(t);
            for (let o = 0; o < t; o++) C[o] = n[o];
            return C
        }
    }
    static GetProjectContentDir()
    {
        return ConfigCommon.N9 || (ConfigCommon.N9 = "" + UE.BlueprintPathsLibrary.ProjectContentDir()), ConfigCommon.N9
    }
    static InitDataStatement(o, n, t)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.InitDataStatement(o, n, t);
        if (ConfigCommon.O9.Start(), 0 !== o) return ConfigCommon.O9.Stop(), o;
        n.length <= 0 && Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "dbName为空！请确认该配置表在拆分Db表中是否有正确配置！");
        var C = ConfigCommon.GetProjectContentDir() + "Aki/ConfigDB/" + n;
        o = ConfigStatementLibSync_1.ConfigStatementLibSync.CreateStatement(C, t);
        switch (o)
        {
            case -1:
                Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "找不到Db连接", ["path", C]);
                break;
            case -2:
                Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "创建语句失败", ["path", C], ["command", t])
        }
        return ConfigCommon.O9.Stop(), o
    }
    static GetLangStatementId(o, n, t; C = "")
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.GetLangStatementId(o, n, t, C);
        ConfigCommon.k9.Start(), n.length <= 0 && Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "dbName为空！请确认该配置表在拆分Db表中是否有正确配置！");
        C = C && 0 !== C.length ? C : LanguageSystem_1.LanguageSystem.PackageLanguage;
        o = n + o;
        let e = ConfigCommon.F9.get(o);
        i = (e || (e = new Map, ConfigCommon.F9.set(o, e)), e.get(C));
        if (!i)
        {
            var m = ConfigCommon.GetProjectContentDir() + `Aki/ConfigDB/${C}/` + n;
            switch (i = ConfigStatementLibSync_1.ConfigStatementLibSync.CreateStatement(m, t))
            {
                case -1:
                    Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "找不到语言表Db连接", ["path", m]);
                    break;
                case -2:
                    Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "创建语言表语句失败", ["path", m], ["command", t])
            }
            e.set(C, i)
        }
        return ConfigCommon.k9.Stop(), i
    }
    static ClearLangAllStatementId(o, n)
    {
        if (ConfigCommon.P7d) CommonDbConnectManager_1.CommonDbConnectManager.ClearLangAllStatementId(o, n);
        else
        {
            n = n + o;
            for (const t of ConfigCommon.F9.get(n)?.values() ?? []) UE.KuroPrepareStatementLib.DestroyStatement(t);
            ConfigCommon.F9.delete(n)
        }
    }
    static CheckStatement(o, ...n)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.CheckStatement(o, ...n);
        let t = !0;
        C = "";
        switch (o)
        {
            case 0:
                C = "语句未初始化！";
                break;
            case -1:
                C = "找不到该语句的 DB 连接！";
                break;
            case -2:
                C = "语句创建不成功！"
        }
        return C && (t = !1, Log_1.Log.CheckError()) && Log_1.Log.Error("Config", 2, C, ...n), t
    }
    static BindBigInt(o, n, t, ...C)
    {
        return ConfigCommon.P7d ? CommonDbConnectManager_1.CommonDbConnectManager.BindBigInt(o, n, t, ...C) : (ConfigCommon.V9.Start(), "bigint" != typeof t ? (Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "绑定参数 int64 失败", ["handleId", o], ["bindingIndex", n], ["value", t], ...C), ConfigCommon.V9.Stop(), !1) : ((t = UE.KuroPrepareStatementLib.SetBindingValueBigInt(o, n, t)) || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "绑定参数 int64 失败", ["handleId", o], ["bindingIndex", n], ...C), ConfigCommon.V9.Stop(), t))
    }
    static BindInt(o, n, t, ...C)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.BindInt(o, n, t, ...C);
        ConfigCommon.H9.Start();
        t = UE.KuroPrepareStatementLib.SetBindingValueInt(o, n, t);
        return t || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "绑定参数 int32 失败", ["handleId", o], ["bindingIndex", n], ...C), ConfigCommon.H9.Stop(), t
    }
    static BindFloat(o, n, t, ...C)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.BindFloat(o, n, t, ...C);
        ConfigCommon.j9.Start();
        t = UE.KuroPrepareStatementLib.SetBindingValueFloat(o, n, t);
        return t || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "绑定参数 float 失败", ["handleId", o], ["bindingIndex", n], ...C), ConfigCommon.j9.Stop(), t
    }
    static BindFloat64(o, n, t, ...C)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.BindFloat64(o, n, t, ...C);
        ConfigCommon.mtl.Start();
        t = UE.KuroPrepareStatementLib.SetBindingValueFloat64(o, n, t);
        return t || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 63, "绑定参数 float64 失败", ["handleId", o], ["bindingIndex", n], ...C), ConfigCommon.mtl.Stop(), t
    }
    static BindBool(o, n, t, ...C)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.BindBool(o, n, t, ...C);
        ConfigCommon.W9.Start();
        t = UE.KuroPrepareStatementLib.SetBindingValueBool(o, n, t);
        return t || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "绑定参数 bool 失败", ["handleId", o], ["bindingIndex", n], ...C), ConfigCommon.W9.Stop(), t
    }
    static BindString(o, n, t, ...C)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.BindString(o, n, t, ...C);
        ConfigCommon.K9.Start();
        t = UE.KuroPrepareStatementLib.SetBindingValueString(o, n, t);
        return t || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "绑定参数 string 失败", ["handleId", o], ["bindingIndex", n], ...C), ConfigCommon.K9.Stop(), t
    }
    static ClearBind(o)
    {
        ConfigCommon.P7d ? CommonDbConnectManager_1.CommonDbConnectManager.ClearBind(o) : UE.KuroPrepareStatementLib.ClearBindings(o)
    }
    static Reset(o, ...n)
    {
        var t;
        return ConfigCommon.P7d ? CommonDbConnectManager_1.CommonDbConnectManager.Reset(o, ...n) : ((t = UE.KuroPrepareStatementLib.Reset(o)) || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "重置语句失败！", ["handleId", o], ...n), t)
    }
    static Step(o; n = !1, ...t)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.Step(o, n, ...t);
        var C = UE.KuroPrepareStatementLib.Step(o);
        let e = "";
        switch (C)
        {
            case 0:
                e = n ? "配置表中没有该数据，请确认该问题，或修改为合理的查询！" : void 0;
                break;
            case -1:
                e = "找不到创建的语句，确认语句是否已调用过销毁，但业务还持有着句柄！";
                break;
            case -2:
                e = "创建的语句无效或已被释放！";
                break;
            case -3:
                e = "事务繁忙中，查询失败！";
                break;
            case -4:
                e = "执行查询出错！"
        }
        return e && Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, e, ["handleId", o], ...t), C
    }
    static GetValue(o, n, ...t)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.GetValue(o, n, ...t);
        ConfigCommon.Q9.Start();
        n = UE.KuroPrepareStatementLib.GetColumnValueBytes(o, n, exports.dataRef), n || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 2, "获取配置表字段数值出错", ["handleId", o], ...t);
        o = n ? new DataView((0, puerts_1.$unref)(exports.dataRef).slice(0)) : void 0;
        return ConfigCommon.Q9.Stop(), [n, o]
    }
    static GetValueInt(o, n, ...t)
    {
        if (ConfigCommon.P7d) return CommonDbConnectManager_1.CommonDbConnectManager.GetValueInt(o, n, ...t);
        ConfigCommon.$um.Start();
        n = UE.KuroPrepareStatementLib.GetColumnValueInt32(o, n, exports.dataIntRef), n || Log_1.Log.CheckError() && Log_1.Log.Error("Config", 63, "获取配置表int字段数值出错", ["handleId", o], ...t);
        o = n ? (0, puerts_1.$unref)(exports.dataIntRef) : 0;
        return ConfigCommon.$um.Stop(), [n, o]
    }
    static CloseAllConnection()
    {
        (ConfigCommon.P7d ? CommonDbConnectManager_1.CommonDbConnectManager : ConfigStatementLibSync_1.ConfigStatementLibSync).CloseAllConnection()
    }
    static ClearAllConfigCache()
    {
        Info_1.Info.IsPlayInEditor || Info_1.Info.IsInEditorTick() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Config", 111, "清空所有配置缓存"), ConfigCommon.G9.Clear()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Config", 111, "ClearAllConfigCache 仅在编辑器模式下生效")
    }
    static UnloadDbTable(o)
    {
        if (!Info_1.Info.IsPlayInEditor && !Info_1.Info.IsInEditorTick()) return Log_1.Log.CheckError() && Log_1.Log.Error("Config", 111, "UnloadDbTable 仅在编辑器模式下生效"), !1;
        let n = !1;
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Config", 111, "卸载数据库表", ["dbName", o]), ConfigCommon.P7d ? n = CommonDbConnectManager_1.CommonDbConnectManager.UnloadDb(o) : Log_1.Log.CheckError() && Log_1.Log.Error("Config", 111, "非动态链接，无法卸载数据库表"), n
    }
}(exports.ConfigCommon = ConfigCommon).N9 = void 0;
ConfigCommon.F9 = new Map;
ConfigCommon.G9 = new TrimLru_1.TrimLru(3e3);
ConfigCommon.O9 = Stats_1.Stat.Create("ConfigCommon.InitDataStatement");
ConfigCommon.k9 = Stats_1.Stat.Create("ConfigCommon.GetLangStatementId");
ConfigCommon.V9 = Stats_1.Stat.Create("ConfigCommon.BindBigInt");
ConfigCommon.H9 = Stats_1.Stat.Create("ConfigCommon.BindInt");
ConfigCommon.j9 = Stats_1.Stat.Create("ConfigCommon.BindFloat");
ConfigCommon.W9 = Stats_1.Stat.Create("ConfigCommon.BindBool");
ConfigCommon.K9 = Stats_1.Stat.Create("ConfigCommon.BindString");
ConfigCommon.mtl = Stats_1.Stat.Create("ConfigCommon.BindFloat64Stat");
ConfigCommon.Q9 = Stats_1.Stat.Create("ConfigCommon.GetValue"), ConfigCommon.$um = Stats_1.Stat.Create("ConfigCommon.GetValueInt");
ConfigCommon.AllConfigStatementStat = Stats_1.Stat.Create("ConfigCommon.AllConfig");
ConfigCommon.P7d = !0;
//# sourceMappingURL=ConfigCommon.js.map
