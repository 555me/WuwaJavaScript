"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchEatGroupActionData = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
FloroRanchDebugLogUtil_1 = require("../../FloroRanchDebugLogUtil");
FloroRanchActionBase_1 = require("./FloroRanchActionBase");
FloroRanchGroupActionData_1 = require("./FloroRanchGroupActionData");
class FloroRanchEatGroupActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase
{

    constructor(o)
    {

        super(o);
        this.Rbu = void 0;
        this.fPu = void 0;
        this.Rbu = o.USu
    }
    async OnExecute()
    {

        var o = this.CasterEntity.GetUiItemComponent();
        for (const i of this.Rbu.llu)
        {

            var t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(i.wSu);
            a = t.GetUiItemComponent();
            if (FloroRanchDebugLogUtil_1.FloroRanchDebugLogUtil.LogEatActionInfo(this.CasterEntity, t), await o.MoveToTarget(a.GetUiItem()), await this.WaitIfPause(); this.IsExit()) return;
            this.fPu = new FloroRanchGroupActionData_1.FloroRanchGroupActionData;
            this.fPu.InitActionData(i.llu), await this.fPu.ExecuteAction()
        }
        await this.WaitIfPause();
        this.IsExit() || await o.MoveToOriginalPosition()
    }
    OnPause()
    {

        this.fPu && this.fPu.Pause()
    }
    OnResume()
    {

        this.fPu && this.fPu.Resume()
    }
}
exports.FloroRanchEatGroupActionData = FloroRanchEatGroupActionData;
//# sourceMappingURL=FloroRanchEatGroupActionData.js.map
