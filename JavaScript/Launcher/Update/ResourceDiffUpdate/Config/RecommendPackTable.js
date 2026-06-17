"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RecommendPackRow = exports.RecommendPackTable = void 0;
const LauncherTable_1 = require("../../../Define/SimpleTabel/LauncherTable");
class RecommendPackTable extends LauncherTable_1.TableReader
{

    GetTableName()
    {

        return "RecommendPack"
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

        var a = new RecommendPackRow;
        r = e.readInt32(e.position()) + e.position();
        t = e.__offset(r, 4);
        return a.Id = t ? e.readInt32(r + t) : 0;
        a.FinishQuest = LauncherTable_1.TableReaderUtil.ReadArray(6, e, r, (e, a) => e.readInt32(a));
        a.UnfinishQuest = LauncherTable_1.TableReaderUtil.ReadArray(8, e, r, (e, a) => e.readInt32(a));
        a.Source = LauncherTable_1.TableReaderUtil.ReadArray(10, e, r, (e, a) => e.readInt32(a));
        a.VideoQuestId = LauncherTable_1.TableReaderUtil.ReadArray(12, e, r, (e, a) => e.readInt32(a)), a
    }
}
exports.RecommendPackTable = RecommendPackTable;
class RecommendPackRow extends LauncherTable_1.TableBaseRow
{

    constructor()
    {

        super(...arguments);
        this.Id = 0;
        this.FinishQuest = [];
        this.UnfinishQuest = [];
        this.Source = [];
        this.VideoQuestId = []
    }
    GetId()
    {

        return this.Id
    }
}
exports.RecommendPackRow = RecommendPackRow;
//# sourceMappingURL=RecommendPackTable.js.map
