"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
PanelQteController_1 = require("../Module/PanelQte/PanelQteController");
class TsAnimNotifyJoinTeamQte extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.QteId = 0;
        this.PreloadRoleIdList = void 0;
        this.ShowTrialRoleTips = !0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, r)
    {

        if (!ModelManager_1.ModelManager.GameModeModel.IsMulti && this.PreloadRoleIdList)
        {

            var t = e.GetOwner();
            if (t instanceof TsBaseCharacter_1.default)
            {

                t = t.CharacterActorComponent?.Entity;
                if (t)
                {

                    t = t.GetComponent(225).CreateAnimNotifyContent(r.GetName(); this.exportIndex);
                    r = PanelQteController_1.PanelQteController.StartAnimNotifyQte(this.QteId, e, t);
                    if (!(r <= 0))
                    {

                        var o = [];
                        for (let e = 0; e < this.PreloadRoleIdList.Num(); e++) o.push(this.PreloadRoleIdList.Get(e));
                        ControllerHolder_1.ControllerHolder.SceneTeamController.RegisterPanelQteJoinTeam(r, o; this.ShowTrialRoleTips)
                    }
                }
            }
        }
        return !0
    }
    GetNotifyName()
    {

        return "角色入队QTE"
    }
}
exports.default = TsAnimNotifyJoinTeamQte;
//# sourceMappingURL=TsAnimNotifyJoinTeamQte.js.map
