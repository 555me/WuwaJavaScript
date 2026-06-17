"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RegionalTerminalViewParams = exports.RegionalTerminalGroupData = exports.PIN_CD_TIME = void 0;
const UiPopViewData_1 = require("../../../Ui/Define/UiPopViewData");
exports.PIN_CD_TIME = 1e3;
class RegionalTerminalGroupData
{

    constructor()
    {

        this.GroupId = 0;
        this.SortId = 0;
        this.GameplayDataList = []
    }
    IsAvailableShow()
    {

        for (const e of this.GameplayDataList)
            if (e.GetShowState()) return !0;
        return !1
    }
}
exports.RegionalTerminalGroupData = RegionalTerminalGroupData;
class RegionalTerminalViewParams extends UiPopViewData_1.UiPopViewData
{

    constructor()
    {

        super(...arguments);
        this.GameplayId = 0
    }
}
exports.RegionalTerminalViewParams = RegionalTerminalViewParams;
//# sourceMappingURL=RegionalTerminalDefine.js.map
