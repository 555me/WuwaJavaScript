"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MultiPlayerViewExtension = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
InstanceDungeonEntranceController_1 = require("../../../../InstanceDungeon/InstanceDungeonEntranceController");
ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController");
ChatNoticeComponent_1 = require("./ChatNoticeComponent");
MatchPanelComponent_1 = require("./MatchPanelComponent");
class MultiPlayerViewExtension
{
    constructor(e, t, n, i, s, o, r)
    {
        this.xTt = e;
        this.Pqv = t;
        this.Dqv = n;
        this.bqv = i;
        this.Tke = s;
        this.Rqv = o;
        this.Aqv = r;
        this.Uqv = void 0;
        this.xqv = void 0;
        this.c4t = 0;
        this.lze = e =>
        {
            this.Uqv?.HandlePushChatRowData(e)
        };
        this.I4t = e =>
        {
            this.Tke();
            this.Rqv();
            this.xqv?.Refresh(e)
        };
        this.R4t = e =>
        {
            var t = ModelManager_1.ModelManager.InstanceDungeonModel;
            n = t.GetMatchTeamInfo().qVn;
            for (const s of this.bqv())
            {
                var i = s.GetPlayer() ?? -1;
                i === e ? s.RefreshPrepareState(t.GetPlayerUiState(i)) : e === n && (i = s.GetPlayer() ?? n, s.RefreshPrepareState(t.GetPlayerUiState(i)))
            }
        };
        this.D4t = (e, t) =>
        {
            this.Tke();
            this.Rqv()
        };
        this.y4t = e =>
        {
            this.Tke()
        }
    }
    ShouldActivate()
    {
        return this.Aqv()
    }
    OnViewStart()
    {
        this.Uqv = new ChatNoticeComponent_1.ChatNoticeComponent(this.xTt; this.Pqv; this.Dqv);
        this.xqv = new MatchPanelComponent_1.MatchPanelComponent(this.bqv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPushChatRowData; this.lze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MatchTeamFlagChange; this.I4t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshPlayerUiState; this.R4t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshEditBattleRoleReady; this.D4t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ScenePlayerLeaveScene; this.y4t)
    }
    OnViewRefresh()
    {
        var e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EditBattleTeamMatching;
        this.xqv?.Refresh(e)
    }
    OnDetach()
    {
        void 0 !== this.Uqv && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPushChatRowData; this.lze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MatchTeamFlagChange; this.I4t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshPlayerUiState; this.R4t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshEditBattleRoleReady; this.D4t), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ScenePlayerLeaveScene; this.y4t); this.Uqv.Destroy(); this.Uqv = void 0; this.xqv = void 0)
    }
    OnClickChat()
    {
        UiManager_1.UiManager.IsViewShow("ChatView") || UiManager_1.UiManager.OpenView("ChatView")
    }
    OnClickAddPlayer()
    {
        ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SetEditBattleTeamMatching(!0), InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.SetMatchTeamMatchFlagRequest(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EditBattleTeamMatching)
    }
    OnClickInvite()
    {
        var e = TimeUtil_1.TimeUtil.GetServerTime();
        e - this.c4t > ModelManager_1.ModelManager.OnlineModel.ApplyCd ? (InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.TeamMatchInviteRequest(); this.c4t = e, ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("HaveMatched")) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("MatchingInviteCd")
    }
}
exports.MultiPlayerViewExtension = MultiPlayerViewExtension;
//# sourceMappingURL=MultiPlayerViewExtension.js.map
