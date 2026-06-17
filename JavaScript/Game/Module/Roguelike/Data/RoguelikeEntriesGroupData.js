"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeEntriesGroupData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
class RoguelikeEntriesGroupData
{

    constructor()
    {

        this.Id = 0;
        this.Index = 0;
        this.IsUnlock = !1;
        this.mQo = !1;
        this.VBC = !1;
        this.GroupDataListRow1 = [];
        this.GroupDataListRow2 = [];
        this.GroupDataListRow3 = [];
        this.ActiveStateChange = void 0;
        this.FocusStateChange = void 0
    }
    set IsActive(t)
    {

        this.mQo !== t && (this.mQo = t; this.ActiveStateChange?.(t))
    }
    get IsActive()
    {

        return this.mQo
    }
    set IsFocus(t)
    {

        this.IsFocus !== t && (this.VBC = t; this.FocusStateChange?.(t))
    }
    get IsFocus()
    {

        return this.VBC
    }
    GetAllEntryDataList()
    {

        return [...this.GroupDataListRow1, ...this.GroupDataListRow2, ...this.GroupDataListRow3]
    }
    GetConfig()
    {

        return ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryGroupConfig(this.Id)
    }
}
exports.RoguelikeEntriesGroupData = RoguelikeEntriesGroupData;
//# sourceMappingURL=RoguelikeEntriesGroupData.js.map
