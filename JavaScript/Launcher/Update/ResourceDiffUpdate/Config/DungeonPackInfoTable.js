"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DungeonPackInfoRow = exports.DungeonPackInfoTable = void 0;
const LauncherTable_1 = require("../../../Define/SimpleTabel/LauncherTable");
class DungeonPackInfoTable extends LauncherTable_1.TableReader
{
    GetTableName()
    {
        return "DungeonPackInfo"
    }
    GetDbFile()
    {
        return "db_dungeonpackinfo.db"
    }
    GetIdString()
    {
        return "DungeonId"
    }
    Parse(e)
    {
        var n = new DungeonPackInfoRow;
        r = e.readInt32(e.position()) + e.position();
        a = e.__offset(r, 4);
        return n.DungeonId = a ? e.readInt32(r + a) : 0;
        a = e.__offset(r, 6);
        n.Umap = a && e.__string(r + a) || "";
        n.OwnerBlockIds = LauncherTable_1.TableReaderUtil.ReadArray(8, e, r, (e, n) => e.readInt32(n));
        a = e.__offset(r, 10);
        n.BlockPakName = a && e.__string(r + a) || "";
        n.ReachableBlockIds = LauncherTable_1.TableReaderUtil.ReadArray(12, e, r, (e, n) => e.readInt32(n)), n
    }
}
exports.DungeonPackInfoTable = DungeonPackInfoTable;
class DungeonPackInfoRow extends LauncherTable_1.TableBaseRow
{
    constructor()
    {
        super(...arguments);
        this.DungeonId = 0;
        this.Umap = "";
        this.OwnerBlockIds = [];
        this.BlockPakName = "";
        this.ReachableBlockIds = []
    }
    GetId()
    {
        return this.DungeonId
    }
}
exports.DungeonPackInfoRow = DungeonPackInfoRow;
//# sourceMappingURL=DungeonPackInfoTable.js.map
