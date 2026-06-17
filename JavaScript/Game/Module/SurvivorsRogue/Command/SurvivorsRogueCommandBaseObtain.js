"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsRogueCommandBaseObtain = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiManager_1 = require("../../../Ui/UiManager");
SurvivorsRogueCommandBase_1 = require("./SurvivorsRogueCommandBase");
class SurvivorsRogueCommandBaseObtain extends SurvivorsRogueCommandBase_1.SurvivorsRogueCommandBase
{

    constructor()
    {

        super(...arguments);
        this.ViewProxy = void 0;
        this.StepSize = 1;
        this.SelectIds = []
    }
    OnStartExecute()
    {

        this.Awd()
    }
    Back2Fore()
    {

        this.ViewProxy || this.Awd()
    }
    Awd()
    {

        UiManager_1.UiManager.IsViewOpen("SurvivorsRogueGeneralObtainView") ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsRebindCommandView; this.IncId) : this.OpenView("SurvivorsRogueGeneralObtainView", !1)
    }
    OnFinish()
    {

        this.RequestCommand(this.SelectIds)
    }
    GetChooseData(e, t)
    {

        return {

            ObtainMode: t ?? (e.po1 >= e.zTd.length ? 1 : 0)
        }
    }
    GetViewInfo()
    {}
}
exports.SurvivorsRogueCommandBaseObtain = SurvivorsRogueCommandBaseObtain;
//# sourceMappingURL=SurvivorsRogueCommandBaseObtain.js.map
