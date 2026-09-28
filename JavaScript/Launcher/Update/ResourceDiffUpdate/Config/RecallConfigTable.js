"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallConfigRow = exports.RecallConfigTable = void 0;
const LauncherTable_1 = require("../../../Define/SimpleTabel/LauncherTable");
class RecallConfigTable extends LauncherTable_1.TableReader
{
    GetTableName()
    {
        return "RecallConfig"
    }
    GetDbFile()
    {
        return "db_questrecall.db"
    }
    GetIdString()
    {
        return "RecallId"
    }
    Parse(e)
    {
        var l = new RecallConfigRow;
        r = e.readInt32(e.position()) + e.position();
        a = e.__offset(r, 4);
        return l.RecallId = a ? e.readInt32(r + a) : 0;
        l.QuestIds = LauncherTable_1.TableReaderUtil.ReadArray(8, e, r, (e, l) => e.readInt32(l)), l
    }
}
exports.RecallConfigTable = RecallConfigTable;
class RecallConfigRow extends LauncherTable_1.TableBaseRow
{
    constructor()
    {
        super(...arguments);
        this.RecallId = 0;
        this.QuestIds = []
    }
    GetId()
    {
        return this.RecallId
    }
}
exports.RecallConfigRow = RecallConfigRow;
//# sourceMappingURL=RecallConfigTable.js.map
