"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchPanelComponent = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
InstanceDungeonEntranceController_1 = require("../../../../InstanceDungeon/InstanceDungeonEntranceController");
SceneTeamDefine_1 = require("../../../../SceneTeam/SceneTeamDefine");
class MatchPanelComponent
{
    constructor(e)
    {
        this.bqv = e;
        this.L4t = () =>
        {
            var e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.MatchingTime;
            for (const n of this.bqv()) n.SetMatchTime(e)
        }
    }
    Refresh(e)
    {
        var o = this.bqv();
        if (e)
        {
            for (const u of o) u.IsDragDisabled = !0;
            var e = ModelManager_1.ModelManager.BattleTeamModel;
            r = e.GetAllSlots();
            a = [];
            t = e.LeaderPlayerId;
            let n = !1;
            for (let e = 1; e <= SceneTeamDefine_1.SCENE_TEAM_MAX_NUM; e++)
            {
                var s = r[e - 1];
                c = o[e - 1];
                s && c && ((s = s.RoleData) ? s.PlayerId === t && (n ? a.push(c) : n = !0) : a.push(c))
            }
            var l = ModelManager_1.ModelManager.InstanceDungeonModel.GetNeedMatchSize();
            const g = ModelManager_1.ModelManager.InstanceDungeonEntranceModel;
            var M = g.MatchingTime;
            f = new Set;
            for (let e = 0; e < l; e++)
            {
                var i = a.pop();
                i && (f.add(i); i.SetMatchTime(M))
            }
            for (const _ of o) _.SetMatchState(f.has(_));
            g.MatchingTime = 0;
            g.OnStopTimer = () => !g.EditBattleTeamMatching, InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.StartMatchTimer(this.L4t)
        }
        else
            for (const n of o) n.IsDragDisabled = !1;
        n.SetMatchState(!1)
    }
}
exports.MatchPanelComponent = MatchPanelComponent;
//# sourceMappingURL=MatchPanelComponent.js.map
