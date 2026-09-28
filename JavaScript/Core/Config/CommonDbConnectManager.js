"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonDbConnectManager = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
LanguageSystem_1 = require("../Common/LanguageSystem");
Log_1 = require("../Common/Log");
Stats_1 = require("../Common/Stats");
Lru_1 = require("../Container/Lru");
CommonDbData_1 = require("./CommonDbData");
ConfigStatementLibSync_1 = require("./ConfigStatementLibSync");
ConnectDbObject_1 = require("./ConnectDbObject");
dataRef = (0, puerts_1.$ref)(void 0);
dataIntRef = (0, puerts_1.$ref)(0);
DB_CONNECT_LRU_SIZE = 200;
class CommonDbConnectManager
{
    static E7d()
    {
        return ++CommonDbConnectManager.Npd
    }
    static Lly(n)
    {
        return n.trim().toLowerCase()
    }
    static I7d(n)
    {
        var o;
        n = CommonDbConnectManager.T7d.get(n);
        if (n) return (o = new ConnectDbObject_1.ConnectDbObject).ConnectStatement(n), o
    }
    static b7d(n)
    {
        n.DisConnectStatement()
    }
    static R7d(n)
    {
        let o = this.w7d.Get(n);
        if (!o)
        {
            var t = CommonDbConnectManager.T7d.get(n);
            if (this.EditorCheckDbReconnectCreated && t && this.EditorCheckDbReconnectCreated(t)) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("CommonDbConnect", 112, "[EditorCheckDbReconnectCreated] 编辑器检查阻止Db重连", ["dbName", t.DbName]));
            o = this.w7d.Create(n)
        }
        return o && this.w7d.Put(o), o
    }
    static L7d(n, o, t)
    {
        var e = this.E7d();
        n = new CommonDbData_1.CommonDbData(e, n, o, t);
        return CommonDbConnectManager.T7d.set(e, n), n
    }
    static InitDataStatement(n, o, t)
    {
        if (CommonDbConnectManager.O9.Start(), n !== CommonDbData_1.UNVALID_INCREMENT_ID) return CommonDbConnectManager.O9.Stop(), n;
        o.length <= 0 && Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "dbName为空！请确认该配置表在拆分Db表中是否有正确配置！");
        n = CommonDbConnectManager.L7d(o, t, "");
        return CommonDbConnectManager.O9.Stop(), n.IncrementId
    }
    static GetLangStatementId(n, o, t; e = "")
    {
        CommonDbConnectManager.k9.Start(), o.length <= 0 && Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "dbName为空！请确认该配置表在拆分Db表中是否有正确配置！");
        e = e && 0 !== e.length ? e : LanguageSystem_1.LanguageSystem.PackageLanguage;
        n = o + n;
        let a = CommonDbConnectManager.F9.get(n);
        m = (a || (a = new Map, CommonDbConnectManager.F9.set(n, a)), a.get(e));
        if (!m)
        {
            n = CommonDbConnectManager.L7d(o, t, e);
            n = (m = n.IncrementId; this.R7d(n.IncrementId));
            if (!n) return Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "创建Db连接对象失败", ["dbName", o]), CommonDbConnectManager.k9.Stop(), m;
            switch (n.HandleId)
            {
                case -1:
                    Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "找不到语言表Db连接", ["dbName", o]);
                    break;
                case -2:
                    Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "创建语言表语句失败", ["dbName", o], ["command", t])
            }
            a.set(e, m)
        }
        return CommonDbConnectManager.k9.Stop(), m
    }
    static ClearLangAllStatementId(n, o)
    {
        o += n;
        for (const t of CommonDbConnectManager.F9.get(o)?.values() ?? []) UE.KuroPrepareStatementLib.DestroyStatement(t);
        CommonDbConnectManager.F9.delete(o)
    }
    static CheckStatement(n, ...o)
    {
        let t = "";
        e = !0;
        if (n <= CommonDbData_1.UNVALID_INCREMENT_ID) t = "未调用InitDataStatement进行初始化";
        else
        {
            n = this.R7d(n);
            if (!n) return Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[CheckStatement]未调用InitDataStatement进行初始化"), !1;
            switch (n.HandleId)
            {
                case 0:
                    t = "语句未初始化！";
                    break;
                case -1:
                    t = "找不到该语句的 DB 连接！";
                    break;
                case -2:
                    t = "语句创建不成功！"
            }
        }
        return t && (e = !1, Log_1.Log.CheckError()) && Log_1.Log.Error("CommonDbConnect", 10, t, ...o), e
    }
    static BindBigInt(n, o, t, ...e)
    {
        var a;
        return CommonDbConnectManager.V9.Start(), "bigint" != typeof t ? (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "绑定参数 int64 失败", ["incrementId", n], ["bindingIndex", o], ["value", t], ...e), CommonDbConnectManager.V9.Stop(), !1) : (n = this.R7d(n)) ? (n = n.HandleId, (a = UE.KuroPrepareStatementLib.SetBindingValueBigInt(n, o, t)) || Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "绑定参数 int64 失败", ["handleId", n], ["bindingIndex", o], ["value", t], ...e), CommonDbConnectManager.V9.Stop(), a) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[BindBigInt]未调用InitDataStatement进行初始化"), CommonDbConnectManager.V9.Stop(), !1)
    }
    static BindInt(n, o, t, ...e)
    {
        CommonDbConnectManager.H9.Start();
        var a;
        n = this.R7d(n);
        return n ? (n = n.HandleId, (a = UE.KuroPrepareStatementLib.SetBindingValueInt(n, o, t)) || Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "绑定参数 int32 失败", ["handleId", n], ["bindingIndex", o], ["value", t], ...e), CommonDbConnectManager.H9.Stop(), a) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[BindInt]未调用InitDataStatement进行初始化"), CommonDbConnectManager.H9.Stop(), !1)
    }
    static BindFloat(n, o, t, ...e)
    {
        CommonDbConnectManager.j9.Start();
        var a;
        n = this.R7d(n);
        return n ? (n = n.HandleId, (a = UE.KuroPrepareStatementLib.SetBindingValueFloat(n, o, t)) || Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "绑定参数 float 失败", ["handleId", n], ["bindingIndex", o], ["value", t], ...e), CommonDbConnectManager.j9.Stop(), a) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[BindFloat]未调用InitDataStatement进行初始化"), CommonDbConnectManager.j9.Stop(), !1)
    }
    static BindFloat64(n, o, t, ...e)
    {
        CommonDbConnectManager.mtl.Start();
        var a;
        n = this.R7d(n);
        return n ? (n = n.HandleId, (a = UE.KuroPrepareStatementLib.SetBindingValueFloat64(n, o, t)) || Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "绑定参数 float64 失败", ["handleId", n], ["bindingIndex", o], ["value", t], ...e), CommonDbConnectManager.mtl.Stop(), a) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[BindFloat64]未调用InitDataStatement进行初始化"), CommonDbConnectManager.mtl.Stop(), !1)
    }
    static BindBool(n, o, t, ...e)
    {
        CommonDbConnectManager.W9.Start();
        var a;
        n = this.R7d(n);
        return n ? (n = n.HandleId, (a = UE.KuroPrepareStatementLib.SetBindingValueBool(n, o, t)) || Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "绑定参数 bool 失败", ["handleId", n], ["bindingIndex", o], ["value", t], ...e), CommonDbConnectManager.W9.Stop(), a) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[BindBool]未调用InitDataStatement进行初始化"), CommonDbConnectManager.W9.Stop(), !1)
    }
    static BindString(n, o, t, ...e)
    {
        CommonDbConnectManager.K9.Start();
        var a;
        n = this.R7d(n);
        return n ? (n = n.HandleId, (a = UE.KuroPrepareStatementLib.SetBindingValueString(n, o, t)) || Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "绑定参数 string 失败", ["handleId", n], ["bindingIndex", o], ["value", t], ...e), CommonDbConnectManager.K9.Stop(), a) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[BindString]未调用InitDataStatement进行初始化"), CommonDbConnectManager.K9.Stop(), !1)
    }
    static Reset(n, ...o)
    {
        var t;
        n = this.R7d(n);
        return n ? (n = n.HandleId, (t = UE.KuroPrepareStatementLib.Reset(n)) || Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "重置语句失败！", ["handleId", n], ...o), t) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[Reset]未调用InitDataStatement进行初始化"), !1)
    }
    static Step(n; o = !1, ...t)
    {
        n = this.R7d(n);
        if (!n) return Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[Step]未调用InitDataStatement进行初始化"), 0;
        var n = n.HandleId;
        e = UE.KuroPrepareStatementLib.Step(n);
        let a = "";
        switch (e)
        {
            case 0:
                a = o ? "配置表中没有该数据，请确认该问题，或修改为合理的查询！" : void 0;
                break;
            case -1:
                a = "找不到创建的语句，确认语句是否已调用过销毁，但业务还持有着句柄！";
                break;
            case -2:
                a = "创建的语句无效或已被释放！";
                break;
            case -3:
                a = "事务繁忙中，查询失败！";
                break;
            case -4:
                a = "执行查询出错！"
        }
        return a && Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, a, ["handleId", n], ...t), e
    }
    static GetValue(n, o, ...t)
    {
        CommonDbConnectManager.Q9.Start();
        var n = this.R7d(n);
        return n ? (n = n.HandleId, (o = UE.KuroPrepareStatementLib.GetColumnValueBytes(n, o, dataRef)) || Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "获取配置表字段数值出错", ["handleId", n], ...t); n = o ? new DataView((0, puerts_1.$unref)(dataRef).slice(0)) : void 0, CommonDbConnectManager.Q9.Stop(), [o, n]) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[GetValue]未调用InitDataStatement进行初始化"), [!1, void 0])
    }
    static GetValueInt(n, o, ...t)
    {
        CommonDbConnectManager.$um.Start();
        var n = this.R7d(n);
        return n ? (n = n.HandleId, (o = UE.KuroPrepareStatementLib.GetColumnValueInt32(n, o, dataIntRef)) || Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 63, "获取配置表int字段数值出错", ["handleId", n], ...t); n = o ? (0, puerts_1.$unref)(dataIntRef) : 0, CommonDbConnectManager.$um.Stop(), [o, n]) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[GetValueInt]未调用InitDataStatement进行初始化"), [!1, void 0])
    }
    static ClearBind(n)
    {
        n = this.w7d.Get(n);
        n ? n.DisConnectStatement() : Log_1.Log.CheckError() && Log_1.Log.Error("CommonDbConnect", 10, "[ClearBind]未调用InitDataStatement进行初始化")
    }
    static CloseAllConnection()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonDbConnect", 10, "[CloseAllConnection]关闭所有Db连接");
        this.w7d.Clear();
        this.F9.clear();
        this.T7d.clear(), ConfigStatementLibSync_1.ConfigStatementLibSync.CloseAllConnection()
    }
    static LogConnection()
    {
        var n = this.w7d.Size;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonDbConnect", 10, "[LogConnection]连接Db数量", ["connectionCount", n])
    }
    static DynamicChangeLruCapacity(n)
    {
        this.w7d.Capacity = n, Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonDbConnect", 10, "[DynamicChangeLruCapacity]修改Db连接LRU容量", ["capacity", n])
    }
    static UnloadDb(n)
    {
        let o = !1;
        t = 0;
        var e, a;
        m = CommonDbConnectManager.Lly(n);
        for ([e, a] of this.T7d) CommonDbConnectManager.Lly(a.DbName) === m && this.w7d.Remove(e) && (t++; o = !0);
        return o ? Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonDbConnect", 112, "卸载数据库成功", ["dbName", n], ["removedCount", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("CommonDbConnect", 112, "未找到可卸载的数据库连接", ["dbName", n]), o
    }
}(exports.CommonDbConnectManager = CommonDbConnectManager).O9 = Stats_1.Stat.Create("CommonDbConnectManager.InitDataStatement");
CommonDbConnectManager.k9 = Stats_1.Stat.Create("CommonDbConnectManager.GetLangStatementId");
CommonDbConnectManager.V9 = Stats_1.Stat.Create("CommonDbConnectManager.BindBigInt");
CommonDbConnectManager.H9 = Stats_1.Stat.Create("CommonDbConnectManager.BindInt");
CommonDbConnectManager.j9 = Stats_1.Stat.Create("CommonDbConnectManager.BindFloat");
CommonDbConnectManager.W9 = Stats_1.Stat.Create("CommonDbConnectManager.BindBool");
CommonDbConnectManager.K9 = Stats_1.Stat.Create("CommonDbConnectManager.BindString");
CommonDbConnectManager.mtl = Stats_1.Stat.Create("CommonDbConnectManager.BindFloat64Stat");
CommonDbConnectManager.Q9 = Stats_1.Stat.Create("CommonDbConnectManager.GetValue"), CommonDbConnectManager.$um = Stats_1.Stat.Create("CommonDbConnectManager.GetValueInt");
CommonDbConnectManager.Npd = CommonDbData_1.UNVALID_INCREMENT_ID;
CommonDbConnectManager.F9 = new Map;
CommonDbConnectManager.T7d = new Map;
CommonDbConnectManager.EditorCheckDbReconnectCreated = void 0;
CommonDbConnectManager.w7d = new Lru_1.Lru(DB_CONNECT_LRU_SIZE; n => CommonDbConnectManager.I7d(n); n =>
{
    CommonDbConnectManager.b7d(n)
});
//# sourceMappingURL=CommonDbConnectManager.js.map
