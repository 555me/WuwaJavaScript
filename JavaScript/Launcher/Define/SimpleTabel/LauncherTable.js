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

        var t = `SELECT BinData FROM \`${

this.GetTableName()
}\` WHERE ${

this.GetIdString()
}=` + e;
        r = new UE.KuroSqliteResultSet;
        if (UE.KuroSqliteLibrary.Query(this.I2f(), t, r) && r.HasValue())
        {

            var t = (0, puerts_1.$ref)(void 0);
            if (r.GetBytes("BinData", t)) return t = new DataView((0, puerts_1.$unref)(t).slice(0)), (t = this.Parse(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)))) && this.RowMap.set(e, t), r.Release(), t;
            LauncherLog_1.LauncherLog.Error(`获取${

this.GetTableName()
}数据字段失败，没有BinData字段`)
        }
        else LauncherLog_1.LauncherLog.Warn(`查询${

this.GetTableName()
}失败`, ["id", e])
    }
    LoadFromDb()
    {

        var e = `SELECT BinData FROM \`${

this.GetTableName()
}\``;
        t = new UE.KuroSqliteResultSet;
        if (!UE.KuroSqliteLibrary.Query(this.I2f(), e, t) || !t.HasValue()) return LauncherLog_1.LauncherLog.Error(`查询${

this.GetTableName()
}失败`), [];
        var r = [];
        do {

            var i = (0, puerts_1.$ref)(void 0);
            if (!t.GetBytes("BinData", i)) return LauncherLog_1.LauncherLog.Error(`获取${

this.GetTableName()
}数据字段失败，没有BinData字段`), [];
            i = new DataView((0, puerts_1.$unref)(i).slice(0));
            i = this.Parse(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
            i && (r.push(i); this.RowMap.set(i.GetId(), i))
        } while (t.MoveToNext());
        return t.Release(), r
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

        this.T2f.has(e) ? LauncherLog_1.LauncherLog.Warn(`TableRegistry: 表 ${

e
} 已经注册过了`) : (t = new t; this.T2f.set(e, t))
    }
}(exports.TableRegistry = TableRegistry).T2f = new Map;
class TableReaderUtil
{

    static ReadArray(e, t, r, i)
    {

        var a = t.__offset(r, e);
        s = a ? t.__vector_len(r + a) : 0;
        if (0 === s) return [];
        this.xpl.length = s;
        var n = Array.from(this.xpl; this.Ppl);
        for (let e = 0; e < s; e++) n[e] = i(t, t.__vector(r + a) + 4 * e);
        return n
    }
    static GetIntFromCommonConfig(e, t)
    {

        var r = cpp_1.KuroApplication.ProjectContentDir() + "Aki/ConfigDB/" + this.m7f;
        i = new UE.KuroSqliteResultSet;
        a = `select BinData from \`${

this.f7f
}\` where KeyName = '${

e
}'`;
        if (UE.KuroSqliteLibrary.Query(r, a, i) && i.HasValue())
        {

            r = (0, puerts_1.$ref)(void 0);
            if (i.GetBytes("BinData", r))
            {

                a = new DataView((0, puerts_1.$unref)(r).slice(0));
                if (4 <= a.byteLength) return r = a.getInt32(0, !0), i.Release(), r;
                i.Release()
            }
            else LauncherLog_1.LauncherLog.Error(`获取${

this.f7f
}数据字段失败，没有BinData字段`)
        }
        else LauncherLog_1.LauncherLog.Error(`查询${

this.f7f
}失败`, ["key", e]);
        return t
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
