"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Vector2D = exports.TableReaderUtil = exports.TableRegistry = exports.TableBaseRow = exports.TableReader = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
LauncherLog_1 = require("../../Util/LauncherLog");
cpp_1 = require("cpp");
class TableReader
{
    constructor()
    {
        this.Rows = [];
        this.RowMap = new Map
    }
    I2f()
    {
        return cpp_1.KuroApplication.ProjectContentDir() + "Aki/ConfigDB/" + this.GetDbFile()
    }
    GetById(e)
    {
        return this.RowMap.has(e) ? this.RowMap.get(e) : this.LoadFromDbById(e)
    }
    LoadFromDbById(e)
    {
        var t = `SELECT BinData FROM \`${this.GetTableName()}\` WHERE ${this.GetIdString()}=` + e;
        r = new UE.KuroSqliteResultSet;
        try
        {
            if (UE.KuroSqliteLibrary.Query(this.I2f(), t, r) && r.HasValue())
            {
                var a, i;
                s = (0, puerts_1.$ref)(void 0);
                if (r.GetBytes("BinData", s)) return a = new DataView((0, puerts_1.$unref)(s).slice(0)), (i = this.Parse(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)))) && this.RowMap.set(e, i), i;
                LauncherLog_1.LauncherLog.Error(`获取${this.GetTableName()}数据字段失败，没有BinData字段`)
            }
            else LauncherLog_1.LauncherLog.Warn(`查询${this.GetTableName()}失败`, ["id", e])
        }
        finally
        {
            r.Release()
        }
    }
    LoadFromDb()
    {
        var e = `SELECT BinData FROM \`${this.GetTableName()}\``;
        t = new UE.KuroSqliteResultSet;
        try
        {
            if (!UE.KuroSqliteLibrary.Query(this.I2f(), e, t) || !t.HasValue()) return LauncherLog_1.LauncherLog.Error(`查询${this.GetTableName()}失败`), [];
            var r = [];
            do {
                var a = (0, puerts_1.$ref)(void 0);
                if (!t.GetBytes("BinData", a)) return LauncherLog_1.LauncherLog.Error(`获取${this.GetTableName()}数据字段失败，没有BinData字段`), [];
                var i = new DataView((0, puerts_1.$unref)(a).slice(0));
                s = this.Parse(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                s && (r.push(s); this.RowMap.set(s.GetId(), s))
            } while (t.MoveToNext());
            return r
        }
        finally
        {
            t.Release()
        }
    }
    GetAll()
    {
        return 0 === this.Rows.length && (this.Rows = this.LoadFromDb());
        this.Rows
    }
}
exports.TableReader = TableReader;
class TableBaseRow
{}
exports.TableBaseRow = TableBaseRow;
class TableRegistry
{
    static Register(e, t)
    {
        this.T2f.has(e) ? LauncherLog_1.LauncherLog.Warn(`TableRegistry: 表 ${e} 已经注册过了`) : (t = new t; this.T2f.set(e, t))
    }
}(exports.TableRegistry = TableRegistry).T2f = new Map;
class TableReaderUtil
{
    static ReadArray(e, t, r, a)
    {
        var i = t.__offset(r, e);
        s = i ? t.__vector_len(r + i) : 0;
        if (0 === s) return [];
        this.xpl.length = s;
        var n = Array.from(this.xpl; this.Ppl);
        for (let e = 0; e < s; e++) n[e] = a(t, t.__vector(r + i) + 4 * e);
        return n
    }
    static GetIntFromCommonConfig(e, t)
    {
        var r, a;
        i = cpp_1.KuroApplication.ProjectContentDir() + "Aki/ConfigDB/" + this.m7f;
        s = new UE.KuroSqliteResultSet;
        n = `select BinData from \`${this.f7f}\` where KeyName = '${e}'`;
        try
        {
            return UE.KuroSqliteLibrary.Query(i, n, s) && s.HasValue() ? (r = (0, puerts_1.$ref)(void 0); s.GetBytes("BinData", r) ? 4 <= (a = new DataView((0, puerts_1.$unref)(r).slice(0))).byteLength ? a.getInt32(0, !0) : t : (LauncherLog_1.LauncherLog.Error(`获取${this.f7f}数据字段失败，没有BinData字段`), t)) : (LauncherLog_1.LauncherLog.Error(`查询${this.f7f}失败`, ["key", e]), t)
        }
        finally
        {
            s.Release()
        }
    }
}(exports.TableReaderUtil = TableReaderUtil).xpl = {
    length: 0
};
TableReaderUtil.Ppl = () => 0;
TableReaderUtil.m7f = "db_common_param.db";
TableReaderUtil.f7f = "CommonParam";
class Vector2D
{
    constructor(e, t)
    {
        this.X = 0;
        this.Y = 0;
        this.X = e;
        this.Y = t
    }
}
exports.Vector2D = Vector2D;
//# sourceMappingURL=LauncherTable.js.map
