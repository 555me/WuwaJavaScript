"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchGachaTask = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
FloroRanchDailyTaskBase_1 = require("./FloroRanchDailyTaskBase");
class FloroRanchGachaTask extends FloroRanchDailyTaskBase_1.FloroRanchDailyTaskBase
{

    constructor(a)
    {

        super();
        this.Kmu = void 0;
        this.Kmu = a
    }
    OnExecute()
    {

        var a = {

            GachaData: this.Kmu,
            CloseCallback: () =>
            {

                this.Complete()
            }
        };
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.OpenAndRecordView("FloroRanchCardSelectView", a)
    }
}
exports.FloroRanchGachaTask = FloroRanchGachaTask;
//# sourceMappingURL=FloroRanchGachaTask.js.map
