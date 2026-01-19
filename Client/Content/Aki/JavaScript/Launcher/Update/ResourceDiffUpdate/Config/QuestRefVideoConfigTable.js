"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestRefVideoConfigRow = exports.QuestRefVideoConfigTable = void 0;
const LauncherTable_1 = require("../../../Define/SimpleTabel/LauncherTable");
class QuestRefVideoConfigTable extends LauncherTable_1.TableReader {
    GetTableName() {
        return "QuestRefVideoConfig"
    }
    GetDbFile() {
        return "db_questrefvideo.db"
    }
    GetIdString() {
        return "Id"
    }
    Parse(e) {
        var t = new QuestRefVideoConfigRow,
            s = e.readInt32(e.position()) + e.position(),
            r = e.__offset(s, 4);
        return t.Id = r ? e.readInt32(s + r) : 0, r = e.__offset(s, 6), t.QuestId = r ? e.readInt32(s + r) : 0, r = e.__offset(s, 8), t.GirlOrBoy = r ? e.readInt32(s + r) : 0, r = e.__offset(s, 10), t.PakName = r && e.__string(s + r) || "", t
    }
}
exports.QuestRefVideoConfigTable = QuestRefVideoConfigTable;
class QuestRefVideoConfigRow extends LauncherTable_1.TableBaseRow {
    constructor() {
        super(...arguments), this.Id = 0, this.QuestId = 0, this.GirlOrBoy = 0, this.PakName = ""
    }
    GetId() {
        return this.Id
    }
}
exports.QuestRefVideoConfigRow = QuestRefVideoConfigRow;
//# sourceMappingURL=QuestRefVideoConfigTable.js.map