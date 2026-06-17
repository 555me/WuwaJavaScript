"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuestRefMapBlockRow = exports.QuestRefMapBlockTable = void 0;
const LauncherTable_1 = require("../../../Define/SimpleTabel/LauncherTable");
class QuestRefMapBlockTable extends LauncherTable_1.TableReader
{

    GetTableName()
    {

        return "QuestRefMapBlockConfig"
    }
    GetDbFile()
    {

        return "db_questrefmapblock.db"
    }
    GetIdString()
    {

        return "QuestId"
    }
    Parse(e)
    {

        var t = new QuestRefMapBlockRow;
        r = e.readInt32(e.position()) + e.position();
        s = e.__offset(r, 4);
        return t.QuestId = s ? e.readInt32(r + s) : 0;
        t.MapBlockId = LauncherTable_1.TableReaderUtil.ReadArray(6, e, r, (e, t) => e.readInt32(t)), t
    }
}
exports.QuestRefMapBlockTable = QuestRefMapBlockTable;
class QuestRefMapBlockRow extends LauncherTable_1.TableBaseRow
{

    constructor()
    {

        super(...arguments);
        this.QuestId = 0;
        this.MapBlockId = []
    }
    GetId()
    {

        return this.QuestId
    }
}
exports.QuestRefMapBlockRow = QuestRefMapBlockRow;
//# sourceMappingURL=QuestRefMapBlockTable.js.map
