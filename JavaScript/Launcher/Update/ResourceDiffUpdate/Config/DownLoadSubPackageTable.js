"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DownLoadSubPackageRow = exports.DownLoadSubPackageTable = void 0;
const LauncherTable_1 = require("../../../Define/SimpleTabel/LauncherTable");
class DownLoadSubPackageTable extends LauncherTable_1.TableReader
{

    GetTableName()
    {

        return "DownLoadSubPackage"
    }
    GetDbFile()
    {

        return "db_download.db"
    }
    GetIdString()
    {

        return "Id"
    }
    Parse(e)
    {

        var a = new DownLoadSubPackageRow;
        t = e.readInt32(e.position()) + e.position();
        r = e.__offset(t, 4);
        return a.Id = r ? e.readInt32(t + r) : 0;
        r = e.__offset(t, 6);
        a.Version = r ? e.readInt32(t + r) : 0;
        r = e.__offset(t, 8);
        a.Type = r ? e.readInt32(t + r) : 0;
        r = e.__offset(t, 10);
        a.BelongBranch = r ? e.readInt32(t + r) : 1;
        a.Area = LauncherTable_1.TableReaderUtil.ReadArray(12, e, t, (e, a) => e.readInt32(a));
        r = e.__offset(t, 14);
        a.BelongKey = !!r && !!e.readInt8(t + r);
        r = e.__offset(t, 16);
        a.Title = r && e.__string(t + r) || "", a
    }
}
exports.DownLoadSubPackageTable = DownLoadSubPackageTable;
class DownLoadSubPackageRow extends LauncherTable_1.TableBaseRow
{

    constructor()
    {

        super(...arguments);
        this.Id = 0;
        this.Version = 0;
        this.Type = 0;
        this.BelongBranch = 1;
        this.Area = [];
        this.BelongKey = !1;
        this.Title = ""
    }
    GetId()
    {

        return this.Id
    }
}
exports.DownLoadSubPackageRow = DownLoadSubPackageRow;
//# sourceMappingURL=DownLoadSubPackageTable.js.map
