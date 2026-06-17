"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchShopTask = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
FloroRanchDailyTaskBase_1 = require("./FloroRanchDailyTaskBase");
class FloroRanchShopTask extends FloroRanchDailyTaskBase_1.FloroRanchDailyTaskBase
{

    constructor(a)
    {

        super();
        this.TAu = void 0;
        this.TAu = a
    }
    OnExecute()
    {

        var a = {

            ShopData: this.TAu,
            CloseCallback: () =>
            {

                this.Complete()
            }
        };
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.OpenAndRecordView("FloroRanchShopView", a)
    }
}
exports.FloroRanchShopTask = FloroRanchShopTask;
//# sourceMappingURL=FloroRanchShopTask.js.map
