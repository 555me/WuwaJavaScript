"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsRogueSettleView = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask");
SurvivorsRogueSettleBaseView_1 = require("./SurvivorsRogueSettleBaseView");
class SurvivorsRogueSettleView extends SurvivorsRogueSettleBaseView_1.SurvivorsRogueSettleBaseView
{

    constructor()
    {

        super(...arguments);
        this.CommandIncId = 0;
        this.Command = void 0;
        this.OnClickBtnReturn = () =>
        {

            ModelManager_1.ModelManager.SurvivorsRogueModel.HasNewSettle = !1, ControllerHolder_1.ControllerHolder.SurvivorsRogueController.LeaveRogueInstance()
        };
        this.OnClickBtnReturnMain = () =>
        {

            ModelManager_1.ModelManager.SurvivorsRogueModel.HasNewSettle = !0, ControllerHolder_1.ControllerHolder.SurvivorsRogueController.LeaveRogueInstance()
        }
    }
    CloseView()
    {

        this.CloseMe()
    }
    async OnBeforeStartAsync()
    {

        var e;
        this.CommandIncId = this.OpenParam.CommandIncId;
        this.CommandIncId ? (e = ModelManager_1.ModelManager.SurvivorsRogueModel.CommandQueue.GetCommandByIncId(this.CommandIncId)) && (this.Command = e, await super.OnBeforeStartAsync(); this.Command.BindView(this)) : Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 37, "[SurvivorsRogue] 界面打开时缺少CommandIncId")
    }
    GetViewInfo()
    {

        return this.Command.GetViewInfo()
    }
    OnBeforeDestroy()
    {

        this.Command?.BindView(void 0)
    }
    Refresh()
    {

        var e = new UiAsyncTask_1.UiAsyncTask("SurvivorsRogueSettleView.Refresh", async () =>
        {

            await this.RefreshAsync()
        });
        this.RunAsyncTask(e)
    }
}
exports.SurvivorsRogueSettleView = SurvivorsRogueSettleView;
//# sourceMappingURL=SurvivorsRogueSettleView.js.map
