"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleVoiceLanguageTableRow = exports.RoleVoiceLanguageTable = void 0;
const LauncherTable_1 = require("../../../Define/SimpleTabel/LauncherTable");
class RoleVoiceLanguageTable extends LauncherTable_1.TableReader
{
    GetTableName()
    {
        return "RoleVoiceLanguage"
    }
    GetDbFile()
    {
        return "db_menu.db"
    }
    GetIdString()
    {
        return "LanguageId"
    }
    Parse(e)
    {
        var a = new RoleVoiceLanguageTableRow;
        r = e.readInt32(e.position()) + e.position();
        t = e.__offset(r, 4);
        return a.LanguageId = t ? e.readInt32(r + t) : 0;
        t = e.__offset(r, 6);
        a.Text = t && e.__string(r + t) || "", a
    }
}
exports.RoleVoiceLanguageTable = RoleVoiceLanguageTable;
class RoleVoiceLanguageTableRow extends LauncherTable_1.TableBaseRow
{
    constructor()
    {
        super(...arguments);
        this.LanguageId = 0;
        this.Text = ""
    }
    GetId()
    {
        return this.LanguageId
    }
}
exports.RoleVoiceLanguageTableRow = RoleVoiceLanguageTableRow;
//# sourceMappingURL=RoleVoiceLanguageTable.js.map
