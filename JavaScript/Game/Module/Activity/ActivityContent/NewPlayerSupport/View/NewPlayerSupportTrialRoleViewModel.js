"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NewPlayerSupportTrialRoleViewModel = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
class NewPlayerSupportTrialRoleViewModel
{

    constructor(e, t, r, i; s = void 0)
    {

        this.Djf = 0;
        this.Ujf = "";
        this.xjf = "";
        this.Bjf = void 0;
        this.kjf = 0;
        this.qjf = new Map;
        this.Ojf = void 0;
        this.Gjf = void 0;
        this.Djf = e;
        this.Ujf = t;
        this.xjf = r;
        this.kjf = i;
        this.Bjf = s
    }
    get TrialRoleType()
    {

        return this.Djf
    }
    get CaptionIcon()
    {

        return this.Ujf
    }
    get CaptionText()
    {

        return this.xjf
    }
    get SelectedGroupId()
    {

        return this.Bjf
    }
    get HelpId()
    {

        return this.kjf
    }
    GetCurUseTrialRoleId()
    {

        return ModelManager_1.ModelManager.TrialRoleModel.GetCurUseTrialRole(this.TrialRoleType)?.TrialRoleId
    }
    CurUseTrialRoleGroupData()
    {

        return ModelManager_1.ModelManager.TrialRoleModel.GetCurUseTrialRole(this.TrialRoleType)
    }
    GetTrialRoleByGroupId(e)
    {

        return ModelManager_1.ModelManager.TrialRoleModel.GetDataByGroupId(e)
    }
    GetTrialRoleList()
    {

        return ModelManager_1.ModelManager.TrialRoleModel.GetDataListByType(this.TrialRoleType)
    }
    SetRequestTrialRoleLvUpFunc(e)
    {

        this.Ojf = e
    }
    GetRequestTrialRoleLvUpFunc()
    {

        return this.Ojf
    }
    SetRequestSetCurUseTrialRoleFunc(e)
    {

        this.Gjf = e
    }
    GetRequestSetCurUseTrialRoleFunc()
    {

        return this.Gjf
    }
    SetTrialRoleGroupUnlockDesc(e)
    {

        this.qjf = e
    }
    GetTrialRoleGroupUnlockDesc(e)
    {

        return this.qjf.get(e)
    }
}
exports.NewPlayerSupportTrialRoleViewModel = NewPlayerSupportTrialRoleViewModel;
//# sourceMappingURL=NewPlayerSupportTrialRoleViewModel.js.map
