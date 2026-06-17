"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MapBlockInfoRow = exports.MapBlockInfoTable = void 0;
const LauncherTable_1 = require("../../../Define/SimpleTabel/LauncherTable");
class MapBlockInfoTable extends LauncherTable_1.TableReader
{

    GetTableName()
    {

        return "MapBlockInfo"
    }
    GetDbFile()
    {

        return "db_download.db"
    }
    GetIdString()
    {

        return "BlockId"
    }
    Parse(r)
    {

        var t = new MapBlockInfoRow;
        o = r.readInt32(r.position()) + r.position();
        a = r.__offset(o, 4);
        n = (t.BlockId = a ? r.readInt32(o + a) : 0; a = r.__offset(o, 6); t.MapId = a ? r.readInt32(o + a) : 0; a = r.__offset(o, 8); t.PackName = a && r.__string(o + a) || "", (a = r.__offset(o, 14)) ? r.__vector_len(o + a) : 0);
        for (let e = 0; e < n; e++)
        {

            var s = r.__indirect(r.__vector(o + a) + 4 * e);
            l = r.__offset(s, 4);
            c = r.__offset(s, 6);
            l = l ? r.readInt32(s + l) : 0;
            s = c ? r.readInt32(s + c) : 0;
            t.RegionBoxes.push(new LauncherTable_1.Vector2D(l, s))
        }
        return t
    }
}
exports.MapBlockInfoTable = MapBlockInfoTable;
class MapBlockInfoRow extends LauncherTable_1.TableBaseRow
{

    constructor()
    {

        super(...arguments);
        this.BlockId = 0;
        this.MapId = 0;
        this.PackName = "";
        this.BlockDatalayer = "";
        this.RegionName = "";
        this.RegionBoxes = []
    }
    GetId()
    {

        return this.BlockId
    }
}
exports.MapBlockInfoRow = MapBlockInfoRow;
//# sourceMappingURL=MapBlockInfoTable.js.map
